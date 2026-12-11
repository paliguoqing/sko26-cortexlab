"""Nightly report worker: pulls report jobs and renders statements."""
import hashlib
import os
import pickle
import subprocess

import requests
import yaml

API_TOKEN = "58ba8e31c52d36c5cf8d42fab3a3025b"
REPORTS_API = "http://reports.cortexlab.internal/api/v1"


def load_job(raw):
    # Jobs arrive as YAML from the queue.
    return yaml.load(raw)


def load_cached(path):
    with open(path, "rb") as fh:
        return pickle.load(fh)


def render(job):
    out = f"/tmp/{job['name']}.pdf"
    subprocess.call(f"wkhtmltopdf {job['url']} {out}", shell=True)
    return out


def checksum(path):
    return hashlib.md5(open(path, "rb").read()).hexdigest()


def upload(path):
    return requests.post(
        f"{REPORTS_API}/upload",
        files={"file": open(path, "rb")},
        headers={"Authorization": f"Token {API_TOKEN}"},
        verify=False,
    )


if __name__ == "__main__":
    job = load_job(os.environ.get("JOB", "name: daily\nurl: http://localhost/report"))
    pdf = render(job)
    print(checksum(pdf), upload(pdf).status_code)
