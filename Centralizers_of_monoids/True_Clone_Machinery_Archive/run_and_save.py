import subprocess
import time

print("Running clean_clone_chaser.py...")
start = time.time()
try:
    out = subprocess.check_output(['python', 'clean_clone_chaser.py'], text=True)
    with open('clone_results.txt', 'w') as f:
        f.write(out)
    print(f"Success! Output saved. Took {time.time()-start:.2f}s")
except Exception as e:
    print(f"Error: {e}")
