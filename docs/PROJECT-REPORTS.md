# Write a project report in Pages CMS

Open [Pages CMS](https://app.pagescms.org/), choose **Ryan-Rickevicius.github.io** on **main**, then **Projects**. Open **Quantifying the Tunnel** to see an example. Depending on the folder view, open the **pitch-tunneling** folder and select **index.md**. Saving that published entry changes the live report after the site builds.

For a new report choose **New** at the top of Projects. Keep **Keep as draft** on while writing. Drafts are excluded from the website, but the GitHub repository is public. Use material you have permission to share.

## Start with the decision

1. Write the title and a one-sentence project summary. In **Project details**, enter a unique, permanent **Stable project ID** such as `lineup-spacing`, the **Project status**, and the **Primary discipline**. These three fields are needed even for drafts.
2. Write the **Main question** in the words a coach or decision maker would use. The project card and report both use it. Enter a short **Executive summary** with the supported result and an **Evidence, availability, and limitations** note that states where the finding stops. Both are needed to publish. Add a **Practical takeaway** if the evidence suggests an action.
3. In **Report cover and executive brief**, enter a **Decision headline**. Without one, the executive summary becomes the headline. Add up to three **Key numbers** with units, sample sizes or reference points. Leave unsupported numbers out.
4. Add **Cover comparison** entries to show alternative views. Each needs a button label, image and screen reader description. The first image opens by default. Keep dimensions consistent and identify illustrative examples in the caption. With no comparison, the report uses the ordinary cover if one exists.
5. Add a **Report sections** item. Enter a heading, an optional short contents label and opening text. Use the toolbar for links, emphasis and lists. Drag sections into reading order. The site adds numbering and a contents list. A heading without text or blocks stays hidden.

A short project can use **Additional article text** alone. In a full report, this text follows the last section. The existing **Extra plain sections** field is for simple text after the article.

## Build the report

Within a section choose **Additional content**. Mix and reorder these blocks as needed. Use the section heading field for the main heading and avoid repeating it inside the text.

| Choose | Enter | What appears |
| --- | --- | --- |
| Rich text | Optional subheading and formatted paragraphs | Text between figures or results |
| Key point or caution | Heading, explanation and optional caution switch | A blue takeaway or amber limitation |
| Formula or definition | Name, plain text expression and explanation of units | A highlighted definition |
| Image or chart | Title, image, description and caption | A labeled figure with source context |
| Spreadsheet table | Title and a rectangular copy from Excel or Sheets | A scrollable table with column and row headings |
| Comparison chart | Numeric estimates, optional comparisons and bounds | A chart with exact values and optional view buttons |
| Numbered plan | One action and explanation per step | An ordered implementation or review plan |
| Expandable technical note | A question and its answer | A detail readers can open and that expands for printing |

**Spreadsheet tables.** Copy the header row and values together. Use a label for the first column and keep line breaks out of individual cells. For manual entry, separate cells with a vertical bar, as in the following format example. Every row must have the same number of cells.

```text
Stage | Owner | Check
Review | Analyst | Confirm the sample
Decision | Coach | Select clips
```

**Comparison charts.** Enter one unit for the chart. A value of 8.5 with unit % means 8.5%. Add a view such as “Overall”, then a row for each group. Add another view to compare filters. Each view needs its own values. The site plots the supplied estimates on a shared scale. It does not fit a model or calculate uncertainty.

- For a second series, give it a comparison label and supply a comparison value in every row.
- For intervals, enter the interval label and give every row a lower and upper bound around the estimate. Zero is a valid value. Leave both the label and the corresponding numbers blank to omit a series or interval.
- Use the view interpretation to explain what changed, and the caption to define the denominator, source and units.

## Help different readers find the right evidence

A useful sequence is **Question → Study design → Results → Validation → Staff guide → Technical appendix**. Keep sections that fit the work. A reader should be able to identify the comparison, sample, exclusions, limitations and next decision. Distinguish proposed checks from completed tests.

Use **Shortcut below the brief** on two or three sections to give direct routes to a result, staff action or method. The optional **Permanent link ending** keeps a shared link stable when you reorder a section. Leave existing endings such as `result` unchanged. In **Project details** add sources, real deliverables, published dashboard links, role and work period where relevant.

## Preview and publish

The editor shows the content fields. Hugo applies the portfolio typography, layout, navigation and charts at build time. For a visual check before publication, save a new draft and run [Preview drafts](https://github.com/Ryan-Rickevicius/Ryan-Rickevicius.github.io/actions/workflows/preview.yml) on the branch you saved to. Download **draft-website-preview**, unzip the entire folder and open **index.html**. For changes to an already live project, use a separate branch for a draft preview. Switching the live entry to draft on main will remove it from the site.

Check the cover controls, result, links and **Print / PDF**. When ready, choose an accurate status, switch off **Keep as draft** and save on **main**. Planned projects must remain drafts. A future publication time waits for an eligible build. Check [Publish portfolio](https://github.com/Ryan-Rickevicius/Ryan-Rickevicius.github.io/actions/workflows/website.yml) if the site has not updated. A failed validation identifies the affected file and section. Correct it in Pages CMS and save again.
