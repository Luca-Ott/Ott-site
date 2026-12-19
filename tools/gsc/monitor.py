"""Read the Google index without logging URL-level data in public Actions logs."""
import json
import os
import sys
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

SITE = "https://www.ott4future.com/"
API = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect"
URLS = Path(__file__).with_name("urls.txt").read_text().splitlines()


def inspect(url):
    body = json.dumps({"inspectionUrl": url, "siteUrl": SITE}).encode()
    request = Request(API, data=body, headers={
        "Authorization": "Bearer " + os.environ["GSC_TOKEN"],
        "Content-Type": "application/json",
    })
    for attempt in range(3):
        try:
            with urlopen(request, timeout=15) as response:
                return json.load(response)["inspectionResult"]["indexStatusResult"]
        except HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504) or attempt == 2:
                raise
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
        time.sleep(2 ** (attempt + 1))


def check(urls, read):
    if len(urls) != 16 or len(set(urls)) != 16 or not all(
        url.startswith(SITE) and url != SITE for url in urls
    ):
        raise ValueError("Invalid target list")
    results = []
    for url in urls:
        status = read(url)
        if not status.get("verdict"):
            raise ValueError("No verdict")
        results.append(status["verdict"] == "PASS" and status.get("googleCanonical") == url)
    return all(results)


if __name__ == "__main__":
    try:
        complete = check(URLS, inspect)
    except HTTPError as error:
        sys.exit(f"Inspection failed (HTTP {error.code}). Check access and API quotas.")
    except (OSError, KeyError, ValueError, TypeError, AttributeError):
        sys.exit("Inspection incomplete. Check authentication, response and target list.")
    with open(os.environ["GITHUB_OUTPUT"], "a") as out:
        print("complete=" + ("yes" if complete else "no"), file=out)
