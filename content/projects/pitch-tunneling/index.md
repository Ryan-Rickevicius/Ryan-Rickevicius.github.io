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
  evidence_note: "The model shows an association. It cannot establish that moving the next pitch farther away will cause a whiff."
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
  headline: Use pitch separation to select film for review.
  visual_title: At the plate
  visuals:
    - title: Wide
      image: /uploads/images/plate-wide.svg
      alt: "Illustration from the catcher’s view. The slider crosses the plate 5 inches right and 12 inches above the fastball, a 13-inch gap."
      caption: "Illustration · 5 in across, 12 in up"
    - title: Close
      image: /uploads/images/plate-close.svg
      alt: "Illustration from the catcher’s view. The slider crosses the plate 4 inches right and 3 inches above the fastball, a 5-inch gap."
      caption: "Illustration · 4 in across, 3 in up"
chapters:
  - title: Why look at pairs of pitches?
    label: Research question
    anchor: question
    intro: |
      Two fastballs can finish in the same spot. One might follow a changeup at the bottom of the zone, the other a fastball near the same location. I wanted to capture the difference between those sequences.
    blocks:
      - kind: text
        text: |
          The diagrams above hold the slider’s location fixed and move the preceding fastball. Switch between **Wide** and **Close** to see how the same final pitch can follow two different setups. Both examples use hypothetical locations.
  - title: Measuring separation at the plate
    label: Study design
    anchor: data-and-method
    jump: How the metric works
    intro: |
      I developed **Plate Distance Differential (PDD)** to measure the distance in inches between the points where two consecutive pitches crossed the plate.
    blocks:
      - kind: formula
        title: Plate Distance Differential
        expression: "PDD = √(Δx² + Δz²)"
        text: |
          Δx is the horizontal change and Δz is the vertical change, both in inches. In the wide illustration, a 5-inch horizontal change and a 12-inch vertical change give a 13-inch separation.
      - kind: text
        title: What the model examined
        text: |
          I used public 2025 MLB Statcast data and a generalized linear mixed model to examine the relationship between PDD and whiff probability.
      - kind: detail
        title: Does this measure how long pitches share a path?
        text: |
          PDD uses only the two crossing points. Pitches can arrive at the same location along different paths. The distance cannot establish when the pitches diverged or when the hitter could tell them apart. It also discards direction. A five-inch change up and a five-inch change down produce the same distance.
  - title: What the estimate tells us
    label: Results
    anchor: result
    jump: Read the finding
    intro: |
      The original summary reports a 25.3% increase in whiff probability per additional inch of PDD (p < 0.001).
    blocks:
      - kind: note
        title: Why the size of the change remains uncertain
        caution: true
        text: |
          The public summary omits the model output and baseline probability. Those details are needed to verify how the reported percentage was calculated and translate it into an absolute change in whiff probability. The figure should not be read as a 25.3 percentage point gain.
  - title: Before changing a game plan
    label: Staff guide
    anchor: implication
    jump: Review the coaching use
    intro: |
      Does greater separation still correspond to more whiffs when the pitcher, count and pitch pairing stay the same? The study summary leaves that question open. Here is how I would check it.
    blocks:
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
  - title: My role and presentation
    label: Research context
    anchor: my-role
    intro: |
      I developed the metric and fit the model at Quinnipiac University with guidance from Dr. Deokkyung Ock. I presented a poster at the Tri-State Sport Management 2026 Annual Summit in Hackensack, New Jersey, in April 2026.
---
