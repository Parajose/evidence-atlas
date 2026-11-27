#!/usr/bin/env python3
"""
EvidenceAtlas - Academic Research Platform Server (Python Standard Library)
Zero external pip dependencies required. Runs on Python 3.8+.
"""

import http.server
import json
import os
import sys
import urllib.parse
from datetime import datetime, timezone

PORT = int(os.environ.get("PORT", 3000))
ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
CLIENT_DIR = os.path.join(ROOT_DIR, "src/client")
DATA_DIR = os.path.join(ROOT_DIR, "data")
CONFIG_DIR = os.path.join(ROOT_DIR, "config")

DB_FILE = os.path.join(DATA_DIR, "database.json")
DEMO_FILE = os.path.join(DATA_DIR, "curated_demo_dataset.json")
PLANS_FILE = os.path.join(CONFIG_DIR, "plans.json")


def load_json(path):
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


def save_json(path, data):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


class EvidenceAtlasHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=CLIENT_DIR, **kwargs)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_cors_headers()
        self.end_headers()

    def send_cors_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")

    def send_json(self, status, data):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_cors_headers()
        self.end_headers()
        self.wfile.write(body)

    def read_body(self):
        length = int(self.headers.get("Content-Length", 0))
        if length > 0:
            return json.loads(self.rfile.read(length).decode("utf-8"))
        return {}

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)

        if path == "/api/health":
            plans = load_json(PLANS_FILE)
            demo = load_json(DEMO_FILE)
            return self.send_json(200, {
                "status": "online",
                "productName": "EvidenceAtlas",
                "benchmarkPapersCount": len(demo.get("papers", [])),
                "plansConfig": plans
            })

        if path == "/api/search":
            q = query.get("q", [""])[0].lower()
            demo = load_json(DEMO_FILE)
            papers = demo.get("papers", [])
            if q:
                papers = [p for p in papers if q in p.get("title", "").lower() or q in p.get("abstract", "").lower()]
            return self.send_json(200, {"query": q, "totalResults": len(papers), "papers": papers})

        if path.startswith("/api/paper/"):
            paper_id = path.replace("/api/paper/", "")
            demo = load_json(DEMO_FILE)
            paper = next((p for p in demo.get("papers", []) if p.get("id") == paper_id or p.get("doi") == paper_id), None)
            if paper:
                return self.send_json(200, {"paper": paper})
            return self.send_json(404, {"error": "Paper not found"})

        if path == "/api/projects":
            db = load_json(DB_FILE)
            return self.send_json(200, {"projects": db.get("projects", [])})

        if path == "/api/alerts":
            db = load_json(DB_FILE)
            return self.send_json(200, {"alerts": db.get("alerts", [])})

        if path == "/api/billing/status":
            db = load_json(DB_FILE)
            plans = load_json(PLANS_FILE)
            return self.send_json(200, {
                "subscription": db.get("users", [{}])[0].get("subscription", {}),
                "plans": plans.get("plans", []),
                "trialDetails": plans.get("trial", {})
            })

        # Static assets fallback
        return super().do_GET()


if __name__ == "__main__":
    server = http.server.HTTPServer(("0.0.0.0", PORT), EvidenceAtlasHandler)
    print(f"EvidenceAtlas Python Server running on port {PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()
