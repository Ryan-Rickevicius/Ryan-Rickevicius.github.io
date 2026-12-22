# Ryan Rickevicius — Analytics, Strategy & Innovation

A Hugo portfolio connecting verified sports research and decision-support experience with a broader direction in business analytics, strategy, and technology. Current work and development interests are labeled separately.

- Website: https://ryanrickevicius.com/
- Editor: https://app.pagescms.org/
- Repository: https://github.com/Ryan-Rickevicius/Ryan-Rickevicius.github.io

## Start here

Sign into Pages CMS with GitHub and open this repository. **Projects**, **Research & Insights**, **Homepage**, **Capabilities**, **About page industry interests**, **About**, **Experience introduction**, **Resume introduction**, **Contact**, and **Profile, experience and resume** edit the underlying source files. The existing GitHub App connection requires the owner's authorization only if it has not already been connected.

- [Write a project report in Pages CMS](docs/PROJECT-REPORTS.md) covers the report editor, charts, drafts and publication.
- [Project system and maintenance](docs/PROJECT-SYSTEM.md): metadata, filtering, case studies, profile, resume, and testing.
- [Media and publication guide](docs/CONTENT-GUIDE.md): uploads, supported embeds, scheduling, and previews.
- [Implementation report](docs/IMPLEMENTATION-REPORT.md): scope, factual basis, validation, limitations, and rollback.
- [Executive summary](docs/templates/EXECUTIVE-SUMMARY.md) and [technical documentation](docs/templates/TECHNICAL-DOCUMENTATION.md) authoring aids.

## Develop and validate

Use **Hugo 0.169.0**, Python 3.11+, and Ruby (standard YAML parser). The deployed site has no Node package dependency.

```sh
hugo server
python3 scripts/validate_content.py .
python3 -m unittest discover -s tests -p 'test_*.py'
hugo --gc --minify
python3 scripts/check_site.py public
```

For unfinished work use `hugo server --buildDrafts --buildFuture`. Create a new project with `hugo new content --kind project projects/my-project/index.md`; specialized kinds are `consulting`, `sports`, `product`, and `finance`. All begin as drafts. A project marked Planned cannot be published.

The **Check portfolio** workflow installs isolated browser-testing dependencies and verifies production output, project discovery, mobile navigation, responsive layouts, and automated accessibility checks. See its pinned tool versions in `.github/workflows/check.yml`. Production assets do not include these dependencies.

## Publication

**Publish portfolio** validates, builds, and deploys `main` through GitHub Pages. Use **Settings → Pages → Source: GitHub Actions**. The existing every-15-minute schedule supports future-dated publications; schedules can be delayed or paused by GitHub. Drafts and future entries are excluded from production.

For a downloadable draft preview: **Actions → Preview drafts → Run workflow**, then download the artifact. That preview includes unpublished work and is not the public website. A public GitHub repository exposes draft source even when Hugo excludes it. Keep private planning and team data outside the repository.

## Content and design

| Location | Purpose |
| --- | --- |
| `content/projects/` | Project bundles and optional public deliverables |
| `content/blog/` | Research & Insights; established URLs and RSS preserved |
| `data/profile.yaml` | Contact, education, experience grouped by sport, skills, and current resume |
| `data/capabilities.yaml` | Capability framework; *Demonstrated* entries must link to evidence; *Growth area* marks skills not yet shown (enforced by the validator) |
| `data/industries.yaml` | About page industry interests |
| `data/disciplines.yaml` | Project filter disciplines |
| `assets/uploads/` | Media published when referenced by eligible pages |
| `static/resume/` | Public resume PDF; existing stable URL preserved |
| `layouts/` | Shared pages, case-study components, metadata, and collections |
| `assets/css/`, `assets/js/` | Design tokens, responsive styling, navigation, filtering |
| `.pages.yml` | Pages CMS content editing |
| `archetypes/`, `docs/templates/` | Reusable authoring templates, excluded from website output |
| `scripts/`, `tests/` | Validation and production/browser acceptance checks |

For a team role, set the sport and responsibility type. The homepage uses the one-line description, and Experience uses the highlights. Only include public responsibilities. The About page links demonstrated skills to their supporting roles or studies.

For a study, keep the finding in the executive summary, describe a possible use in the practical takeaway and explain uncertainty in the evidence note. Use the optional thumbnail for a project card illustration. The cover remains separate. A single featured study links directly from the homepage. With several featured projects the button opens the collection. Search works for one entry. Additional filters appear with a second entry or when following an existing filtered link.

No visitor tracker, paid service, new hosting platform, fabricated project, or invented performance result was introduced. Original research figures, code, and shareable reports can be attached when available and cleared for publication.
