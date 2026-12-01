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
  executive_summary: "Developed Plate Distance Differential using 2025 MLB Statcast data and a generalized linear mixed model to study whiff probability. Each 1-inch increase in PDD was associated with a 25.3% increase in whiff probability (p < 0.001). Presented at the Tri-State Sport Management 2026 Annual Summit Poster Presentation."
  evidence_note: "Built entirely on public 2025 MLB Statcast data. The headline estimate is reported; the full model output and research poster are not yet published here. The result is an association from an observational model, not a causal claim."
  category: Research
  tools:
    - MLB Statcast
    - Statistical modeling
  featured: true
  verified_outcome: "Each 1-inch increase in Plate Distance Differential was associated with a 25.3% increase in whiff probability (p < 0.001)."
  role: Undergraduate Researcher
  organization: Quinnipiac University
  advisor: Dr. Deokkyung Ock
  period: April 2026
  question: How does plate-position change between pitches relate to whiff probability?
  approach: "Plate Distance Differential and a generalized linear mixed model."
  context: "2025 MLB Statcast data. Presented in April 2026."
  cover: ""
  downloads: []
  embeds: []
---

## Situation

Pitch sequencing involves more than looking at one pitch at a time. For this research, I examined how changes in plate position between pitches relate to the probability of a swing and miss.

## Approach

I developed Plate Distance Differential, or PDD, to quantify plate-position change between pitches. The research used 2025 MLB Statcast data and a generalized linear mixed model to examine the relationship with whiff probability.

Dr. Deokkyung Ock advised the project at Quinnipiac University.

{{< figure src="/images/pitch-location.svg" alt="Schematic of two pitch paths ending at different spots in the strike zone, with the distance between them labeled plate distance differential." caption="Plate distance differential measures how far apart consecutive pitches cross the plate. Schematic for explanation only, not measured pitch data." >}}

## My contribution

I developed the PDD metric and applied the statistical model. I also presented the research at the Tri-State Sport Management 2026 Annual Summit Poster Presentation in Hackensack, New Jersey.

## Finding

Each 1-inch increase in PDD was associated with a 25.3% increase in whiff probability (p < 0.001). Because the data are observational, the result describes an association between sequencing and swing-and-miss outcomes rather than proving that location change alone causes whiffs.

The work uses only public data, so it can be shared, reproduced, and extended.

## Implication

For a pitching staff, the result suggests that how far a pitch's location moves from the previous pitch is worth tracking when evaluating sequencing. It does not, on its own, say which sequence to throw. Before it guides a game plan, the relationship should be checked within pitch types, counts, and individual pitchers, which this summary does not report.
