# Publishing projects and research

This Hugo site uses Markdown page bundles and `params` metadata. Pages CMS edits the same files. Existing `/projects/…/` and `/blog/…/` addresses remain stable.

## Add a project

1. In Pages CMS, choose **Projects → Add**. Keep **Draft** enabled.
2. Enter title, summary, description, a unique project ID, publication time, status, and primary discipline. Use `weight` for priority (smaller first).
3. Add only applicable career fields, industries, methods, tools, and business competencies. Filter options are derived from published entries; unsupported categories never generate empty landing pages.
4. Write the executive summary and evidence note. Use the case study body for data sources, methods, findings, validation, recommendations, implementation, and limitations. Optional structured sections also accept Markdown.
5. Add actual files in downloads, HTTPS links for repositories/demos, sources, and supported embeds. Leave unavailable items blank. Add alt text to every cover.
6. Preview and validate. Set status accurately, turn off Draft, and save when ready. A scheduled future publication still waits for an eligible build.

CLI alternative: `hugo new content --kind project projects/my-project/index.md` (business analytics, 10 core elements). Other kinds: `consulting`, `sports`, `product` (sections A–J), `ml` (AI and machine learning), and `finance`. They start as unpublished prototypes, with prompts rather than invented findings. For writing, `hugo new content --kind blog blog/my-note/index.md` creates a brief or note, and `--kind research` creates a formal research paper (abstract through limitations, with references). See [WRITING-STANDARDS.md](WRITING-STANDARDS.md), [VISUALIZATION-STANDARDS.md](VISUALIZATION-STANDARDS.md), and [ROADMAP.md](ROADMAP.md).

## Metadata contract

| Field | Purpose |
| --- | --- |
| `params.project_id` | Stable unique ID for projects |
| `slug` | Optional URL override; keep published paths stable |
| `publishDate`, `lastmod` | Publication and update times; not project completion dates |
| `params.status` | Completed, Ongoing, Prototype, or Planned; Planned must remain draft |
| `params.primary_category`, `categories` | One primary discipline and optional secondary disciplines |
| `params.career_fields`, `industries`, `methods`, `project_type` | Collection filters |
| `params.tools`, `business_skills` | Described capabilities and evidence navigation |
| `params.featured`, `weight` | Curation and ordering; homepage features completed work only |
| `params.executive_summary`, `question`, `approach` | Executive overview and project-card copy |
| `params.evidence_note`, `verified_outcome` | Availability/limits and optional supported outcome |
| `params.role`, `organization`, `period`, `context`, `sport` | Work context |
| `params.links`, `sources` | HTTPS resource destinations with descriptive titles |
| `params.case_sections` | Optional title/body pairs for any analytical or product sections |
| `params.cover`, `cover_alt`, `cover_caption` | Actual image or visualization, accessible description, caption |
| `params.downloads`, `embeds` | Existing multi-deliverable and approved embed system |
| `params.deliverables` | Typed deliverables (executive summary, deck, report, dashboard, app, code, model, roadmap, LinkedIn summary) with a file or HTTPS link |
| `params.sport`, `sports_domain`, `data_boundary` | Sport; Performance or Business; Public, Approved anonymized, or Synthetic data |
| `params.article_type`, `key_findings`, `implications` | Writing format and the findings box on articles |
| `params.hypothetical`, `forecast_horizon` | Finance disclaimer and horizon |
| `params.baseline`, `decision_metric` | AI/ML comparison and decision-aligned metric |
| `params.proposed_metrics`, `observed_results` | Product metrics, kept separate |

Disciplines: Strategy & Consulting; Business Analytics; Sports Analytics; AI & Machine Learning; Product & Technology; Finance & Commercial Analytics. They express the content model, not six claims of expertise.

## Sharing and discovery

`/projects/?category=Sports+Analytics` and `/projects/?career=Business+Analytics` are shareable views. Focus collections for recruiters (consulting, business analytics, basketball, baseball, product, AI, finance) are defined in `data/collections.yaml` and appear on the Projects page only once they contain published work. The `sport` filter powers the basketball and baseball views. Combine `q`, `category`, `career`, `industry`, `method`, `type`, `status`, and `sort` (`featured`, `recent`, `updated`, `az`). The copy button shares the current URL. An unsupported filter shows an honest empty state. Without JavaScript all entries remain readable.

Search includes titles, summaries, body text, tools, methods, business competencies, and categories. Related work comes from completed projects sharing a primary discipline or industry. Evidence links on About update from published project metadata. Research uses the same discovery component and retains its RSS URL.

## Maintain the profile

Edit `data/profile.yaml` or **Profile, experience and resume**. Skills are grouped by domain; give a skill a `link` only when a public page shows it in use. Role-specific resumes go in `resume_variants` and appear only when the PDF exists. The 8-step approach on About lives in `data/approach.yaml`. Experience `project_refs` link to public overviews. Do not add private reports. Update the resume PDF through its existing media library; the profile's `resume` value drives all PDF links and the preview. Existing direct PDF URLs remain valid unless you remove the underlying file. Future resume variants should be separate verified files, not automatically generated variants.

Homepage positioning lives in `content/_index.md`; professional interests are in `data/disciplines.yaml`. The About and Contact copy remain editable through CMS. New Experience and Resume introductions are also editable there.

## Design, SEO, and checks

Shared styles and tokens live in `assets/css/styles.css`. No client framework, remote font, analytics tracker, or new production dependency was added. Page descriptions, titles, canonical links, factual structured data, RSS, robots, and sitemap are generated by Hugo. The existing social card remains an accurate general brand asset; individual projects can supply actual covers.

Run `python3 scripts/validate_content.py .`, `python3 -m unittest discover -s tests -p 'test_*.py'`, then `hugo --gc --minify` and `python3 scripts/check_site.py public`. The `Check portfolio` Actions workflow also runs Chromium collection, navigation, responsive, and accessibility checks. It tests the production build with drafts and future content excluded.

## Privacy and analytics

No visitor analytics integration was present. None has been added. Provider-based measurement would require a separately chosen service and configuration. Do not infer historical traffic from repository activity. A privacy-conscious service would still need an explicit decision about data collection, account setup, and any cost.

This repository is public: `draft: true` prevents website publication, not source disclosure. Keep confidential data and private planning outside this repository, including its history. The authoring templates in `archetypes/` and `docs/templates/` are generic and excluded from Hugo's site output.
