from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class PreviewHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        # A preview request must return the current build even after another
        # server on the same port supplied a cacheable response.
        del self.headers["If-Modified-Since"]
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    parser = ArgumentParser(description="Serve the current portfolio build without browser caching.")
    parser.add_argument("--bind", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=4216)
    args = parser.parse_args()
    dist = Path(__file__).resolve().parent.parent / "dist"
    if not (dist / "index.html").is_file():
        parser.error("Missing production build. Run npm.cmd run build first.")

    handler = partial(PreviewHandler, directory=str(dist))
    with ThreadingHTTPServer((args.bind, args.port), handler) as server:
        port = server.server_port
        host = args.bind
        print(f"Portfolio preview: http://{host}:{port}/en/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
