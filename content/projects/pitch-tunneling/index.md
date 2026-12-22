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
  executive_summary: "Batters were more likely to swing and miss when consecutive pitches crossed the plate farther apart in the 2025 MLB sample."
  practical_takeaway: "A pitching coach could compare clips of the same pitch drawing a miss and drawing contact, then check where the preceding pitch finished."
  evidence_note: "The percentage is quoted from the original summary. The baseline probability and fitted model output are unavailable, so its magnitude cannot be independently verified. The association does not establish causation."
  category: Research
  tools:
    - MLB Statcast
    - Mixed-effects modeling
  featured: true
  role: Undergraduate Researcher
  organization: Quinnipiac University
  advisor: Dr. Deokkyung Ock
  period: April 2026
  question: How does the distance between consecutive pitches at the plate relate to swings and misses?
  approach: Generalized linear mixed model
  context: 2025 MLB Statcast
  thumbnail: /images/pitch-location.svg
  cover: ""
  downloads: []
  embeds: []
brief:
  companion: /simulations/pitch-tunneling
  introduction: Undergraduate research at Quinnipiac University. The diagrams illustrate pitch locations. The
    Simulation tab uses fictional data.
  headline: Use separation to select film. Keep pitch calls unchanged.
  visual_title: At the plate
  viewpoint: Catcher’s view
  initial: 2
  visuals:
  - title: Close
    image: /uploads/images/plate-close.svg
    alt: Illustration from the catcher’s view. The slider crosses the plate 4 inches right and 3 inches above
      the fastball, a 5-inch gap.
    caption: 4 in across · 3 in up
  - title: Wide
    image: /uploads/images/plate-wide.svg
    alt: Illustration from the catcher’s view. The slider crosses the plate 5 inches right and 12 inches above
      the fastball, a 13-inch gap.
    caption: 5 in across · 12 in up
  metrics:
  - title: Statcast season
    value: '2025'
    context: Major League Baseball
  - title: Reported increase
    value: 25.3%
    context: Per additional inch of separation
  - title: Reported p-value
    value: < 0.001
    context: Association with whiff probability
chapters:
- title: What the hitter sees and where the pitches finish
  label: Study design
  anchor: question
  intro: Two fastballs can finish in the same spot. One might follow a changeup at the bottom of the zone,
    the other a fastball near the same location. I wanted to capture the difference between those sequences.
  blocks:
  - kind: text
    title: Define the measurement
    text: I developed **Plate Distance Differential (PDD)** to measure the distance in inches between the points
      where two consecutive pitches crossed the plate. The two illustrations above keep the slider in the same
      spot and change the location of the fastball that precedes it.
  - kind: formula
    title: Worked example
    expression: PDD = √(Δx² + Δz²)
    image: /uploads/images/pdd-example.svg
    alt: A right triangle with a five-inch horizontal side, a twelve-inch vertical side and a thirteen-inch
      diagonal.
    text: A change of 5 inches across and 12 inches up gives √(25 + 144) = **13 inches**. Reversing the direction
      produces the same distance.
    anchor: data-and-method
  - kind: text
    text: In the close illustration, the pitches finish 4 inches apart horizontally and 3 inches vertically.
      The resulting 5-inch gap is 8 inches smaller than in the wide example. These distances are hypothetical.
  - kind: note
    title: A limit of the metric
    text: PDD uses only the two crossing points. Pitches can arrive at the same location along different paths.
      The distance cannot establish when the pitches diverged or when the hitter could tell them apart. It
      also discards direction. A five-inch change up and a five-inch change down produce the same distance.
- title: What the estimate tells us
  label: Results
  anchor: result
  jump: Explore the results
  intro: |
    The original summary reports a 25.3% increase in whiff probability per additional inch of PDD (p < 0.001).
  blocks:
  - kind: text
    title: What the model examined
    text: |
      I used public 2025 MLB Statcast data and a generalized linear mixed model to examine the relationship between PDD and whiff probability.
  - kind: note
    title: Why the size of the change remains uncertain
    caution: true
    text: |
      The public summary omits the model output and baseline probability. Those details are needed to verify how the reported percentage was calculated and translate it into an absolute change in whiff probability. The figure should not be read as a 25.3 percentage point gain.
- title: Would separation change a prediction?
  label: Validation
  anchor: checks
  intro: The association raises a practical question. Would knowing the previous pitch location help predict
    a miss once the pitcher and the current pitch are already known?
  blocks:
  - kind: text
    title: A proposed comparison
    text: I would fit a baseline using pitcher, pitch types, count and the second pitch’s location. I would
      add PDD to a second model, keep the sample fixed, then compare both models on later games.
  - kind: table
    title: Checks before using the estimate
    prose: true
    cells: |-
      Check | Question | Decision
      Comparable pitches | Does the pattern persist within a pitcher and count? | Examine the pitch mix if the gap shrinks.
      Prediction | Does PDD reduce error on later swings? | Keep the simpler model if the improvement disappears.
      Calibration | Do groups with similar predictions miss at similar rates? | Review overconfident predictions before using them.
  - kind: note
    title: What has been tested?
    text: These are proposed checks. The original summary does not report a held-out evaluation. The separate
      simulation demonstrates this comparison on fictional pitches.
- title: Before changing a game plan
  label: Pitching staff guide
  anchor: implication
  jump: Pitching staff guide
  intro: |
    Does greater separation still correspond to more whiffs when the pitcher, count and pitch pairing stay the same? The study summary leaves that question open. Here is how I would check it.
  blocks:
  - kind: note
    badge: Recommendation · Proposed film review
    title: Review the sequence before changing the target.
    text: Have the pitcher and catcher describe the intended location before showing the outcome. A large gap
      can reflect either a deliberate change of location or a missed target.
  - kind: steps
    items:
    - title: Match the sequences.
      text: |
        Start with one pitcher in one count. Keep the pitch types in the same order and find clips where the second pitch finished in a similar spot.
    - title: Compare misses with contact.
      text: |
        Review both outcomes across a range of first-pitch locations. Record how many swings support each comparison so a few memorable clips do not drive the decision.
    - title: Decide whether to test a change.
      text: |
        If the relationship disappears within comparable sequences, keep the current plan. If it persists, investigate whether the pitcher can repeat the intended locations before testing a different sequence.
    title: A proposed film session
- title: Method, evidence and authorship
  label: Technical appendix
  jump: Technical appendix
  anchor: my-role
  intro: I developed the metric and fit the model at Quinnipiac University with guidance from Dr. Deokkyung
    Ock. I presented a poster at the Tri-State Sport Management 2026 Annual Summit in Hackensack, New Jersey,
    in April 2026.
  blocks:
  - kind: detail
    title: Data and measurement
    text: The study used public 2025 MLB Statcast data. For each pitch pair, PDD measures the straight-line
      distance between the two plate locations. It treats horizontal and vertical differences in the same units.
    expanded: true
    equation: PDD = √(Δx² + Δz²)
    terms:
    - term: Δx
      definition: Horizontal change at the plate, in inches.
    - term: Δz
      definition: Vertical change at the plate, in inches.
  - kind: detail
    title: Model and interpretation
    text: I fit a generalized linear mixed model. The original summary does not specify the link function,
      covariates, random effects, or the baseline used to calculate the reported change. An odds change and
      a probability change have different interpretations.
  - kind: detail
    title: What would make this reproducible?
    text: A replication would need the pitch selection rules, definition of an eligible swing, sample counts,
      model specification and fitted output. The download on the Simulation tab contains fictional rows and
      cannot reproduce the original estimate.
---
