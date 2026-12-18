#!/usr/bin/env python3
"""Local preview of dist/ that copes with many parallel requests (the Fix It Up! prototypes load ~50 modules each).
python3 -m http.server keeps a listen queue of 5, so bursts get their connections reset."""
import functools, http.server, os, sys
port = int(sys.argv[1]) if len(sys.argv) > 1 else 4174
root = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'dist')
class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 256
    daemon_threads = True
Server(('', port), functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)).serve_forever()
