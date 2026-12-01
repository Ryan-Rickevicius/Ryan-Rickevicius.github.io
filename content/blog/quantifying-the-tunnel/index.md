---
title: Quantifying the Tunnel
description: "A short write-up of my research on pitch location changes and swing-and-miss rates."
summary: "What I measured, how I tested it, and what I found using 2025 MLB Statcast data."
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
  executive_summary: "I built a metric for how much pitch location changes from one pitch to the next and tested whether it relates to swings and misses. A 1-inch increase was associated with a 25.3% higher whiff probability."
  category: Research
  tools:
    - MLB Statcast
    - Statistical modeling
  featured: true
  cover: ""
  downloads: []
  embeds: []
---

In April 2026, I presented a poster called **Quantifying the Tunnel: How Plate Distance Difference Affects Whiff Probability** at the Tri-State Sport Management Annual Summit in Hackensack, New Jersey. This is a short summary of the project.

## The question

Hitters react to a sequence of pitches, not to each one on its own. I wanted to know whether the change in where pitches cross the plate, from one pitch to the next, makes a swing and miss more likely.

## What I measured

To measure that change, I created Plate Distance Differential, or PDD. It measures how far a pitch’s location at the plate moves from the previous pitch.

## How I tested it

I used 2025 MLB Statcast data and fit a generalized linear mixed model, with whiff probability as the outcome. Dr. Deokkyung Ock at Quinnipiac University advised the project.

## What I found

Each 1-inch increase in PDD was associated with a 25.3% increase in whiff probability (p < 0.001). Since the data are observational, I read this as an association rather than proof that location change alone causes misses.

[Read the project page]({{< relref "/projects/pitch-tunneling" >}})
