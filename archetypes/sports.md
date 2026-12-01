---
title: '{{ replace .File.ContentBaseName "-" " " | title }}'
description: ""
summary: ""
date: '{{ .Date }}'
publishDate: '{{ .Date }}'
draft: true
weight: 10
tags: []
params:
  project_id: '{{ .File.ContentBaseName }}'
  status: Prototype
  primary_category: Sports Analytics
  categories: []
  career_fields: []
  industries: []
  project_type: Case Study
  methods: []
  tools: []
  business_skills: []
  featured: false
  question: ""
  approach: ""
  executive_summary: ""
  evidence_note: ""
  sport: ""
  # Performance (basketball: shot quality, lineups, rotations, salary cap/roster, tracking;
  # baseball: pitch design/sequencing, run expectancy, injury risk, valuation/scouting)
  # or Business (ticket pricing, attendance, sponsorship/media rights, merchandise, franchise valuation).
  sports_domain: Performance
  # Public, Approved anonymized, or Synthetic. Never publish team or NDA data.
  data_boundary: Public
  business_lens:
    decision: ""
    stakeholders: []
    transferable: ""
  links: []
  sources: []
  downloads: []
  embeds: []
---
<!-- Authoring template, not completed work. Keep draft: true until reviewed.
     Public GitHub source is visible even when a website draft is unpublished.
     Delete any section you cannot support with real evidence. -->

## The organizational or competitive decision

<!-- Who decides what, and when (front office, coaching staff, business operations)? Tie the analysis to that decision. -->

## Domain

<!-- State whether this is sports performance or sports business, and which sub-area. -->

## Data and permissions

<!-- Use public data or an approved, anonymized case study. Name the source, season or period, sample size, and what was excluded. -->

## Method

<!-- Explain the model or analysis and why it fits the question. -->

## Validation and benchmarks

<!-- Compare against a simple baseline or league benchmark. Report out-of-sample checks where possible. -->

## Context adjustments

<!-- Park, opponent, era, usage, or market adjustments, and why they matter. -->

## Findings

<!-- Lead with the conclusion. Use headings that state the finding. -->

## Recommendation

<!-- What the decision-maker should do, and what would change the recommendation. -->

## Limitations

<!-- Sample size, missing variables, observational design, and what the analysis cannot show. -->
