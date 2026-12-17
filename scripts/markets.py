"""Build a local research report. Never write to the inventory or Pages."""

import csv
import json
import re
from collections import Counter, defaultdict
from datetime import date
from decimal import Decimal, ROUND_HALF_UP
from html import escape
from pathlib import Path
from string import Template
from tempfile import NamedTemporaryFile
from urllib.parse import urlsplit


VAULT = Path(__file__).resolve().parents[1] / "coinvault"
TEMPLATE = Path(__file__).with_suffix(".html")


def link(url: str, label: str) -> str:
    parsed = urlsplit(url)
    if parsed.scheme != "https" or not parsed.hostname:
        raise ValueError(f"Expected an HTTPS research source: {url}")
    return f'<a target="_blank" rel="noreferrer" href="{escape(url)}">{escape(label)}</a>'


def positive(value: object) -> Decimal:
    if isinstance(value, bool) or not isinstance(value, (Decimal, int)):
        raise ValueError(f"Expected a numeric amount or exchange rate, got {value!r}")
    number = Decimal(value)
    if not number.is_finite() or number <= 0:
        raise ValueError(f"Amount or exchange rate must be positive: {value}")
    return number


def rand(amount: Decimal) -> str:
    return f"R{amount.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP):,.2f}"


def converted(sale: dict, rates: dict, as_of: date) -> tuple[Decimal, str]:
    sold = date.fromisoformat(sale["date"])
    fx = date.fromisoformat(sale.get("fx_date", sale["date"]))
    currency = sale["currency"]
    if not fx <= sold <= as_of or not re.fullmatch("[A-Z]{3}", currency):
        raise ValueError(f"Check sale date, rate date and currency: {sale['source']}")
    amount = positive(sale["amount"])
    if currency == "ZAR":
        return amount, "Local currency"
    day = fx.isoformat()
    quotes = rates[day]
    # ECB quotes both currencies per euro, not rand per foreign unit.
    foreign = Decimal(1) if currency == "EUR" else positive(quotes[currency])
    rate = positive(quotes["ZAR"]) / foreign
    codes = "ZAR" if currency == "EUR" else f"{currency}+ZAR"
    url = (f"https://data-api.ecb.europa.eu/service/data/EXR/D.{codes}.EUR.SP00.A"
           f"?startPeriod={day}&endPeriod={day}&format=csvdata")
    return amount * rate, link(url, f"{day} · {rate:.5f}")


def market_comparison(group: dict, highs: dict[str, Decimal]) -> str:
    home = group["issuer"]
    if group["basis"] != "hammer" or home not in highs or len(highs) < 2:
        return ""
    other = max(price for market, price in highs.items() if market != home)
    gap = highs[home] - other
    bars = "".join(
        f'<div class="bar"><span>{escape(market)}</span>'
        f'<meter min="0" max="{max(highs.values())}" value="{value}"></meter>'
        f'<strong>{rand(value)}</strong></div>'
        for market, value in sorted(highs.items(), key=lambda pair: -pair[1])
    )
    return f"""<article data-issuer="{escape(home)}">
        <h3>{escape(home)} · {escape(group['issue'])} · {escape(group['grade'])}</h3>
        {bars}
        <p>Highest hammer in the issuing market minus the best other market: <b>{rand(gap)}</b>.
        With an illustrative 15% seller fee on both sides, the difference before fixed costs
        is <b>{rand(gap * Decimal('0.85'))}</b>. Deduct the difference in shipping and other costs next.</p>
        <p>{escape(group['note'])}</p></article>"""


