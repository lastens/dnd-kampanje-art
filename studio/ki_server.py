"""Local bridge for Legacy.html. No keys or images written to disk."""
import getpass
import json
import os
import secrets
import urllib.request
import urllib.error
from http.server import BaseHTTPRequestHandler, HTTPServer


def obj(fields):
    return dict(type="object", properties=fields, required=list(fields), additionalProperties=False)


rating = obj({"poeng": {"type": ["number", "null"]}, "grunn": {"type": "string"}})
schema = obj({name: rating for name in ("kunst", "anatomi", "bestilling")})


def evaluate(data, key):
    image = data["image"]
    if not image.startswith("data:image/jpeg;base64,"):
        raise ValueError()
    content = [
        dict(type="input_text", text=json.dumps({"bestilling": data["purpose"], "prompt": data["prompt"]}, ensure_ascii=False)),
        dict(type="input_image", image_url=image, detail="high"),
    ]
    body = dict(model="gpt-5.4-mini", store=False, instructions=data["rubric"],
                input=[dict(role="user", content=content)],
                text=dict(format=dict(type="json_schema", name="vurdering", strict=True, schema=schema)))
    req = urllib.request.Request("https://api.openai.com/v1/responses", json.dumps(body).encode(),
                                 {"Authorization": "Bearer " + key, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=115) as response:
        result = json.load(response)
    for message in result["output"]:
        for part in message.get("content", []):
            if part["type"] == "output_text":
                return json.loads(part["text"])
    raise ValueError()


class Review(BaseHTTPRequestHandler):
    def reply(self, status, data):
        self.send_response(status)
        self.send_header("Access-Control-Allow-Origin", "null")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Session")
        self.send_header("Access-Control-Allow-Methods", "POST")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def do_OPTIONS(self):
        self.reply(200, {})

    def do_POST(self):
        if (self.path != "/review" or self.headers.get("Host") != "127.0.0.1:48731"
                or self.headers.get("Origin") != "null"
                or not secrets.compare_digest(self.headers.get("X-Session", ""), self.server.code)):
            return self.reply(403, {"error": "Kontroller øktkoden."})
        try:
            size = int(self.headers["Content-Length"])
            if not 0 < size <= 10_000_000:
                raise ValueError()
            result = evaluate(json.loads(self.rfile.read(size)), self.server.key)
        except urllib.error.HTTPError as exc:
            return self.reply(502, {"error": f"OpenAI API svarte med HTTP {exc.code}. Kontroller nøkkel, modelltilgang og kvote."})
        except (ValueError, KeyError, TypeError, OSError, AttributeError):
            return self.reply(502, {"error": "Ugyldig svar eller brutt forbindelse til OpenAI."})
        self.reply(200, result)


if __name__ == "__main__":
    with HTTPServer(("127.0.0.1", 48731), Review) as server:
        server.key = os.getenv("OPENAI_API_KEY") or getpass.getpass("OpenAI API key (skjult): ").strip()
        if not server.key:
            raise SystemExit("Mangler API-nøkkel.")
        server.code = secrets.token_hex(8)
        print("Øktkode for Legacy.html:", server.code, "\nAvslutt med Ctrl+C.")
        server.serve_forever()
