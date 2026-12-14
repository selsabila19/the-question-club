import json
import os
from datetime import datetime
from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__, static_folder=".", static_url_path="")

GF_FILE = "girlfriend-answers.json"
BF_FILE = "boyfriend-answers.json"


def append_json_entry(filepath, entry):
    data = []
    if os.path.exists(filepath):
        try:
            with open(filepath, "r", encoding="utf-8") as f:
                loaded = json.load(f)
                if isinstance(loaded, list):
                    data = loaded
                elif isinstance(loaded, dict):
                    data = [loaded]
        except Exception:
            data = []
    entry["receivedAt"] = datetime.utcnow().isoformat() + "Z"
    data.append(entry)
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


@app.route("/")
def index():
    return send_from_directory(".", "index.html")


@app.route("/api/save-girlfriend", methods=["POST"])
def save_girlfriend():
    payload = request.get_json(silent=True) or {}
    append_json_entry(GF_FILE, payload)
    return jsonify({"ok": True})


@app.route("/api/save-boyfriend", methods=["POST"])
def save_boyfriend():
    payload = request.get_json(silent=True) or {}
    append_json_entry(BF_FILE, payload)
    return jsonify({"ok": True})


@app.route("/api/answers", methods=["GET"])
def get_answers():
    gf = []
    bf = []
    if os.path.exists(GF_FILE):
        with open(GF_FILE, "r", encoding="utf-8") as f:
            gf = json.load(f)
    if os.path.exists(BF_FILE):
        with open(BF_FILE, "r", encoding="utf-8") as f:
            bf = json.load(f)
    return jsonify({"girlfriend_quiz": gf, "boyfriend_story": bf})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
