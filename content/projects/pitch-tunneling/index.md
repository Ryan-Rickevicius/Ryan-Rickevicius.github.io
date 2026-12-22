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
  practical_takeaway: "A pitching coach could flag those sequences for film review and compare them with similar pitches that drew contact."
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
---

## Question

Can the location of the previous pitch help explain a swing and miss on the next one? I wanted to study the pair of pitches together, so I needed a way to measure how much their locations changed.

## Data and method

I developed **Plate Distance Differential (PDD)** to measure the distance in inches between the points where two consecutive pitches crossed the plate. I used public 2025 MLB Statcast data and a generalized linear mixed model to examine the relationship between PDD and whiff probability.

{{< figure src="/images/pitch-location.svg" alt="Two labeled pitch locations in a strike zone. A dashed segment between them marks Plate Distance Differential." caption="PDD measures separation at the plate. The diagram illustrates the measure using hypothetical locations." >}}

PDD describes where pitches finish. It does not measure how long they follow a similar path or when a hitter can tell them apart.

## Result

The study reported a **25.3% increase in whiff probability per additional inch of PDD** (p < 0.001). The poster and full model output are unavailable on this page. Without the model specification and baseline probability, the scale of that estimate cannot be independently checked or translated into a change in percentage points.

## Implication

Before changing a game plan, I’d compare sequences from the same pitcher, in the same count, with the same pitch pairing. Does greater separation still correspond to more whiffs within those groups? That comparison is a proposed follow-up. The published summary does not report those splits.

## My role

I developed the metric and fit the model at Quinnipiac University with guidance from Dr. Deokkyung Ock. I presented a poster at the Tri-State Sport Management 2026 Annual Summit in Hackensack, New Jersey, in April 2026.
