
import requests
import time
import json

BACKEND_URL = "http://127.0.0.1:5001/api/telemetry"

# Synthetic suspicious activity profiles
SIMULATIONS = [
    {
        "name": "High CPU Activity",
        "data": {
            "processCount": 250,
            "averageProcessCpu": 95,
            "averageProcessMemory": 90,
            "filesCreated": 10,
            "filesModified": 20,
            "filesDeleted": 5,
            "networkConnections": 20,
            "uniqueRemoteIPs": 10,
            "uniqueRemotePorts": 15
        }
    },
    {
        "name": "Suspicious File Activity",
        "data": {
            "processCount": 180,
            "averageProcessCpu": 75,
            "averageProcessMemory": 85,
            "filesCreated": 200,
            "filesModified": 500,
            "filesDeleted": 150,
            "networkConnections": 30,
            "uniqueRemoteIPs": 15,
            "uniqueRemotePorts": 20
        }
    },
    {
        "name": "Unusual Network Activity",
        "data": {
            "processCount": 220,
            "averageProcessCpu": 80,
            "averageProcessMemory": 88,
            "filesCreated": 30,
            "filesModified": 50,
            "filesDeleted": 10,
            "networkConnections": 300,
            "uniqueRemoteIPs": 150,
            "uniqueRemotePorts": 200
        }
    },
    {
        "name": "Combined Suspicious Activity",
        "data": {
            "processCount": 350,
            "averageProcessCpu": 98,
            "averageProcessMemory": 95,
            "filesCreated": 300,
            "filesModified": 600,
            "filesDeleted": 200,
            "networkConnections": 400,
            "uniqueRemoteIPs": 200,
            "uniqueRemotePorts": 250
        }
    }
]


def send_simulation(name, features):
    payload = {
        "endpointId": "SIMULATED-ATTACK",
        **features
    }

    print("\n" + "=" * 55)
    print(f"SIMULATION: {name}")
    print("=" * 55)

    try:
        response = requests.post(
            BACKEND_URL,
            json=payload,
            timeout=15
        )

        print("HTTP Status:", response.status_code)

        response.raise_for_status()

        result = response.json()

        print("Backend Response:")
        print(json.dumps(result, indent=4))

        print("\nSimulation submitted successfully.")

    except requests.exceptions.RequestException as error:
        print("Submission failed:", error)


def main():
    print("\nAI-EDR THREAT SIMULATOR")
    print("Synthetic telemetry only")
    print("-" * 55)

    for index, simulation in enumerate(SIMULATIONS, start=1):
        print(f"\nSending simulation {index}/{len(SIMULATIONS)}")

        send_simulation(
            simulation["name"],
            simulation["data"]
        )

        time.sleep(2)

    print("\n" + "=" * 55)
    print("ALL SIMULATIONS COMPLETED")
    print("=" * 55)


if __name__ == "__main__":
    main()
