"""Publication boundaries and safe resource metadata, not copy snapshots."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location('validator', Path(__file__).parents[1] / 'scripts/validate_content.py')
v = importlib.util.module_from_spec(spec)
spec.loader.exec_module(v)

class PublicationSafety(unittest.TestCase):
    def setUp(self):
        v.ERRORS.clear()
        self.path = v.ROOT / 'content/projects/example/index.md'
        self.data = {'draft': False, 'params': {'project_id': 'example', 'status': 'Completed', 'primary_category': 'Business Analytics', 'executive_summary': 'Documented work.', 'evidence_note': 'Scope and evidence.'}}

    def test_completed_overview_can_publish(self):
        v.validate_project(self.path, self.data)
        self.assertEqual(v.ERRORS, [])

    def test_planned_work_cannot_publish(self):
        self.data['params']['status'] = 'Planned'
        v.validate_project(self.path, self.data)
        self.assertTrue(any('remain a draft' in e for e in v.ERRORS))

    def test_draft_has_no_invented_summary_requirement(self):
        self.data['draft'] = True
        self.data['params']['status'] = 'Planned'
        del self.data['params']['executive_summary']
        del self.data['params']['evidence_note']
        v.validate_project(self.path, self.data)
        self.assertEqual(v.ERRORS, [])

    def test_published_work_requires_evidence_context(self):
        del self.data['params']['evidence_note']
        v.validate_project(self.path, self.data)
        self.assertTrue(any('evidence_note' in e for e in v.ERRORS))

    def test_links_reject_script_and_credentials(self):
        for url in ['javascript:alert(1)', 'https://user:secret@example.com', 'http://example.com', '//example.com']:
            with self.subTest(url=url):
                v.ERRORS.clear()
                v.validate_project_metadata(self.path, {'links': [{'title': 'Demo', 'url': url}]})
                self.assertTrue(v.ERRORS)

    def test_optional_content_can_be_omitted(self):
        v.validate_project_metadata(self.path, {})
        self.assertEqual(v.ERRORS, [])

    def test_filter_metadata_rejects_scalar(self):
        v.validate_project_metadata(self.path, {'methods': 'Statistical Analysis'})
        self.assertTrue(v.ERRORS)

    def test_deliverable_requires_known_type(self):
        v.validate_project_metadata(self.path, {'deliverables': [{'type': 'Slides', 'url': 'https://example.com'}]})
        self.assertTrue(any('deliverable' in e for e in v.ERRORS))

    def test_deliverable_with_https_url_passes(self):
        v.validate_project_metadata(self.path, {'deliverables': [{'type': 'Source code', 'url': 'https://github.com/example/repo'}]})
        self.assertEqual(v.ERRORS, [])

    def test_sports_domain_is_restricted(self):
        v.validate_project_metadata(self.path, {'sports_domain': 'Scouting'})
        self.assertTrue(any('sports_domain' in e for e in v.ERRORS))

    def test_resume_variant_needs_real_file(self):
        v.validate_profile(v.ROOT / 'data/profile.yaml', {'resume_variants': [{'label': 'Consulting', 'file': '/resume/missing.pdf'}]})
        self.assertTrue(any('resume variant' in e for e in v.ERRORS))

if __name__ == '__main__':
    unittest.main()
