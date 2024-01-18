import subprocess
import os

# Get the current working directory
cwd = os.getcwd()

# Define the relative path to the wheel file
wheel_path = "bin/garmin_utilities-0.1-py3-none-any.whl"

# Combine the cwd and the wheel path
full_path = os.path.join(cwd, wheel_path)

subprocess.run(["pip", "install", full_path], check=True)
subprocess.run(["pip", "list"], check=True)