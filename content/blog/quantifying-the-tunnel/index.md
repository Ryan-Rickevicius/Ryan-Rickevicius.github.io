---
title: Quantifying the Tunnel
description: "An overview of my undergraduate research into plate-position change and whiff probability."
summary: "The question and approach behind my research using 2025 MLB Statcast data."
date: "2026-10-27T00:00:00"
publishDate: "2026-10-27T00:00:00"
draft: false
tags:
  - Baseball
  - Research
params:
  primary_category: Sports Analytics
  industries: [Sports]
  methods: [Statistical Modeling]
  executive_summary: A research question becomes useful when the measurement and model are clear. This note introduces the approach to studying plate-position change and whiff probability, and its main finding.
  category: Research
  tools:
    - MLB Statcast
    - Statistical modeling
  featured: true
  cover: ""
  downloads: []
  embeds: []
---

In April 2026, I presented **Quantifying the Tunnel: How Plate Distance Difference Affects Whiff Probability** at the Tri-State Sport Management Annual Summit Poster Presentation. The project grew from a baseball question: how does the change in plate position between pitches relate to swings and misses?

## Measuring the change between pitches

I developed Plate Distance Differential, or PDD, as a way to quantify plate-position change between pitches. That created a measurable variable for studying the question with pitch-tracking data.

The research used 2025 MLB Statcast data. I applied a generalized linear mixed model to examine the relationship between PDD and whiff probability, with guidance from Dr. Deokkyung Ock at Quinnipiac University.

## Explaining the approach

A statistical result needs the question, measurement choices, and model around it to be useful. For this project, explaining PDD is part of explaining what the analysis can tell us about a pitch sequence.

The main finding: each 1-inch increase in PDD was associated with a 25.3% increase in whiff probability (p < 0.001). Because the data are observational, this is an association rather than proof that location change alone causes swings and misses. The full poster and model output are not posted here.

## Presenting the work

I presented the research in Hackensack, New Jersey, at the 2026 summit. The project brought together metric development, statistical modeling, and the task of explaining a baseball analysis to an audience.

[Read the project overview]({{< relref "/projects/pitch-tunneling" >}})
