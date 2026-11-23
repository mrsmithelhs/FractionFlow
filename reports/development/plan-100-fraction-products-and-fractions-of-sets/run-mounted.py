import subprocess,time
server=subprocess.Popen(['node','node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','4191'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(2)
 r=subprocess.run(['node','reports/development/plan-100-fraction-products-and-fractions-of-sets/check-mounted.mjs'],timeout=90)
 print('mounted exit',r.returncode)
finally:
 server.terminate();server.wait(timeout=10)
