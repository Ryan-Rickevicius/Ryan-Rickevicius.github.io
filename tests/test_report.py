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

    def test_scenarios_need_distinct_labels_actions_and_accessible_images(self):
        first = dict(title="One", image="/images/pitch-location.svg", alt="Example", action="Check", text="Why")
        second = dict(first, title="Two")
        def compare(*items):
            return self.check(kind="scenarios", title="Compare", items=list(items))
        self.assertFalse(compare(first, second))
        self.assertTrue(compare(first))
        self.assertTrue(compare(first, dict(second, title="one ")))
        for field in ("action", "text", "alt", "image"):
            self.assertTrue(compare(first, dict(second, **{field: ""})))

    def test_decision_cover_needs_a_headline(self):
        v.validate_report(self.path, {"brief": {"decision_first": True}})
        self.assertTrue(v.ERRORS)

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


class EditorContract(unittest.TestCase):
    """Keep the real entry editable and detect renamed or missing form fields."""
    def test_report_fields_and_values(self):
        import shutil
        if not shutil.which("ruby"):
            self.skipTest("Uses the same safe Ruby YAML loader as the production workflow")
        project = v.ROOT / "content/projects/pitch-tunneling/index.md"
        demo = v.ROOT / "content/simulations/pitch-tunneling.md"
        config, simulation, example = v.parse_yaml_batch([
            {"path": ".pages.yml", "yaml": (v.ROOT / ".pages.yml").read_text()},
            {"path": str(demo), "yaml": demo.read_text().split("---", 2)[1]},
            {"path": str(project), "yaml": project.read_text().split("---", 2)[1]},
        ])
        config = config["data"]
        projects = next(x for x in config["content"] if x["name"] == "projects")
        fields = {x["name"]: x for x in projects["fields"]}
        sections = {x["name"]: x for x in config["components"][fields["chapters"]["component"]]["fields"]}
        self.assertEqual(sections["blocks"]["blockKey"], "kind")
        self.assertEqual({block["name"] for block in sections["blocks"]["blocks"]},
                         {"text", "steps", "note", "formula", "figure", "detail", "chart", "table", "flow", "download", "scenarios"})

        def check(fields, values):
            names = {field["name"] for field in fields}
            self.assertEqual(len(names), len(fields))
            self.assertFalse(values.keys() - names, f"Missing inputs for {values.keys() - names}")
            for field in fields:
                if "component" in field:
                    field = {**config["components"][field["component"]], **field}
                name = field["name"]
                value = values.get(name)
                if field.get("required"):
                    self.assertNotIn(value, (None, ""), name)
                if value is None:
                    continue
                settings = field.get("options", {})
                many = field.get("list") or settings.get("multiple")
                if many:
                    self.assertIsInstance(value, list, name)
                for item in (value if many else [value]):
                    if field["type"] == "object":
                        check(field["fields"], item)
                    elif field["type"] == "block":
                        key = field["blockKey"]
                        block = next(b for b in field["blocks"] if b["name"] == item[key])
                        check(block["fields"], {k: v for k, v in item.items() if k != key})
                    elif field["type"] == "select":
                        self.assertIn(item, settings["values"])
                    elif field["type"] == "boolean":
                        self.assertIsInstance(item, bool)
                    elif field["type"] == "number":
                        self.assertIn(type(item), (float, int))
                    else:
                        self.assertIsInstance(item, str)
                        if item and "pattern" in field:
                            self.assertRegex(item, field["pattern"]["regex"])
        check(projects["fields"], example["data"])
        demo_fields = next(x for x in config["content"] if x["name"] == "tunnel_simulation")
        check(demo_fields["fields"], simulation["data"])
