#!/usr/bin/env python3
"""Validate the small content contract before a Hugo build.

Uses Python's standard library and Ruby's bundled safe YAML reader, avoiding an
extra Python package installation. Run from any directory; content is located
relative to this script. It does not alter source files or publish anything.
"""

from __future__ import annotations

import json
import math
from pathlib import Path
import re
import shutil
import subprocess
import sys
from datetime import datetime
from urllib.parse import unquote, urlsplit
from zoneinfo import ZoneInfo


ROOT = Path(__file__).resolve().parents[1]
EASTERN = ZoneInfo("America/New_York")
ERRORS: list[str] = []
CATEGORIES = {"Strategy & Consulting", "Business Analytics", "Sports Analytics", "AI & Machine Learning", "Product & Technology", "Finance & Commercial Analytics"}
STATUSES = {"Completed", "Ongoing", "Prototype", "Planned"}


def validate_project(path: Path, data: dict) -> None:
    params = data.get("params") or {}
    if params.get("status") not in STATUSES:
        error(path, "project status must be Completed, Ongoing, Prototype, or Planned.")
    if params.get("status") == "Planned" and data.get("draft") is not True:
        error(path, "Planned work must remain a draft.")
    if not isinstance(data.get("draft"), bool):
        error(path, "projects require an explicit draft true/false value.")
    if params.get("primary_category") not in CATEGORIES:
        error(path, "project primary_category must be a supported discipline.")
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", str(params.get("project_id", ""))):
        error(path, "project_id must be a stable lowercase slug.")
    if data.get("draft") is False:
        for field in ("executive_summary", "evidence_note"):
            if not isinstance(params.get(field), str) or not params[field].strip():
                error(path, f"published projects require {field}.")


def validate_report(path: Path, data: dict) -> str:
    """Check cross-field rules the CMS cannot express. Return Markdown for image checks."""
    rich_text = []
    anchors = {"overview", "summary-heading", "report-sources", "main", "main-navigation",
               "downloads-heading", "interactives-heading", "lens-heading"}
    brief = data.get("brief") or {}
    if not isinstance(brief, dict):
        error(path, "Report cover and executive brief must be a group.")
        return ""

    def entries(group, key, label, required=False):
        values = group.get(key) or []
        if not isinstance(values, list) or any(not isinstance(x, dict) for x in values):
            error(path, f"{label} must be a list of entries.")
            return []
        if required and not values:
            error(path, f"Add at least one entry to {label}.")
        return values

    def check_image(item, label):
        if not isinstance(item.get("image"), str) or not resource_exists(item["image"], path):
            error(path, f"{label} needs a valid image.")
        if not str(item.get("alt") or "").strip():
            error(path, f"{label} needs a screen reader description.")

    for item in entries(brief, "visuals", "Cover comparison"):
        check_image(item, "Cover comparison")
    metrics = entries(brief, "metrics", "Key numbers")
    if len(metrics) > 3 or any(not x.get("title") or x.get("value") in ("", None) for x in metrics):
        error(path, "Use up to three key numbers with labels and values.")

    if brief.get("decision_first") and not str(brief.get("headline") or "").strip():
        error(path, "The decision layout needs a headline.")
    dataset = brief.get("dataset")
    if dataset and (not isinstance(dataset, str) or not resource_exists(dataset, path)):
        error(path, "The report dataset must be an available file.")

    for i, section in enumerate(entries(data, "chapters", "Report sections"), 1):
        anchor = section.get("anchor") or f"section-{i}"
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", str(anchor)) or str(anchor) in anchors:
            error(path, f"Report section {i} needs a unique, lowercase link ending.")
        anchors.add(str(anchor))
        rich_text.append(section.get("intro"))
        for j, block in enumerate(entries(section, "blocks", f"Section {i} blocks"), 1):
            label = f"Report section {i}, block {j}"
            kind = block.get("kind")
            rich_text.append(block.get("text"))
            rich_text.append(block.get("after"))
            block_id = block.get("anchor")
            if block_id:
                if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", str(block_id)) or str(block_id) in anchors:
                    error(path, f"{label} needs a unique, lowercase link ending.")
                anchors.add(str(block_id))
            if kind == "figure" or (kind == "formula" and block.get("image")):
                check_image(block, label)
            elif kind == "scenarios":
                options = entries(block, "items", label)
                names = [str(x.get("title") or "").strip().casefold() for x in options]
                if not block.get("title") or len(set(names)) < 2 or len(set(names)) != len(names) or "" in names:
                    error(path, f"{label} needs a heading and at least two uniquely named scenarios.")
                for item in options:
                    check_image(item, label)
                    if not item.get("action") or not item.get("text"):
                        error(path, f"{label} needs an action and explanation for each scenario.")
                    rich_text.append(item.get("text"))
            elif kind == "steps":
                for step in entries(block, "items", label, True):
                    rich_text.append(step.get("text"))
            elif kind == "download":
                if not dataset:
                    error(path, f"{label} needs a dataset under Report cover and executive brief.")
            elif kind == "flow":
                items = entries(block, "items", label, True)
                split = block.get("split")
                if split is not None and (type(split) is not int or not 1 <= split <= 99 or len(items) != 2):
                    error(path, f"{label} needs two entries and a whole split percentage between 1 and 99.")
            elif kind == "table" or (kind == "detail" and block.get("cells")):
                lines = [s for s in str(block.get("cells") or "").splitlines() if s.strip()]
                sep = "\t" if lines and "\t" in lines[0] else "|"
                columns = lines[0].split(sep) if lines else []
                if (len(lines) < 2 or len(columns) < 2 or any(not c.strip() for c in columns)
                        or any(len(s.split(sep)) != len(columns) for s in lines[1:])):
                    error(path, f"{label} needs column headings and equally sized data rows.")
            elif kind == "chart":
                style = block.get("style") or "Points"
                if style == "Compact pairs" and (not block.get("comparison") or block.get("interval")):
                    error(path, f"{label} needs two series without intervals for compact pairs.")
                if style == "Interval" and (not block.get("interval") or block.get("comparison")):
                    error(path, f"{label} needs an interval and a single series.")
                numbers = ["estimate"]
                if block.get("comparison"):
                    numbers.append("other")
                if block.get("interval"):
                    numbers.extend(["low", "high"])
                for view in entries(block, "views", f"{label} views", True):
                    for row in entries(view, "rows", f"{label} values", True):
                        row_name = f"{label}, {view.get('title')} / {row.get('title')}"
                        for key in ("other", "low", "high"):
                            if key not in numbers and row.get(key) not in ("", None):
                                error(path, f"{row_name} has {key} without a corresponding series or interval label.")
                        if any(type(row.get(k)) not in (int, float) or not math.isfinite(row[k]) for k in numbers):
                            error(path, f"{row_name} requires numeric values for {', '.join(numbers)}.")
                        elif style in ("Grouped bars", "Compact pairs") and any(row[k] < 0 for k in numbers):
                            error(path, f"{row_name} needs nonnegative values. Choose Points for a signed scale.")
                        elif block.get("interval") and not row["low"] <= row["estimate"] <= row["high"]:
                            error(path, f"{row_name} needs bounds surrounding the estimate.")
            elif kind not in ("text", "note", "formula", "detail"):
                error(path, f"{label} has an unknown type.")
    return "\n".join(value for value in rich_text if isinstance(value, str))


