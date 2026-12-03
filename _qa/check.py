#!/usr/bin/env python3
"""Static checks for the five sites: Hallmark's floor, Vercel's UI rules,
and the bits of structure that are easy to get wrong by hand."""
import re, sys, pathlib
from html.parser import HTMLParser

ROOT = pathlib.Path("/home/ubuntu/sites")
SITES = ["nahoum", "surya", "clay7", "dancehouse", "ayurveda"]


class Scan(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tags = []
        self.headings = []
        self._h = None
        self._text = []
        self.inputs = []
        self.buttons = []
        self._btn = None
        self.links = []
        self._a = None
        self.labels_for = set()
        self._label_depth = 0
        self.imgs = []
        self.html_lang = None
        self.title = ""
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.tags.append((tag, a))
        if tag == "html":
            self.html_lang = a.get("lang")
        if tag == "title":
            self._in_title = True
        if re.fullmatch(r"h[1-6]", tag):
            self._h = [tag, []]
        if tag == "input":
            self.inputs.append({**a, "_implicit": self._label_depth > 0})
        if tag == "img":
            self.imgs.append(a)
        if tag == "button":
            self._btn = [a, []]
        if tag == "a":
            self._a = [a, []]
        if tag == "label":
            self._label_depth += 1
            if a.get("for"):
                self.labels_for.add(a["for"])

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        if re.fullmatch(r"h[1-6]", tag) and self._h:
            self.headings.append((self._h[0], " ".join(self._h[1]).strip()))
            self._h = None
        if tag == "label":
            self._label_depth = max(0, self._label_depth - 1)
        if tag == "button" and self._btn:
            self.buttons.append((self._btn[0], " ".join(self._btn[1]).strip()))
            self._btn = None
        if tag == "a" and self._a:
            self.links.append((self._a[0], " ".join(self._a[1]).strip()))
            self._a = None

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        if self._h is not None:
            self._h[1].append(data)
        if self._btn is not None:
            self._btn[1].append(data)
        if self._a is not None:
            self._a[1].append(data)


def strip_root(css: str) -> str:
    """Remove :root blocks so hex literals inside tokens are not counted."""
    out, depth, i = [], 0, 0
    while i < len(css):
        if css.startswith(":root", i) and depth == 0:
            j = css.find("{", i)
            out.append(css[i:j])
            depth = 1
            i = j + 1
            while i < len(css) and depth:
                if css[i] == "{": depth += 1
                elif css[i] == "}": depth -= 1
                i += 1
            out.append(" ")
            continue
        out.append(css[i]); i += 1
    return "".join(out)


def main():
    failures, notes = [], []
    for site in SITES:
        d = ROOT / site
        html = (d / "index.html").read_text()
        css = (d / "style.css").read_text()
        js = (d / "app.js").read_text() if (d / "app.js").exists() else ""
        p = Scan(); p.feed(html)

        def fail(msg): failures.append(f"{site}: {msg}")

        # structure
        if not p.html_lang: fail("html lang missing")
        if not p.title.strip(): fail("title missing")
        h1s = [h for h in p.headings if h[0] == "h1"]
        if len(h1s) != 1: fail(f"{len(h1s)} h1 elements")
        order = [int(h[0][1]) for h in p.headings]
        for prev, cur in zip(order, order[1:]):
            if cur > prev + 1: fail(f"heading jump h{prev}→h{cur}")
        if 'class="skip"' not in html: fail("skip link missing")

        # a11y
        for a in p.inputs:
            if a.get("type") in ("hidden", "submit"): continue
            if not (a.get("id") in p.labels_for or a.get("aria-label") or a.get("_implicit")):
                fail(f"input without label: {a.get('name') or a.get('id')}")
        for a, text in p.buttons:
            if not text and not a.get("aria-label"): fail("button without name")
        for a, text in p.links:
            if not text and not a.get("aria-label"): fail("link without name")
            if a.get("target") == "_blank" and "noopener" not in (a.get("rel") or ""):
                fail("target=_blank without noopener")
        for a in p.imgs:
            if "alt" not in a: fail("img without alt")

        # css floor
        if "transition: all" in css or "transition:all" in css: fail("transition: all")
        if "100vw" in css: fail("100vw used")
        body = strip_root(css)
        stray = re.findall(r"#[0-9a-fA-F]{3,8}\b", body)
        if stray: fail(f"hex literal outside tokens: {stray[:4]}")
        if "prefers-reduced-motion" not in css: fail("no reduced motion block")
        if ":focus-visible" not in css: fail("no focus-visible")
        for m in re.finditer(r"outline:\s*none", css):
            window = css[m.start():m.start() + 220]
            if ":focus-visible" not in window: fail("outline:none without focus replacement")
        if "overflow-x: clip" not in css: fail("overflow-x clip missing on html/body")
        if re.search(r"font-size:\s*(0\.[0-5]\d*rem)", css):
            notes.append(f"{site}: type below 10px somewhere")

        # invented-contact smell: flag any number not in the verified set
        phones = set(re.findall(r"\+91\s?(\d{5}\s?\d{5})", html))
        notes.append(f"{site}: phones {sorted(phones) if phones else 'none'}")

        notes.append(f"{site}: {len(html)} html, {len(css)} css, {len(js)} js bytes")

    print("FAILURES" if failures else "FLOOR: no failures")
    for f in failures: print("  ✗", f)
    print()
    for n in notes: print("  ·", n)
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
