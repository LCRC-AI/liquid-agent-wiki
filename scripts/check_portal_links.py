"""Check built portal/docs links, including return-home links under a URL prefix.

Run after the frontend and bilingual documentation builds. No server is needed.
This complements real browser interaction testing; it does not replace it.
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

SOFTWARE_URL = "https://github.com/LCRC-AI/liquid-agent-release"
WAITLIST_URL = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=as2-rtQxAUuVzoJ0r-hT2crr7c84XABNtm_gHP1xL7VUN0owN1JPSFlaRzlCWVlCME1IMTNKWFlENC4u"


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []
        self.home = []
        self.anchors = []
        self._anchor = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.references.extend(attrs[key] for key in ("href", "src") if attrs.get(key))
        classes = attrs.get("class", "").split()
        if tag == "a":
            self._anchor = {"href": attrs.get("href", ""), "text": "", "class": classes}
            if "docs-home" in classes or "md-header__title" in classes or "md-logo" in classes:
                self.home.append(attrs.get("href", ""))

    def handle_data(self, data):
        if self._anchor is not None:
            self._anchor["text"] += data

    def handle_endtag(self, tag):
        if tag == "a" and self._anchor is not None:
            self.anchors.append(self._anchor)
            self._anchor = None


def check(root: Path):
    count = 0
    docs = 0
    errors = []
    pages = list(root.rglob("*.html"))
    if not (root / "docs/en/index.html").is_file() or not (root / "docs/zh/index.html").is_file():
        raise SystemExit("Build both language versions of the documentation first.")
    for file in pages:
        relative = file.relative_to(root).as_posix()
        parser = Links()
        parser.feed(file.read_text(encoding="utf-8"))
        if relative in ("docs/en/getting-started/installation/index.html", "docs/zh/getting-started/installation/index.html"):
            label = "Open the GitHub repository" if relative.startswith("docs/en/") else "打开 GitHub 仓库"
            buttons = [anchor["href"] for anchor in parser.anchors
                       if "md-button--primary" in anchor["class"] and anchor["text"].strip() == label]
            if buttons != [SOFTWARE_URL]:
                errors.append(f"{relative}: expected one {label} button pointing to {SOFTWARE_URL}")
            waitlist = [anchor for anchor in parser.anchors if anchor["text"].strip() == "Join the Waitlist"]
            if (len(waitlist) != 1 or "md-button--primary" not in waitlist[0]["class"]
                    or waitlist[0]["href"] != WAITLIST_URL):
                errors.append(f"{relative}: expected one primary Join the Waitlist link")
        if relative in ("docs/en/release-terms/index.html", "docs/zh/release-terms/index.html"):
            body = file.read_text(encoding="utf-8")
            for required in ("LIQUID-Agent Terms of Use", "10. Permissions and enquiries"):
                if required not in body:
                    errors.append(f"{relative}: missing agreement content: {required}")
            for removed in (
                "LIQUID-Agent Early Access Evaluation Agreement",
                "Participant acknowledgement",
                "Participant information",
                "University approval / authorised representative",
                "Document status:",
                "<strong>Contact:</strong>",
                "<strong>Purpose.</strong>",
            ):
                if removed in body:
                    errors.append(f"{relative}: removed agreement preamble is still present: {removed}")
        base = "https://portal.test/" + relative
        for ref in parser.references:
            target_url = urlsplit(urljoin(base, ref))
            if target_url.netloc != "portal.test":
                continue
            target = root / unquote(target_url.path.lstrip("/"))
            if target.is_dir():
                target /= "index.html"
            count += 1
            if not target.is_file():
                errors.append(f"{relative}: missing {ref}")
        if relative.startswith(("docs/en/", "docs/zh/")) and file.name == "index.html":
            docs += 1
            for anchor in parser.anchors:
                href = anchor["href"]
                target = urlsplit(href)
                if (target.hostname == "github.com" and target.path.lower().startswith("/lcrc-ai/liquid-agent")
                        and href != SOFTWARE_URL):
                    errors.append(f"{relative}: {href} should link to the software repository homepage")
            sources = [a["href"] for a in parser.anchors if "md-source" in a["class"]]
            if sources != [SOFTWARE_URL, SOFTWARE_URL]:
                errors.append(f"{relative}: header and mobile GitHub statistics must use {SOFTWARE_URL}, got {sources}")
            if len(parser.home) != 4:
                errors.append(f"{relative}: expected header/mobile logos, brand title and back-to-home links")
            for prefix in ("/", "/liquid-agent-wiki/"):
                for ref in parser.home:
                    actual = urljoin("https://portal.test" + prefix + relative, ref)
                    expected = "https://portal.test" + prefix + "#/"
                    if actual != expected:
                        errors.append(f"{relative}: {actual} != {expected}")
    if errors:
        raise SystemExit("\n".join(errors))
    portal_javascript = "\n".join(path.read_text(encoding="utf-8") for path in (root / "assets").glob("*.js"))
    if "getting-started/installation/" not in portal_javascript or "launch=1" in portal_javascript:
        raise SystemExit("Built Try it actions must open installation documentation without a launch/probe query.")
    if "release-terms/" not in portal_javascript or "Terms of Use" not in portal_javascript:
        raise SystemExit("Built portal footer must link to the Terms of Use page.")
    if SOFTWARE_URL not in portal_javascript or SOFTWARE_URL + "/" in portal_javascript:
        raise SystemExit("Portal links to the software repository must point to its homepage.")
    public_text = {".html", ".js", ".css", ".json", ".txt", ".xml"}
    if any("huggingface.co/datasets/LCRC-AI/liquid-agent" in path.read_text(encoding="utf-8", errors="ignore")
           for path in root.rglob("*") if path.is_file() and path.suffix in public_text):
        raise SystemExit("Public build still links to the retired installer downloads.")
    if (root / "docs/en/assets/workspace-handoff.js").exists() or (root / "docs/zh/assets/workspace-handoff.js").exists():
        raise SystemExit("Local-workspace handoff script must not be included in the public docs build.")
    print(f"PASS: {count} local references; {docs} documentation pages with four working home links at root and under a project prefix.")


if __name__ == "__main__":
    check(Path(__file__).resolve().parents[1] / "frontend/dist")