def validate_project_metadata(path: Path, params: dict) -> None:
    for field in ("categories", "career_fields", "industries", "methods", "tools", "business_skills"):
        value = params.get(field, [])
        if not isinstance(value, list) or any(not isinstance(x, str) or not x.strip() or "|" in x for x in value):
            error(path, f"{field} must be a list of nonempty strings without | separators.")
        elif field == "categories" and any(x not in CATEGORIES for x in value):
            error(path, "categories contains an unsupported discipline.")
    for field in ("links", "sources"):
        value = params.get(field, [])
        if not isinstance(value, list):
            error(path, f"{field} must be a list.")
            continue
        for entry in value:
            if not isinstance(entry, dict) or not isinstance(entry.get("title"), str) or not entry["title"].strip() or not isinstance(entry.get("url"), str):
                error(path, f"each {field} entry needs a title and HTTPS URL.")
                continue
            try:
                url = urlsplit(entry["url"])
                if url.scheme != "https" or not url.hostname or url.username or url.password:
                    error(path, f"{field} requires an HTTPS destination without credentials.")
            except ValueError:
                error(path, f"{field} contains an invalid URL.")
    sections = params.get("case_sections", [])
    if not isinstance(sections, list) or any(not isinstance(s, dict) or not isinstance(s.get("title"), str) or not isinstance(s.get("body", ""), str) for s in sections):
        error(path, "case_sections must be a list of title/body text mappings.")


def validate_capabilities(path: Path, data: object) -> None:
    """Demonstrated capabilities must point to evidence; Growth areas are labeled goals."""
    if not isinstance(data, list):
        error(path, "capabilities must be a list.")
        return
    for item in data:
        if not isinstance(item, dict) or not isinstance(item.get("title"), str) or not item["title"].strip():
            error(path, "each capability needs a title.")
            continue
        if item.get("status") not in {"Demonstrated", "Growth area"}:
            error(path, f"{item['title']}: status must be Demonstrated or Growth area.")
        evidence = item.get("evidence") or []
        if not isinstance(evidence, list) or any(not isinstance(e, dict) or not e.get("label") or not isinstance(e.get("url"), str) or not e["url"].startswith("/") for e in evidence):
            error(path, f"{item['title']}: evidence entries need a label and a site path starting with /.")
        elif item.get("status") == "Demonstrated" and not evidence:
            error(path, f"{item['title']}: Demonstrated capabilities require at least one evidence link.")


