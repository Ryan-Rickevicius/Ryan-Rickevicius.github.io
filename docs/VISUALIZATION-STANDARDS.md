# Visualization standards

Every chart published on the site should meet these standards.

## Content

- **Title states the takeaway.** "Whiff rate rises with location change," not "PDD vs whiff rate."
- **Label axes with units.** Inches, percent, dollars, per game.
- **Source, sample size, and date.** Use the figure shortcode's `source`, `sample`, and `date` fields.
- **Benchmark or comparison.** League average, prior period, target, or baseline model.
- **Written takeaway** next to the chart, using the shortcode's `takeaway` field.

## Integrity

- Bar charts start at zero. Do not truncate axes to exaggerate a difference.
- No 3D charts, and no pie charts with more than three slices.
- Show uncertainty (intervals or ranges) for estimates.
- Label hypothetical or simulated data as such in the title or caption.

## Accessibility and layout

- Use color-blind-safe palettes. Never rely on color alone; add labels or patterns.
- Text in charts is at least 12px at mobile width.
- Every image needs alt text that states what the chart shows (the build fails without it).
- Export charts at 2x resolution and check them at 375px and desktop widths.

## Figure shortcode

```
{{</* figure src="pdd-whiff.png" alt="Line chart: whiff probability rises as plate distance differential increases from 0 to 6 inches."
   title="Whiff probability rises with plate distance differential"
   takeaway="Each extra inch was associated with a 25.3% higher whiff probability."
   source="MLB Statcast" sample="2025 regular season pitches" date="October 2025" */>}}
```

## Dashboards

Lead with a KPI hierarchy (one primary metric, supporting metrics, guardrails). Add context such as targets, prior periods, and benchmarks. Keep filters to the few that change a decision, and write the takeaway beside each view. Avoid data dumps.
