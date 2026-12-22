"""Report editing constraints shared by CMS and hand-written content."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("validator", Path(__file__).parents[1] / "scripts/validate_content.py")
v = importlib.util.module_from_spec(spec)
spec.loader.exec_module(v)


class ReportValidation(unittest.TestCase):
    def setUp(self):
        v.ERRORS.clear()
        self.path = v.ROOT / "content/projects/example/index.md"

    def check(self, **block):
        v.ERRORS.clear()
        v.validate_report(self.path, {"chapters": [{"title": "Study", "blocks": [block]}]})
        return v.ERRORS

    def test_table_accepts_spreadsheets_and_manual_entry(self):
        for cells in ("Label\tValue\r\nRate\t0\r\n", "Label | Value\nRate | 0"):
            self.assertFalse(self.check(kind="table", cells=cells))
        self.assertTrue(self.check(kind="table", cells="Group|Rate\nA"))

    def test_intervals_and_optional_values(self):
        row = {"estimate": 0, "low": -0.5, "high": 2}
        chart = dict(kind="chart", interval="95% CI", views=[{"rows": [row]}])
        self.assertFalse(self.check(**chart))
        row["high"] = -0.2
        self.assertTrue(self.check(**chart))
        row["high"] = 0
        self.assertTrue(self.check(**chart, comparison="Prior"))
        row["other"] = 0
        self.assertFalse(self.check(**chart, comparison="Prior"))
        self.assertTrue(self.check(**chart))

    def test_report_images_require_alt_and_real_files(self):
        self.assertTrue(self.check(kind="figure", image="/images/pitch-location.svg", alt=""))
        self.assertTrue(self.check(kind="figure", image="/missing.png", alt="Description"))
        self.assertFalse(self.check(kind="figure", image="/images/pitch-location.svg", alt="Description"))

    def test_report_links_stay_unique(self):
        v.validate_report(self.path, {"chapters": [{"anchor":"example"}, {"anchor":"example"}]})
        self.assertTrue(v.ERRORS)

    def test_missing_report_fields_are_optional(self):
        v.validate_report(self.path, {})
        self.assertFalse(v.ERRORS)

    def test_nested_text_participates_in_media_validation(self):
        image = "![Altitude](/missing.png)"
        self.assertIn(image, v.validate_report(self.path, {"chapters": [{"blocks": [
            {"kind": "steps", "items": [{"title": "Step", "text": image}]}]}]}))