def error(path: Path, message: str) -> None:
    ERRORS.append(f"{path.relative_to(ROOT)}: {message}")


def parse_yaml_batch(items: list[dict[str, str]]) -> list[dict]:
    ruby = shutil.which("ruby")
    if not ruby:
        raise RuntimeError("Ruby is required for safe YAML validation. Install Ruby or use a runner that includes it.")
    program = """
require 'json'
require 'yaml'
require 'date'
items = JSON.parse(STDIN.read)
puts JSON.generate(items.map do |item|
  begin
    value = YAML.safe_load(item['yaml'], permitted_classes: [Date, Time], aliases: false)
    { 'path' => item['path'], 'data' => value }
  rescue StandardError => e
    { 'path' => item['path'], 'error' => e.message }
  end
end)
"""
    result = subprocess.run(
        [ruby, "-e", program], input=json.dumps(items), text=True,
        capture_output=True, check=False,
    )
    if result.returncode:
        raise RuntimeError(result.stderr.strip() or "Safe YAML validation failed.")
    return json.loads(result.stdout)


def valid_embed(url: str) -> bool:
    try:
        parsed = urlsplit(url)
        if parsed.scheme != "https" or parsed.username or parsed.password or parsed.port:
            return False
        if parsed.hostname == "datawrapper.dwcdn.net":
            return bool(re.fullmatch(r"/[A-Za-z0-9]+/(?:\d+/?)?", parsed.path))
        if parsed.hostname == "flo.uri.sh":
            return bool(re.fullmatch(r"/(?:visualisation|story)/\d+/embed/?", parsed.path))
        if parsed.hostname == "public.tableau.com":
            return bool(re.fullmatch(r"/(?:views|shared)/[^<>\s]+", parsed.path))
    except ValueError:
        return False
    return False


def resource_exists(reference: str, page: Path) -> bool:
    parsed = urlsplit(reference)
    if parsed.scheme:
        return parsed.scheme == "https" and bool(parsed.hostname)
    pathname = unquote(parsed.path)
    if ".." in Path(pathname).parts:
        return False
    if pathname.startswith("/uploads/"):
        candidates = [ROOT / "assets" / pathname.lstrip("/")]
    elif pathname.startswith("/"):
        candidates = [ROOT / "static" / pathname.lstrip("/")]
    else:
        candidates = [page.parent / pathname, ROOT / "assets" / pathname, ROOT / "static" / pathname]
    return any(p.is_file() for p in candidates)


def validate_time(path: Path, field: str, value: object) -> None:
    if not isinstance(value, str) or not value.strip():
        error(path, f"{field} must be an ISO publication date/time.")
        return
    try:
        # Ruby renders explicit YAML times with spaces; ISO strings from CMS
        # retain T. Both represent the same parseable date/time.
        instant = datetime.fromisoformat(value.replace(" UTC", "+00:00").replace("Z", "+00:00"))
        if instant.tzinfo is None:
            instant = instant.replace(tzinfo=EASTERN)
        # Round-trip catches local times skipped by spring DST transitions.
        round_trip = instant.astimezone(ZoneInfo("UTC")).astimezone(EASTERN)
        if instant.tzinfo == EASTERN and round_trip.replace(tzinfo=None) != instant.replace(tzinfo=None):
            error(path, f"{field} is a skipped Eastern daylight-saving time. Choose a valid local time.")
    except (ValueError, TypeError):
        error(path, f"{field} must be an ISO date/time, such as 2026-11-02T09:00:00.")