def prices(data: dict) -> tuple[str, str, int]:
    as_of = date.fromisoformat(data["as_of"])
    seen = set()
    rows, comparisons = [], []
    for index, group in enumerate(data["comparisons"]):
        issuer = escape(group["issuer"])
        if group["basis"] not in ("hammer", "record") or not group["sales"]:
            raise ValueError(f"Only completed sales belong in comparisons: {group['issue']}")
        highs = {}
        results = []
        for sale in group["sales"]:
            key = (sale["date"], sale["market"], sale["source"])
            if key in seen:
                raise ValueError(f"Duplicate sale: {key}")
            seen.add(key)
            value, fx = converted(sale, data["ecb"], as_of)
            market = sale["market"]
            highs[market] = max(highs.get(market, value), value)
            results.append((value, fx, sale))
        comparisons.append(market_comparison(group, highs))
        rows.append(f'<tbody id="sale-{index}" data-issuer="{issuer}">')
        for i, (value, fx, sale) in enumerate(sorted(results, key=lambda row: -row[0])):
            source = link(sale["url"], sale["source"])
            if "detail" in sale:
                source += " · " + link(sale["detail"], "Grade")
            auction = re.match(r"https://www\.numisbids\.com/sale/(\d+)/", sale["url"])
            if auction:
                number = auction[1]
                source += " · " + link(f"https://www.numisbids.com/pr/{number}", "Prices")
                source += " · " + link(f"https://www.numisbids.com/sales/hosted/saleinformation.php?sid={number}", "Session")
            basis = "Reported record" if group["basis"] == "record" else "Hammer"
            if len(results) > 1 and i == 0:
                basis += f" · high of {len(results)}"
            rows.append(f"""<tr>
                <td>{issuer} · {escape(group['issue'])}<small>{escape(group['grade'])}</small></td>
                <td>{escape(sale['market'])} · {sale['date']}<small>{source}</small></td>
                <td>{sale['currency']} {sale['amount']:,.2f}<small>{basis}</small></td>
                <td><strong>{rand(value)}</strong><small>{fx}</small></td>
                </tr>""")
        rows.append(f'<tr class="comment"><td colspan="4">{escape(group["note"])}</td></tr></tbody>')
    return "".join(rows), "".join(comparisons), len(seen)


def photo_register(rows: list[dict[str, str]], comparisons: list[dict], item_ids: set[str]) -> tuple[str, str]:
    positions = {row["position"]: row["issuer"] for row in rows}
    if len(positions) != len(rows) or "" in positions:
        raise ValueError("Each photo position must be present and unique")
    results = defaultdict(list)
    for index, group in enumerate(comparisons):
        for position in group.get("positions", []):
            if positions.get(position) != group["issuer"] or group["basis"] != "hammer":
                raise ValueError(f"Check photo comparison: {position} / {group['issue']}")
            for sale in group["sales"]:
                results[position].append(
                    f'<a href="#sale-{index}">{escape(sale["market"])} · {sale["date"]} · '
                    f'{sale["currency"]} {sale["amount"]:,.2f}</a>')

    counts = Counter()
    entries = []
    for row in rows:
        position = row["position"]
        if not re.fullmatch(r"[1-9][0-9]*", row["seen"]) or not row["views"].split():
            raise ValueError(f"Check visible quantity and views: {position}")
        if not set(row["candidates"].split()) <= item_ids:
            raise ValueError(f"Unknown candidate ID at {position}")
        counts[row["kind"]] += int(row["seen"])
        views = []
        for name in row["views"].split():
            if not re.fullmatch(r"[a-z][a-z0-9-]*-[1-9][0-9]*", name):
                raise ValueError(f"Invalid scan reference: {name}")
            label = name.replace("trays-", "").replace("notes-", "").replace("-detail-", ".")
            views.append(f'<a target="_blank" rel="noreferrer" href="./showcase/plates/{name}.jpg">{label}</a>')
        reference = row["numista"]
        if reference and not re.fullmatch(r"[1-9][0-9]*", reference):
            raise ValueError(f"Invalid catalogue number at {position}")
        source = link(f"https://en.numista.com/{reference}", f"N#{reference}") if reference else ""
        issuer = escape(row["issuer"])
        entries.append(f"""<tr data-issuer="{issuer}">
            <td><b>{escape(position)}</b><small>{' · '.join(views)}</small></td>
            <td>{escape(row['kind'])} × {row['seen']}<small>{escape(row['status'])}</small></td>
            <td>{issuer} · {escape(row['denomination'] or 'value open')} · {escape(row['year'] or 'date open')}
                <small>{source}</small></td>
            <td>{escape(row['observation'])}<small>{escape(row['candidates'])}</small></td>
            <td>{'<br>'.join(results[position]) or 'Not matched'}</td>
            </tr>""")
    totals = " · ".join(f"{escape(kind)}: {count}" for kind, count in counts.items())
    return "".join(entries), totals


