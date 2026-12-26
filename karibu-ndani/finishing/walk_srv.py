# Saves what the test page posts, and serves the work folder to it. Local only; stops by itself after two hours.
import http.server, pathlib, threading, os
ROOT = pathlib.Path(__file__).with_name("walk")
ROOT.mkdir(exist_ok=True)

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=str(ROOT), **k)
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def do_OPTIONS(self): self.send_response(204); self.end_headers()
    def do_POST(self):
        p = (ROOT / self.path.lstrip("/")).resolve()
        assert ROOT.resolve() in p.parents
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(self.rfile.read(int(self.headers["Content-Length"])))
        self.send_response(204); self.end_headers()
    def log_message(self, *a): pass

threading.Timer(7200, lambda: os._exit(0)).start()
http.server.ThreadingHTTPServer(("127.0.0.1", 8791), H).serve_forever()
