import unittest
from datetime import date
from decimal import Decimal

from scripts.markets import build, converted, prices


def sample():
    return {
        "as_of": "2025-01-06",
        "ecb": {"2025-01-03": {"ZAR": 20, "USD": Decimal("1.25")}},
        "routes": {},
        "leads": [],
        "comparisons": [{
            "issuer": "Home", "issue": "Coin", "grade": "MS65", "basis": "hammer", "note": "",
            "sales": [
                {"market": "Home", "date": "2025-01-04", "fx_date": "2025-01-03", "currency": "USD",
                 "amount": 10, "url": "https://example.org/a", "source": "A / 1"},
                {"market": "Abroad", "date": "2025-01-03", "currency": "EUR",
                 "amount": 9, "url": "https://example.org/b", "source": "B / 2"},
            ],
        }],
    }


class MarketTests(unittest.TestCase):
    def test_sales_rank_by_cross_rate_not_face_amount_and_exclude_leads(self):
        data = sample()
        data["leads"].append({"issuer": "Home", "source": "Asking", "url": "https://example.org/c",
                              "text": "Unsold at 900"})
        html = build([], data)
        sold = html.split('id="sales"')[1].split('id="routes"')[0]
        self.assertLess(sold.index("R180.00"), sold.index("R160.00"))
        self.assertIn("high of 2", sold)
        self.assertIn("R-20.00", html)
        self.assertNotIn("Unsold", sold)
        self.assertIn("Unsold at 900", html)

    def test_invalid_sale_cannot_create_a_high(self):
        data = sample()
        sale = data["comparisons"][0]["sales"][0]
        for change in ({"amount": 0}, {"amount": None}, {"fx_date": "2025-01-05"}):
            with self.subTest(change=change), self.assertRaises(ValueError):
                converted(sale | change, data["ecb"], date.fromisoformat(data["as_of"]))
        data["comparisons"][0]["sales"].append(sale.copy())
        with self.assertRaisesRegex(ValueError, "Duplicate sale"):
            prices(data)

    def test_only_inventory_identifiers_and_type_fields_enter_report(self):
        item = {"id": "N-000001", "issuer": "Home", "denomination": "<note>", "year": None,
                "observed": {"serial_number": "private-serial"}, "storage": {"album": "private-location"}}
        html = build([item], sample())
        self.assertIn("N-000001 · &lt;note&gt; · date open", html)
        self.assertNotIn("private-serial", html)
        self.assertNotIn("private-location", html)

    def test_paired_views_and_grouped_coins_do_not_multiply_sales_or_inventory(self):
        data = sample()
        data["comparisons"][0]["positions"] = ["tray-A"]
        row = {"position": "tray-A", "kind": "Coin", "seen": "4", "issuer": "Home",
               "denomination": "10 cents", "year": "", "status": "Check", "candidates": "",
               "observation": "Compare <edges>", "numista": "", "views": "trays-1-detail-3 trays-2-detail-1"}
        html = build([], data, [row])
        register = html.split('<section id="register"')[1].split("</section>")[0]
        self.assertIn("2 documented results · 0 inventory records", html)
        self.assertIn("Coin: 4", register)
        self.assertIn("Compare &lt;edges&gt;", register)
        self.assertIn("date open", register)
        self.assertEqual(register.count('href="./showcase/plates/'), 2)
        self.assertEqual(register.count('href="#sale-0"'), 2)
        self.assertIn('id="sale-0"', html)
        self.assertIn("USD 10.00", register)

    def test_invalid_photo_links_and_mismatched_prices_fail_the_build(self):
        data = sample()
        group = data["comparisons"][0]
        group["positions"] = ["A"]
        row = {"position": "A", "issuer": "Home", "seen": "1", "kind": "Coin",
               "candidates": "", "views": "trays-1-detail-1"}
        for changes in ({"issuer": "Elsewhere"}, {"position": "B"}, {"seen": "0"},
                        {"candidates": "C-000999"}, {"views": "../../private-1"}):
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                build([], data, [row | changes])
        with self.assertRaisesRegex(ValueError, "unique"):
            build([], data, [row, row])
        group["basis"] = "record"
        with self.assertRaisesRegex(ValueError, "comparison"):
            build([], data, [row])
