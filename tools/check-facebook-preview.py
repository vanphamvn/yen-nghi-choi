#!/usr/bin/env python3
"""Check Yên link-preview policy locally and over public HTTP, without secrets."""
import argparse
import json
import re
import struct
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://yencafeday.com"
IMAGE_ORIGIN = "https://yencafeday.netlify.app"
BUILD_INFO = "/build-info.json"
META = "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)"
AGENTS = ("facebookexternalhit", "Facebot")
PUBLIC = ("/", "/?v=1", "/index.html", "/index.html?v=1", "/og-preview.png", "/og-preview.png?v=1", "/robots.txt")
SHARED = ("/goi-nuoc/?fbclid=1", "/nha-co-con/", "/nha-co-con/chia-se.jpg") + tuple("/" + str(p.parent.relative_to(ROOT)) + end for p in (ROOT / "goi-nuoc/index.html", *sorted((ROOT / "nha-co-con").glob("*/index.html"))) for end in ("/", "/chia-se.jpg"))
GOOGLE = ("/", "/choi/", "/choi/doc-sach/", "/choi/hieu-nhau/", "/soon/", "/doc-gi/", "/sitemap.xml")
PRIVATE = ("/admin", "/admin/hr/", "/sop", "/sop/cafe/", "/lab/", "/og-preview.png/other", "/index.html/other")

def allowed(policy, agent, path):
    # Implements the subset of REP used here: exact groups, prefix rules, $, *.
    groups = {}
    names = []
    seen_rule = False
    for raw in policy.splitlines():
        line = raw.split("#", 1)[0].strip()
        if ":" not in line:
            continue
        key, val = (s.strip() for s in line.split(":", 1))
        key = key.lower()
        if key == "user-agent":
            if seen_rule:
                names, seen_rule = [], False
            names.append(val.lower())
            groups.setdefault(val.lower(), [])
        elif key in ("allow", "disallow") and val:
            seen_rule = True
            for name in names:
                groups[name].append((key, val))
    matches = []
    for key, pattern in groups.get(agent.lower(), groups.get("*", [])):
        anchored = pattern.endswith("$")
        body = pattern[:-1] if anchored else pattern
        rx = re.escape(body).replace(r"\*", ".*")
        if re.match(rx + ("$" if anchored else ""), path):
            matches.append((len(body.replace("*", "")), key == "allow"))
    return max(matches, default=(0, True))[1]

def policy_check(policy):
    for agent in AGENTS:
        for path in PUBLIC:
            assert allowed(policy, agent, path), (agent, path, "must allow")
        for path in PRIVATE:
            assert not allowed(policy, agent, path), (agent, path, "must disallow")
    for agent in ("meta-externalagent", "other"):
        for path in PUBLIC + PRIVATE:
            assert not allowed(policy, agent, path), (agent, path, "must disallow")

def google_check(policy):
    # Checked on the repository file only: on a pull request the live robots.txt is still the old one.
    for path in GOOGLE:
        assert allowed(policy, "Googlebot", path), ("Googlebot", path, "must allow")
    for path in PRIVATE + ("/trang-chu.html", "/quet-la/", "/admin/hr-shared/", "/sop/checklist/"):
        assert not allowed(policy, "Googlebot", path), ("Googlebot", path, "must disallow")

def shared_check(policy):
    # Repository file only, like google_check.
    for agent in AGENTS + ("Googlebot",):
        for path in SHARED:
            assert allowed(policy, agent, path), (agent, path, "must allow")

class Tags(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta" and a.get("property"):
            self.meta[a["property"]] = a.get("content", "")

def html_check(data):
    tags = Tags()
    tags.feed(data.decode("utf-8"))
    assert tags.meta.get("og:url") == ORIGIN + "/"
    assert tags.meta.get("og:image") == IMAGE_ORIGIN + "/og-preview.png"
    assert tags.meta.get("og:image:secure_url") == IMAGE_ORIGIN + "/og-preview.png"
    assert tags.meta.get("og:image:width") == "1200"
    assert tags.meta.get("og:image:height") == "630"
    for key in ("og:title", "og:description"):
        assert tags.meta.get(key), key

def png_check(data):
    assert data[:8] == b"\x89PNG\r\n\x1a\n", "Not a PNG"
    assert data[12:16] == b"IHDR", "Missing IHDR"
    assert struct.unpack(">II", data[16:24]) == (1200, 630), "Unexpected preview dimensions"

def fetch(origin, path, agent):
    req = Request(origin + path, headers={"User-Agent": agent, "Accept": "*/*"})
    try:
        with urlopen(req, timeout=15) as r:
            data = r.read(4 * 1024 * 1024 + 1)
            print(f"{agent.split('/')[0]} {origin}{path}: {r.status}; server={r.headers.get('Server')}; final={r.url}; type={r.headers.get('Content-Type')}")
            assert r.status == 200 and len(data) <= 4 * 1024 * 1024
            assert r.url.startswith(origin + "/"), "Unexpected redirect origin"
            return data
    except HTTPError as exc:
        print(f"{agent.split('/')[0]} {origin}{path}: HTTP {exc.code}; server={exc.headers.get('Server')}; final={exc.url}")
        raise

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", action="store_true")
    args = parser.parse_args()
    policy_check((ROOT / "robots.txt").read_text())
    google_check((ROOT / "robots.txt").read_text())
    shared_check((ROOT / "robots.txt").read_text())
    html_check((ROOT / "index.html").read_bytes())
    png_check((ROOT / "og-preview.png").read_bytes())
    print("Static checks passed")
    if not args.live:
        return
    failures = []
    for origin in (ORIGIN, IMAGE_ORIGIN):
        for agent in ("Mozilla/5.0", META):
            checks = (("/", html_check), ("/robots.txt", lambda data: policy_check(data.decode("utf-8"))), ("/og-preview.png", png_check))
            if origin == IMAGE_ORIGIN:
                # Only the Netlify build writes this file; yencafeday.com is served by Vercel, which has no build step.
                checks += ((BUILD_INFO, lambda data: print("Build info:", json.loads(data))),)
            for path, check in checks:
                try:
                    check(fetch(origin, path, agent))
                except Exception as exc:
                    print(f"FAIL {origin}{path}: {exc}")
                    if origin == ORIGIN or (origin == IMAGE_ORIGIN and path in ("/og-preview.png", BUILD_INFO)):
                        failures.append((path, str(exc)))
    if failures:
        sys.exit(1)

if __name__ == "__main__":
    main()