def main() -> int:
    documents: list[dict[str, str]] = []
    bodies: dict[str, str] = {}
    for path in sorted((ROOT / "content").rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        match = re.match(r"\A---\s*\n(.*?)\n---\s*\n?(.*)\Z", text, flags=re.S)
        if not match:
            error(path, "expected YAML metadata between --- delimiters.")
            continue
        relative = str(path.relative_to(ROOT))
        documents.append({"path": relative, "yaml": match.group(1)})
        bodies[relative] = match.group(2)
    config_path = ROOT / ".pages.yml"
    documents.append({"path": ".pages.yml", "yaml": config_path.read_text(encoding="utf-8")})
    capabilities_path = ROOT / "data" / "capabilities.yaml"
    if capabilities_path.is_file():
        documents.append({"path": "data/capabilities.yaml", "yaml": capabilities_path.read_text(encoding="utf-8")})
    try:
        parsed = parse_yaml_batch(documents)
    except RuntimeError as exc:
        print(f"Content validation failed: {exc}", file=sys.stderr)
        return 1
    slugs: dict[str, Path] = {}
    project_ids: set[str] = set()
    count = 0
    for item in parsed:
        path = ROOT / item["path"]
        if "error" in item:
            error(path, f"invalid YAML: {item['error']}")
            continue
        data = item["data"]
        if path == capabilities_path:
            validate_capabilities(path, data)
            continue
        if not isinstance(data, dict):
            error(path, "metadata must be a mapping.")
            continue
        if path == config_path:
            for key in ("media", "content"):
                if not isinstance(data.get(key), list) or not data[key]:
                    error(path, f"CMS {key} must be a nonempty list.")
            continue
        count += 1
        if not isinstance(data.get("title"), str) or not data["title"].strip():
            error(path, "title is required.")
        if "draft" in data and not isinstance(data["draft"], bool):
            error(path, "draft must be true or false, without quotes.")
        params = data.get("params") or {}
        if not isinstance(params, dict):
            error(path, "params must be a mapping.")
            continue
        validate_project_metadata(path, params)
        if path.is_relative_to(ROOT / "content/simulations") and path.name != "_index.md":
            if (data.get("build") or {}).get("list") != "never" or (data.get("sitemap") or {}).get("disable") is not True:
                error(path, "Simulations must stay out of the portfolio collections and sitemap.")
            bodies[item["path"]] += "\n" + validate_report(path, data)
        if path.is_relative_to(ROOT / "content" / "projects") and path.name != "_index.md":
            validate_project(path, data)
            bodies[item["path"]] += "\n" + validate_report(path, data)
            project_id = params.get("project_id")
            if isinstance(project_id, str):
                if project_id in project_ids:
                    error(path, "project_id must be unique.")
                project_ids.add(project_id)
        if data.get("lastmod"):
            validate_time(path, "lastmod", data["lastmod"])
        is_article = path.is_relative_to(ROOT / "content" / "blog") and path.name != "_index.md"
        if is_article:
            if not isinstance(data.get("draft"), bool):
                error(path, "journal articles require an explicit draft true/false value.")
            validate_time(path, "publishDate", data.get("publishDate"))
            relative = path.relative_to(ROOT / "content" / "blog")
            slug = str(relative.parent if path.name == "index.md" else relative.with_suffix(""))
            if slug in slugs:
                error(path, f"duplicates the article address used by {slugs[slug].relative_to(ROOT)}.")
            slugs[slug] = path
        elif "publishDate" in data and (data["publishDate"] or not path.is_relative_to(ROOT / "content/projects")):
            validate_time(path, "publishDate", data["publishDate"])
        thumbnail = params.get("thumbnail")
        if thumbnail and (not isinstance(thumbnail, str) or not resource_exists(thumbnail, path)):
            error(path, "thumbnail image does not exist or has an unsupported URL.")
        cover = params.get("cover")
        if cover:
            if not isinstance(cover, str) or not resource_exists(cover, path):
                error(path, "cover image does not exist or has an unsupported URL.")
            if not params.get("cover_alt"):
                error(path, "cover_alt is required when a cover image is supplied.")
        downloads = params.get("downloads") or []
        if not isinstance(downloads, list):
            error(path, "params.downloads must be a list.")
        else:
            for download in downloads:
                if not isinstance(download, dict) or not download.get("title") or not download.get("file"):
                    error(path, "each download needs a title and file.")
                elif not isinstance(download["file"], str) or not resource_exists(download["file"], path):
                    error(path, f"download does not exist: {download.get('file')}")
        embeds = params.get("embeds") or []
        if not isinstance(embeds, list):
            error(path, "params.embeds must be a list.")
        else:
            for embed in embeds:
                if not isinstance(embed, dict) or not embed.get("title"):
                    error(path, "each embed needs a title and supported URL.")
                elif not isinstance(embed.get("url"), str) or not valid_embed(embed["url"]):
                    error(path, f"unsupported embed URL: {embed.get('url')}")
        # Syntax demonstrations inside fenced or inline code are not rendered
        # images and must not be treated as missing article resources.
        rendered_body = re.sub(
            r"(?ms)^(`{3,}|~{3,})[^\n]*\n.*?^\1[ \t]*\n?", "", bodies[item["path"]]
        )
        rendered_body = re.sub(r"`+[^`]*`+", "", rendered_body)
        for alt, reference in re.findall(r"!\[([^\]]*)\]\(([^\s)]+)(?:\s+[^)]*)?\)", rendered_body):
            if not alt.strip():
                error(path, "article images need descriptive alternative text.")
            if not resource_exists(reference, path):
                error(path, f"article image does not exist: {reference}")
    if ERRORS:
        print("Content validation failed:", file=sys.stderr)
        for message in ERRORS:
            print(f"- {message}", file=sys.stderr)
        return 1
    print(f"Validated {count} content pages and the browser editor configuration.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
