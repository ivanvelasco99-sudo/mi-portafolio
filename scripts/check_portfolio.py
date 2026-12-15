import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class PortfolioParser(HTMLParser):
    CDATA_CONTENT_ELEMENTS = (*HTMLParser.CDATA_CONTENT_ELEMENTS, "title")

    def __init__(self):
        super().__init__()
        self.tags = set()
        self.ids = set()
        self.references = []
        self.in_title = False
        self.title = ""
        self.title_closed = False

    def handle_starttag(self, tag, attributes):
        self.tags.add(tag)
        if tag == "title":
            self.in_title = True
        for name, value in attributes:
            if not value:
                continue
            if name == "id":
                self.ids.add(value)
            if name in {"src", "href"}:
                self.references.append((self.getpos()[0], value))

    def handle_endtag(self, tag):
        if tag == "title" and self.in_title:
            self.in_title = False
            self.title_closed = True

    def handle_data(self, text):
        if self.in_title:
            self.title += text


def check_portfolio(publish_dir):
    homepage = publish_dir / "index.html"
    if not homepage.is_file():
        return [f"No se encontró {homepage}."]

    parser = PortfolioParser()
    parser.feed(homepage.read_text(encoding="utf-8"))
    parser.close()

    errors = []
    if not parser.title_closed or not parser.title.strip() or "<" in parser.title:
        errors.append("La portada necesita un <title> con texto y un cierre </title> válido.")
    for tag in sorted({"body", "main"} - parser.tags):
        errors.append(f"Falta <{tag}> en la portada.")

    for line, reference in parser.references:
        url = urlsplit(reference)
        if url.scheme or url.netloc:
            continue
        if url.path:
            target = (publish_dir / unquote(url.path).lstrip("/")).resolve()
            if not target.is_relative_to(publish_dir) or not (
                target.is_file() or (target / "index.html").is_file()
            ):
                errors.append(f"Línea {line}: no existe la ruta local {reference}.")
        elif url.fragment and unquote(url.fragment) not in parser.ids:
            errors.append(f"Línea {line}: no existe el destino {reference}.")
    return errors


if __name__ == "__main__":
    problems = check_portfolio(Path(sys.argv[1]).resolve())
    if problems:
        sys.exit("No se puede publicar el portafolio:\n" + "\n".join(problems))
    print("Portada y referencias locales verificadas.")
