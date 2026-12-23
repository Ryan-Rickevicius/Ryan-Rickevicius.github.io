---
title: Quantifying the Tunnel
description: "Undergraduate research into how plate-position change between pitches relates to whiff probability, using 2025 MLB Statcast data."
summary: "Exploring how changes in pitch location relate to swings and misses."
date: "2026-10-27T00:00:00"
publishDate: "2026-10-27T00:00:00"
draft: false
aliases:
  - /blog/quantifying-the-tunnel/
weight: 1
tags:
  - Baseball
  - Research
params:
  project_id: pitch-tunneling
  status: Completed
  primary_category: Sports Analytics
  categories: [Business Analytics]
  career_fields: [Sports Analytics, Business Analytics]
  industries: [Sports]
  sport: Baseball
  project_type: Research
  methods: ["Statistical Modeling", "Statistical Analysis"]
  business_skills: ["Research Communication", "Problem Definition"]
  executive_summary: In the 2025 MLB sample, hitters were more likely to swing and miss when consecutive pitches finished farther apart.
  practical_takeaway: Use the gap between pitches to choose clips. Find sliders that finished in the same spot, then compare the fastballs that set them up.
  evidence_note: The gap measures where the pitches crossed the plate. It can’t tell us where the catcher set the target or whether moving it would help.
  category: Research
  tools:
    - MLB Statcast
    - Mixed-effects modeling
  featured: true
  role: Undergraduate Researcher
  organization: Quinnipiac University
  advisor: Dr. Deokkyung Ock
  period: April 2026
  question: Should a pitcher aim farther from the previous pitch to get more swings and misses?
  approach: Generalized linear mixed model
  context: 2025 MLB Statcast
  thumbnail: /images/pitch-location.svg
  cover: ""
  downloads: []
  embeds: []
brief:
  companion: /simulations/pitch-tunneling
  decision_first: true
  headline: Keep the pitch call.
  next_action: Review the sequence.
  visual_title: Illustration
  viewpoint: Catcher’s view
  initial: 2
  visuals:
  - title: Close
    image: /uploads/images/plate-close.svg
    alt: The slider finishes 4 inches right and 3 inches above the fastball, a 5-inch gap.
    caption: Same slider · 5 in apart
  - title: Wide
    image: /uploads/images/plate-wide.svg
    alt: The slider stays put. The fastball now finishes 5 inches left and 12 inches below it, a 13-inch gap.
    caption: Same slider · 13 in apart
chapters:
- title: How much is another inch worth?
  label: Study finding
  anchor: result
  jump: Read the evidence
  intro: |
    The study summary reports a **25.3% increase in whiff probability per additional inch** of plate separation (p < 0.001). That result doesn’t tell a coach how many extra misses to expect in 100 swings.
  blocks:
  - kind: text
    text: |
      I developed **Plate Distance Differential (PDD)** and fit a generalized linear mixed model to 2025 MLB Statcast data. PDD measures the straight-line distance between two consecutive pitches as they cross the plate.
  - kind: formula
    title: Plate distance differential
    anchor: data-and-method
    expression: PDD = √(Δx² + Δz²)
    image: /uploads/images/pdd-example.svg
    alt: A right triangle with a 5-inch horizontal side, a 12-inch vertical side and a 13-inch diagonal.
    text: |
      A fastball 5 inches left and 12 inches below the slider gives a **13-inch gap**. Move the fastball to 4 inches left and 3 inches below. The gap falls to **5 inches** without moving the slider.
  - kind: note
    title: Why I wouldn’t set a distance target
    text: |
      The summary doesn’t specify how the model produced the percentage. Without a baseline and the fitted model, I can’t verify the size of the change. **It would be a mistake to add 25.3 percentage points** to a pitcher’s whiff rate.
- title: Did the slider go where the catcher wanted it?
  label: Target vs. execution
  anchor: question
  intro: |
    Both examples show the same fastball and slider, 13 inches apart. Change only the catcher’s target and the coaching question changes with it.
  blocks:
  - kind: scenarios
    title: Slider execution
    items:
    - title: On target
      action: Review the setup pitch.
      image: /uploads/images/target-hit.svg
      alt: The slider lands inside the green target. The preceding fastball was 13 inches away.
      text: |
        The pitcher hit the intended spot. Look for other sliders that hit this target after a different fastball location. Does the hitter’s response change?
    - title: Missed high
      action: Check command first.
      image: /uploads/images/missed-high.svg
      alt: The same slider crosses above the green target. The distance from the preceding fastball is still 13 inches.
      text: |
        The catcher wanted the slider lower. Even if this pitch drew a miss, the staff would be copying a location the pitcher never intended to throw.
    caption: Illustrations only. The green ring marks the intended target. Neither example represents an observed at-bat.
  - kind: text
    title: What the distance leaves out
    text: |
      Moving up five inches and moving down five inches produce the same PDD. Neither tells us when the pitches began to separate. To evaluate tunneling, I’d need the flight paths and a point in time at which to compare them from the hitter’s perspective.