def build(items: list[dict], data: dict, register: list[dict[str, str]] | None = None) -> str:
    inventory = defaultdict(list)
    for item in items:
        issuer = item["issuer"] or "Unknown issuer"
        year = item["year"] if item["year"] is not None else "date open"
        denomination = item["denomination"] or "denomination open"
        inventory[issuer].append(f"{item['id']} · {denomination} · {year}")
    results, chart, count = prices(data)
    entries, totals = photo_register(register or [], data["comparisons"], {item["id"] for item in items})
    leads = "".join(
        f'<li data-issuer="{escape(row["issuer"])}"><b>{escape(row["issuer"])}</b>'
        f' · {link(row["url"], row["source"])} — {escape(row["text"])}</li>'
        for row in data["leads"]
    )
    issuers = sorted(set(inventory) | {row["issuer"] for row in data["comparisons"] + data["leads"]})
    routes = []
    for issuer in issuers:
        route = data["routes"].get(issuer)
        examples = "<br>".join(escape(label) for label in inventory[issuer])
        if route:
            guidance = (f'<td>{escape(route["check"])}<small>{link(route["url"], route["reference"])}</small></td>'
                        f'<td>{escape(route["home"])}</td><td>{escape(route["away"])}</td>')
        else:
            guidance = '<td colspan="3">No route researched yet. Confirm the issuer before pricing.</td>'
        routes.append(f'<tr data-issuer="{escape(issuer)}"><td><strong>{escape(issuer)}</strong>'
                      f'<small>{examples}</small></td>{guidance}</tr>')
    return Template(TEMPLATE.read_text(encoding="utf-8")).substitute(
        date=data["as_of"], items=len(items), issuers=len(inventory), results=count,
        undated=sum(item["year"] is None for item in items),
        filters="".join(f"<option>{escape(issuer)}</option>"
                        for issuer in sorted(set(issuers) | {row["issuer"] for row in register or []})),
        register_hidden="" if entries else "hidden", register_rows=entries, register_totals=totals,
        register_notes="".join(f"<p>{escape(note)}</p>" for note in data.get("photo_review", [])),
        chart=chart, prices=results, leads=leads, routes="".join(routes),
    )


def main() -> None:
    research = VAULT / "review/world-markets.json"
    files = sorted((VAULT / "inventory/items").glob("*.json"))
    if not files or not research.is_file():
        raise FileNotFoundError("Restore the private inventory and coinvault/review/world-markets.json first.")
    items = [json.loads(p.read_text(encoding="utf-8")) for p in files]
    data = json.loads(research.read_text(encoding="utf-8"), parse_float=Decimal)
    register = []
    if "photo_review" in data:
        with (VAULT / "review/photo-register.csv").open(encoding="utf-8-sig", newline="") as file:
            register = list(csv.DictReader(file, strict=True))
        if not register:
            raise ValueError("The private photo register is empty")
    report = build(items, data, register)
    for row in register:
        for name in row["views"].split():
            image = VAULT / "output/showcase/plates" / f"{name}.jpg"
            if not image.is_file():
                raise FileNotFoundError(f"Missing private scan: {image}")
    output = VAULT / "output/markets.html"
    output.parent.mkdir(exist_ok=True)
    with NamedTemporaryFile("w", dir=output.parent, encoding="utf-8", delete=False) as tmp:
        tmp.write(report)
    Path(tmp.name).replace(output)
    print(f"Built private market report for {len(items)} records: {output}")


if __name__ == "__main__":
    main()
