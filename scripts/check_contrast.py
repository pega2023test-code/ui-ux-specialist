#!/usr/bin/env python3
"""Check token contrast in both themes: WCAG AA normally, and 7:1 text when the OS asks for more. Exits 1 on failure."""
import pathlib
import re
import sys

default = pathlib.Path(__file__).resolve().parent.parent / "tokens/tokens.css"
css = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else default).read_text()
base, _, more = css.partition("@media (prefers-contrast: more)")
more = more.partition("@media")[0]

SURFACES = ["canvas", "surface", "surface-raised", "surface-sunken"]
PAIRS = [(t, s, 4.5) for t in ["text", "text-muted", "text-subtle", "accent",
                               "danger", "warning", "success"] for s in SURFACES]
PAIRS += [("border-control", s, 3.0) for s in SURFACES]
PAIRS += [("on-action", "action", 4.5), ("on-action", "action-hover", 4.5)]
PAIRS += [("on-danger", "danger", 4.5), ("on-danger", "danger-hover", 4.5)]
PAIRS += [("text-muted", c + "-soft", 4.5) for c in ["accent", "danger", "warning", "success"]]
PAIRS += [(c, c + "-soft", 4.5) for c in ["accent", "danger", "warning", "success"]]
PAIRS += [("text", c + "-soft", 4.5) for c in ["accent", "danger", "warning", "success"]]


def luminance(color):
    channels = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def over(color, base):
    """Flatten #rrggbbaa over #rrggbb."""
    a = int(color[7:9], 16) / 255
    return "#" + "".join(f"{round(int(color[i:i + 2], 16) * a + int(base[i:i + 2], 16) * (1 - a)):02x}" for i in (1, 3, 5))


def check(name, css, text_minimum):
    """The last declaration of a token wins, as it does in the browser."""
    tokens = {n: (l, d) for n, l, d in re.findall(
        r"--([\w-]+):\s*light-dark\((#[0-9a-fA-F]{6}),\s*(#[0-9a-fA-F]{6})\)", css)}
    pairs = list(PAIRS)
    tints = re.findall(r"--tint:\s*light-dark\((#[0-9a-fA-F]{8}),\s*(#[0-9a-fA-F]{8})\)", css)
    if tints:
        for s in ["canvas", "surface", "surface-raised"]:
            if s in tokens:
                tokens[f"tint on {s}"] = tuple(over(tints[-1][i], tokens[s][i]) for i in (0, 1))
                pairs += [(t, f"tint on {s}", 4.5) for t in ["text", "text-muted"]]
    missing = sorted({n for a, b, _ in pairs for n in (a, b)} - tokens.keys())
    if missing:
        sys.exit("Missing or not light-dark(#rrggbb, #rrggbb): " + ", ".join(missing))

    failures = 0
    for i, theme in enumerate(["light", "dark"]):
        for fg, bg, need in pairs:
            need = text_minimum if need == 4.5 else need
            hi, lo = sorted([luminance(tokens[fg][i]), luminance(tokens[bg][i])], reverse=True)
            ratio = (hi + 0.05) / (lo + 0.05)
            if ratio < need:
                failures += 1
                print(f"FAIL {name}, {theme}: {fg} on {bg} is {ratio:.2f}, needs {need}")
    print(f"{name}: {len(pairs) * 2 - failures}/{len(pairs) * 2} pairs pass")
    return failures


failed = check("Standard", base, 4.5)
if more:
    PAIRS += [("border", s, 3.0) for s in SURFACES]
    failed += check("More contrast", base + more, 7)
sys.exit(1 if failed else 0)
