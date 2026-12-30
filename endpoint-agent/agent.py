import time
import os
import psutil
import requests
import threading

from datetime import datetime, timezone
from collections import Counter
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler

# Backend endpoint
BACKEND_URL = "http://127.0.0.1:5001/api/telemetry"

ENDPOINT_ID = "MAC-001"
INTERVAL = 5

# Monitor a dedicated test directory.
# Change this to a suitable directory you own.
MONITOR_DIR = os.path.expanduser("~/EDR-Monitor")

os.makedirs(MONITOR_DIR, exist_ok=True)

file_events = Counter()
event_lock = threading.Lock()


# File monitoring
class FileMonitor(FileSystemEventHandler):

    def on_created(self, event):
        if not event.is_directory:
            with event_lock:
                file_events["created"] += 1

    def on_modified(self, event):
        if not event.is_directory:
            with event_lock:
                file_events["modified"] += 1

    def on_deleted(self, event):
        if not event.is_directory:
            with event_lock:
                file_events["deleted"] += 1


def collect_process_data():

    processes = []

    for proc in psutil.process_iter(
        ["pid", "name", "memory_info"]
    ):
        try:
            info = proc.info

            processes.append({
                "cpu": proc.cpu_percent(interval=None),
                "memory": (
                    info["memory_info"].rss / (1024 * 1024)
                    if info["memory_info"] else 0
                )
            })

        except (psutil.NoSuchProcess,
                psutil.AccessDenied,
                psutil.ZombieProcess):
            continue

    process_count = len(processes)

    avg_cpu = (
        sum(p["cpu"] for p in processes) / process_count
        if process_count else 0
    )

    avg_memory = (
        sum(p["memory"] for p in processes) / process_count
        if process_count else 0
    )

    return process_count, avg_cpu, avg_memory


def collect_network_data():

    connections = []

    try:
        connections = psutil.net_connections(kind="inet")
    except (psutil.AccessDenied, OSError):
        # macOS may restrict access to some connections.
        pass

    remote_ips = set()
    remote_ports = set()

    for conn in connections:

        if conn.raddr:
            remote_ips.add(conn.raddr.ip)
            remote_ports.add(conn.raddr.port)

    return (
        len(connections),
        len(remote_ips),
        len(remote_ports)
    )


def collect_telemetry():

    process_count, avg_cpu, avg_memory = (
        collect_process_data()
    )

    network_count, unique_ips, unique_ports = (
        collect_network_data()
    )

    with event_lock:
        created = file_events["created"]
        modified = file_events["modified"]
        deleted = file_events["deleted"]

        file_events.clear()

    telemetry = {
        "endpointId": ENDPOINT_ID,

        "processCount": process_count,
        "averageProcessCpu": round(avg_cpu, 2),
        "averageProcessMemory": round(avg_memory, 2),

        "filesCreated": created,
        "filesModified": modified,
        "filesDeleted": deleted,

        "networkConnections": network_count,
        "uniqueRemoteIPs": unique_ips,
        "uniqueRemotePorts": unique_ports
    }

    return telemetry


def send_telemetry():

    while True:

        try:
            data = collect_telemetry()

            response = requests.post(
                BACKEND_URL,
                json=data,
                timeout=15
            )

            response.raise_for_status()

            result = response.json()

            print("\nTelemetry sent successfully")
            print("Time:", datetime.now(timezone.utc).isoformat())
            print("Processes:", data["processCount"])
            print("CPU:", data["averageProcessCpu"])
            print("Prediction:", result["mlResult"]["prediction"])
            print("Risk:", result["mlResult"]["riskScore"])
            print("Level:", result["mlResult"]["riskLevel"])

        except requests.RequestException as error:
            print("Backend connection error:", error)

        except Exception as error:
            print("Monitoring error:", error)

        time.sleep(INTERVAL)


if __name__ == "__main__":

    observer = Observer()

    handler = FileMonitor()

    observer.schedule(
        handler,
        MONITOR_DIR,
        recursive=True
    )

    observer.start()

    print("AI-EDR Endpoint Agent Started")
    print("Endpoint:", ENDPOINT_ID)
    print("Monitoring:", MONITOR_DIR)
    print("Sending telemetry every 5 seconds")

    try:
        send_telemetry()

    except KeyboardInterrupt:
        print("Stopping agent...")

    finally:
        observer.stop()
        observer.join()