- title: Which clips should make the cut?
  label: Film review
  anchor: implication
  jump: Open the film plan
  intro: |
    I’d start with **one pitcher’s 1–2 sliders immediately after a fastball**, facing hitters who bat from the same side. Did the fastball set up the slider, or was the slider itself enough?
  blocks:
  - kind: steps
    items:
    - title: Analyst · Build the comparison
      text: |
        Pull every eligible sequence before looking at the outcome. Match the sliders on location, speed and movement. Vary the preceding fastball location. If comparable clips are scarce, widen the date range first.
    - title: Catcher and pitcher · Confirm the plan
      text: |
        Pause before the slider. Ask where they wanted it. Tag the pitch as executed, missed or unclear. Keep unclear intent separate from confirmed execution.
    - title: Pitching coach · Review the outcomes
      text: |
        For each setup, show misses per 100 swings and misses per 100 pitches, with both sample sizes. A slider that draws fewer swings can win on the first measure and lose on the second. Check balls and hard contact too.
  - kind: detail
    title: What to record on each clip
    text: |
      Log one row per eligible slider. Tag intent and execution before revealing the result. Use the clip ID to revisit disagreements.
    terms:
    - term: Setup
      definition: Clip ID, pitcher, date, batter side, count and both pitch locations.
    - term: Execution
      definition: Intended target, source of confirmation, execution tag, slider velocity and movement. Mark uncertain targets as unknown.
    - term: Outcome
      definition: Swing or take, miss or contact, called ball or strike on takes, and exit velocity when available. Keep a missing value distinct from zero.
    after: |
      **Bring back a matched pair of clips and a count table for each setup.** Use the clips to explain the pattern and the full sample to judge how often it occurs.
  - kind: note
    badge: Proposed staff recommendation
    title: Keep the slider target in the game plan.
    text: |
      If the pattern disappears on well-executed pitches, stop there. If it repeats across outings, take the specific fastball–slider pairing to a bullpen session and check whether the pitcher can repeat it.
- title: What would change the call?
  label: Validation plan
  anchor: checks
  intro: |
    The original model describes pitches that have already crossed the plate. To change a game plan, I’d need to show that a catcher can make a better choice **before the pitch**.
  blocks:
  - kind: table
    title: Proposed tests before a game trial
    prose: true
    cells: |-
      Test | Comparison | Decision rule
      Explain the miss | Fit a baseline using pitcher, hitter side, count, pitch types and slider location. Add PDD to a second model. | Retain PDD only if it improves predictions on later games without hurting calibration.
      Choose a target | Compare intended targets given the previous pitch and the pitcher’s typical location error. Exclude the actual slider location. | Drop the idea if the advantage vanishes once command varies.
      Assess the cost | Compare the proposed sequence with the current plan across all pitches, including takes and balls in play. | Advance only if expected runs allowed fall and the pitcher can execute the plan.
    caption: These are proposed checks. The study summary reports no out-of-sample performance or run impact.
  - kind: detail
    title: How I’d evaluate the models
    text: |
      Train on earlier games and reserve later games for evaluation. Use identical eligible swings in both retrospective models. Compare log loss and check calibration. Then add both pitches’ coordinates to the baseline. If PDD helps only against the first baseline, the previous location may explain the gain. Resample by pitcher to quantify uncertainty.
    after: |
      For a pre-pitch test, count every eligible call. Compare expected runs allowed per 100 pitches with the current plan. Set a minimum worthwhile reduction with the staff before testing. If uncertainty still includes a meaningful cost, keep the existing plan.

      A historical comparison can help select a trial. It can’t show what would have happened under a different call in the same at-bat. I’d confirm the benefit in a limited prospective trial before expanding use.
- title: Study record and methods
  label: Technical appendix
  anchor: my-role
  intro: |
    I developed PDD and fit the model at Quinnipiac University with guidance from Dr. Deokkyung Ock. I presented the poster at the Tri-State Sport Management 2026 Annual Summit in Hackensack, New Jersey, in April 2026.
  blocks:
  - kind: detail
    title: Data source and measurement
    expanded: true
    text: |
      The [Baseball Savant field guide](https://baseballsavant.mlb.com/csv-docs) defines the two Statcast coordinates. For 2025, both refer to the front of home plate. Express both differences in inches before combining them.
    terms:
    - term: Δx
      definition: Change in horizontal location (plate_x) from the catcher’s view.
    - term: Δz
      definition: Change in vertical location (plate_z).
  - kind: detail
    title: How to interpret the reported estimate
    text: |
      An odds ratio and a relative change in probability imply different effects. With a logit link, exponentiating a coefficient gives an odds ratio. Converting it to a probability difference requires a starting probability and a specified comparison. The original model output is needed to establish which interpretation applies here.
  - kind: detail
    title: What a replication would require
    text: |
      Document the pitch-pair rules, swing and whiff definitions, exclusions, and counts of pitchers, pairs and swings. Recover the model formula, fixed and random effects, coefficient table and intervals. Recalculate the change on the probability scale for comparable pitches.
    after: |
      The separate [interactive simulation](/simulations/pitch-tunneling/) uses fictional data. Its charts and CSV cannot reproduce the original result.
---
