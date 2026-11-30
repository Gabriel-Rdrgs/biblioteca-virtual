"""Envia storage/histologia (blocos Deep Zoom e miniaturas) ao bucket R2.

Uso: python scripts/histologia/enviar.py <repo> [<pylib com boto3>]

Lê as variáveis R2_* de <repo>/.env.local (nunca as imprime). Lista o que
já está no bucket sob histologia/ e envia só o que falta ou mudou de
tamanho, em paralelo — são milhares de arquivos pequenos.
"""
import os
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed

repo = sys.argv[1]
if len(sys.argv) > 2:
    sys.path.insert(0, sys.argv[2])
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

import boto3  # noqa: E402
from botocore.config import Config  # noqa: E402

env = {}
with open(os.path.join(repo, ".env.local"), encoding="utf-8-sig") as fh:
    for line in fh:
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, value = line.split("=", 1)
            env[key.strip()] = value.strip().strip('"').strip("'")
missing = [k for k in ("R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET") if not env.get(k)]
if missing:
    sys.exit("Faltam variáveis em .env.local: " + ", ".join(missing))

client = boto3.client(
    "s3",
    endpoint_url="https://%s.r2.cloudflarestorage.com" % env["R2_ACCOUNT_ID"],
    aws_access_key_id=env["R2_ACCESS_KEY_ID"],
    aws_secret_access_key=env["R2_SECRET_ACCESS_KEY"],
    region_name="auto",
    config=Config(max_pool_connections=32, retries={"max_attempts": 5, "mode": "standard"}),
)
bucket = env["R2_BUCKET"]
TYPES = {".jpg": "image/jpeg", ".dzi": "application/xml"}

existing = {}
for page in client.get_paginator("list_objects_v2").paginate(Bucket=bucket, Prefix="histologia/"):
    for obj in page.get("Contents", []):
        existing[obj["Key"]] = obj["Size"]

root = os.path.join(repo, "storage", "histologia")
todo = []
for dirpath, _, names in os.walk(root):
    for name in names:
        ext = os.path.splitext(name)[1].lower()
        if ext not in TYPES:
            continue
        path = os.path.join(dirpath, name)
        key = "histologia/" + os.path.relpath(path, root).replace(os.sep, "/")
        if existing.get(key) != os.path.getsize(path):
            todo.append((path, key, TYPES[ext]))

print(f"No bucket: {len(existing)} · a enviar: {len(todo)}", flush=True)


def send(item):
    path, key, ctype = item
    client.upload_file(path, bucket, key, ExtraArgs={"ContentType": ctype, "CacheControl": "private, max-age=31536000"})
    return key


sent = failed = 0
with ThreadPoolExecutor(max_workers=24) as pool:
    for future in as_completed([pool.submit(send, t) for t in todo]):
        try:
            future.result()
            sent += 1
            if sent % 500 == 0:
                print(f"  {sent}/{len(todo)}", flush=True)
        except Exception as error:  # noqa: BLE001 — conta e segue; rodar de novo completa
            failed += 1
            print("  ! falha:", type(error).__name__, flush=True)
print(f"Enviados: {sent} · falhas: {failed}")
