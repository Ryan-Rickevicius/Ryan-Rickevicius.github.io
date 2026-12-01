---
title: Quantifying the Tunnel
description: "Undergraduate research on how the change in location between pitches relates to swing-and-miss rates, using 2025 MLB Statcast data."
summary: "Does changing location from one pitch to the next lead to more swings and misses?"
date: "2026-10-27T00:00:00"
publishDate: "2026-10-27T00:00:00"
draft: false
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
  business_lens:
    decision: "Whether the change in location between pitches is worth tracking when evaluating pitch sequencing."
    stakeholders:
      - Faculty advisor
      - Tri-State Sport Management Summit attendees
    transferable: "The same steps apply to any new business metric. Define it clearly, test it with a suitable model, and be honest about what it can’t show."
  executive_summary: "I created Plate Distance Differential (PDD) to measure how much a pitch’s location at the plate changes from the previous pitch, then tested it on 2025 MLB Statcast data with a generalized linear mixed model. Each 1-inch increase in PDD was associated with a 25.3% increase in whiff probability (p < 0.001). I presented the poster at the Tri-State Sport Management 2026 Annual Summit."
  evidence_note: "Built on public 2025 MLB Statcast data. The full model output and poster aren’t posted here. The model is observational, so the result shows an association rather than cause and effect."
  category: Research
  tools:
    - MLB Statcast
    - Statistical modeling
  featured: true
  key_stat: "+25.3%"
  key_stat_label: "whiff probability for each 1-inch increase in Plate Distance Differential (p < 0.001)"
  verified_outcome: "Each 1-inch increase in Plate Distance Differential was associated with a 25.3% increase in whiff probability (p < 0.001)."
  role: Undergraduate Researcher
  organization: Quinnipiac University
  advisor: Dr. Deokkyung Ock
  period: April 2026
  question: How does plate-position change between pitches relate to whiff probability?
  approach: "A new metric, Plate Distance Differential, tested with a generalized linear mixed model."
  context: "2025 MLB Statcast data, presented in April 2026."
  cover: ""
  downloads: []
  embeds: []
---

## The question

Hitters don’t see pitches one at a time in isolation. I wanted to know whether a bigger change in where consecutive pitches cross the plate makes a swing and miss more likely.

## Approach

I created Plate Distance Differential (PDD) to measure that change in location from one pitch to the next. Using 2025 MLB Statcast data, I fit a generalized linear mixed model with whiff probability as the outcome. Dr. Deokkyung Ock at Quinnipiac University advised the project.

## Result

Each 1-inch increase in PDD was associated with a 25.3% increase in whiff probability (p < 0.001).

The data are observational, so this shows an association. It doesn’t prove that a change in location by itself causes swings and misses.

## Presentation

I presented the poster at the Tri-State Sport Management 2026 Annual Summit in Hackensack, New Jersey, in April 2026.
