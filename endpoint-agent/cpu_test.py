import time

print("Starting CPU activity test...")
print("Running for 25 seconds. Press Ctrl+C to stop.")

end_time = time.time() + 25

try:
    while time.time() < end_time:
        sum(i * i for i in range(10000))

except KeyboardInterrupt:
    print("Test stopped.")

print("CPU activity test completed.")

