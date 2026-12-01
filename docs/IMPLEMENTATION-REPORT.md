# Portfolio implementation report — December 1, 2026

## Outcome and starting point

The portfolio now presents business analytics and strategy as the broad direction, sports as the demonstrated industry specialization, and technology, AI, product, and commercial analysis as development interests where no public projects exist. It retains Hugo, GitHub Pages, the existing domain configuration, Pages CMS, the resume PDF, every established project/research URL, and all three original project bodies.

The original site had three baseball project overviews, one public research article, one draft authoring example, an About page containing experience, and a direct resume link. It already had shared styles, safe media resolution, an embed allowlist, draft scheduling, and production deployment. Missing pieces included project discovery, explicit work status, reusable audience-specific templates, separate experience/resume pages, and consistent broader positioning.

## Implemented

- Editorial homepage with current experience, selected completed work, clearly labeled interests, analytical approach, recent writing, and direct project/resume/contact paths.
- Navigation for Projects, Research & Insights, Experience, About, Resume, and Contact. Keyboard-operable mobile menu, visible focus, reduced motion, and no-JavaScript navigation fallback.
- Shared project/research search and filters for category, career relevance, industry, methodology, type, and project status. Sorting, URL-restored views, copyable filtered links, honest empty states, and no-JavaScript content fallback.
- Central project metadata, explicit Completed/Ongoing/Prototype/Planned states, completed-only homepage curation, dynamic evidence links, and related completed projects. Optional fields remain optional.
- Executive summaries, source/resource links, evidence notes, project facts, reading time, optional Markdown sections, multi-file downloads, and existing chart embeds.
- Draft archetypes for general analytics, consulting, sports, product, and finance case studies; executive-summary and technical-documentation templates.
- Concise experience descriptions based on the existing resume, with links to corresponding public project overviews. Dedicated resume page, download, browser preview, and fallback. Existing resume versioning retained.
- Descriptive titles, canonical URLs, Open Graph/Twitter metadata, factual Person/Article/CreativeWork data, and existing sitemap/robots/RSS behavior.
- CMS fields for the new metadata and page introductions. Content guards and automated production/browser checks.

## Evidence and claim decisions

Source baseline: commit `5876ed308520a5fcb20b889ad1b029ab3c8db326`, including `data/profile.yaml`, the three project pages, the research note, and `static/resume/ryan-rickevicius-resume.pdf`. The requested December 1 redirection informed aspirational wording, not accomplishments.

| Item | Treatment |
| --- | --- |
| Quantifying the Tunnel | Completed research overview. Existing model, advisor, dataset year, and presentation retained. Full results/poster unavailable publicly. |
| First Pitch Decision Analysis | Completed role-based case overview. Three collection systems and reporting contribution retained. No software-product, adoption, or commercial claim added. |
| Pitcher Scouting with TrackMan | Ongoing responsibility, clearly labeled. No team dataset/report published. |
| NetBurners / Quinnipiac / Starfires | Existing titles and dates retained; descriptions shortened against the resume. |
| Business Analytics relevance | Transferable collection, analysis, validation, and decision support, not evidence of a consulting client engagement. |
| AI, product, consulting, finance | Interests and reusable templates; no fictional case studies or proficiency ratings. |
| Quantified research result | The resume contains a numeric effect statement, but the original model output is unavailable. It was not promoted into the site or reinterpreted as a causal result. |
| Tableau | Removed from displayed tools because it was not listed in the supplied resume; no claim that the user cannot use it. |
| Project thumbnails | No invented charts or generic stock visuals. Text-led cards remain until original artifacts can be added. |

The submitted resume is unchanged. Its claims have not been independently audited. No external employer verification was claimed.

## Verification

Validation passed in [Check portfolio run 46742028406](https://github.com/Ryan-Rickevicius/Ryan-Rickevicius.github.io/actions/runs/46742028406) on the corrected development snapshot.

| Check | Result |
| --- | --- |
| Production Hugo build, internal destinations, metadata, and draft exclusion | Passed |
| Content/CMS validation and seven publication/resource-safety tests | Passed |
| Search, combined filters, URL restore, sorting, empty state, and copy link | Passed |
| Research discovery and completed-only homepage features | Passed |
| 11 pages at six widths (320, 390, 768, 1024, 1440, 1920 px) | Passed; no horizontal overflow |
| Six axe scans across home, collection, and project pages at mobile/desktop widths | Passed; zero violations in the tested rule set |
| Keyboard mobile navigation, reduced motion, no-JavaScript fallback | Passed |
| Browser page errors and same-origin failed assets | None detected |

 Local validation passed for all content/CMS YAML, seven publication/resource-safety unit tests, JavaScript syntax, and whitespace checks. Hugo is not installed in the local workspace; production compilation and browser acceptance were performed in GitHub Actions on the development branch before publication.

The automated suite also checks production links and fragments, JSON-LD, expected pages and resume, draft/source exclusion, real-browser search/filters/sorting/share state, keyboard menu behavior, reduced motion, no-JavaScript fallback, representative widths from 320 to 1920 pixels, and axe WCAG rules. Results and screenshots are retained as workflow artifacts for seven days.

Automated accessibility checks do not establish complete WCAG compliance. Manual screen-reader testing and Lighthouse/Core Web Vitals measurements are not included. External profile availability, CMS login/save behavior, and third-party embed availability cannot be guaranteed by internal build checks.

## Important files

`content/` and `data/` contain the revised copy and evidence metadata. `layouts/_partials/collection.html` and `assets/js/collection.js` implement discovery; `project-context.html` and `related-projects.html` add case-study structure. The new Experience and Resume layouts use the shared profile. `assets/css/styles.css` adds responsive styles to the existing palette. `.pages.yml`, `archetypes/`, and `docs/PROJECT-SYSTEM.md` support maintenance. `.github/workflows/check.yml`, `scripts/check_site.py`, `scripts/browser_checks.cjs`, and `tests/test_content.py` provide acceptance checks. Existing production and draft-preview workflows remain intact.

## Remaining content and next priorities

1. Add the original Quantifying the Tunnel poster, reproducible code, metric definition, model output, and validation context before publishing effect-size claims. This is the strongest existing research evidence.
2. Add a permitted demonstration of the first-pitch collection workflow and describe actual design decisions. A product case study needs verified implementation/user evidence before it can claim adoption.
3. Develop a sports-business revenue or attendance analysis to connect the strongest current specialization with business, strategy, and commercial questions.
4. Add an independently reproducible business/operations or insurance analysis with public or explicitly synthetic data. Label modeled impact separately from real outcomes.
5. Keep confidential reports and private planning outside this public repository. Generic templates are available, but the proposed 12-project roadmap is not published as completed work.

Visual changes broaden the presentation; they do not by themselves establish consulting, AI, financial, or senior leadership expertise. Those paths still need substantive evidence.

No analytics provider was configured previously, and none was installed. Visitor measurement requires a separate choice of provider, account setup, cost/privacy assessment, and authorized configuration. No historical visitor count can be inferred.

## Maintenance and rollback

Use [PROJECT-SYSTEM.md](PROJECT-SYSTEM.md) for publishing and editing instructions. Add sources and validation evidence before asserting results. Keep planned work in drafts and out of public claims; use weight and featured status to curate completed projects. Update the resume through the existing CMS media entry.

The production change is one commit whose parent is the baseline above. Run `git revert <redesign-commit-sha>` on an up-to-date main branch and push normally to undo it without rewriting history. GitHub Pages then rebuilds the previous site content. Do not force-push. If later edits overlap, resolve the revert conflict while preserving those later changes. The development branch is only for validation and is not deployed by the production workflow.
