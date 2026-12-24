import posixpath
import re
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit


ROOT = Path(__file__).resolve().parents[1]
URL_ATTRIBUTE = re.compile(
    r"""(?P<prefix>\b(?P<name>href|src|srcset|poster|action)\s*=\s*)
    (?P<quote>["'])(?P<value>.*?)(?P=quote)""",
    re.IGNORECASE | re.DOTALL | re.VERBOSE,
)
SRCSET_URL = re.compile(r"(?<![\w:./])/(?!/)[^\s,]+")


def _relative_site_url(value: str, output_path: Path) -> str:
    if not value.startswith("/") or value.startswith("//"):
        return value

    parts = urlsplit(value)
    parent = output_path.parent.resolve().relative_to(ROOT).as_posix() or "."
    relative = posixpath.relpath(parts.path.lstrip("/") or ".", parent)
    if parts.path.endswith("/") and not relative.endswith("/"):
        relative += "/"
    if relative == ".":
        relative = "./"

    return urlunsplit(("", "", relative, parts.query, parts.fragment))


def rebase_html_paths(content: str, output_path: Path | str) -> str:
    output_path = Path(output_path)
    if not output_path.is_absolute():
        output_path = ROOT / output_path

    def replace_attribute(match: re.Match[str]) -> str:
        value = match.group("value")
        if match.group("name").lower() == "srcset":
            value = SRCSET_URL.sub(
                lambda url: _relative_site_url(url.group(0), output_path),
                value,
            )
        else:
            value = _relative_site_url(value, output_path)
        return f'{match.group("prefix")}{match.group("quote")}{value}{match.group("quote")}'

    return URL_ATTRIBUTE.sub(replace_attribute, content)
