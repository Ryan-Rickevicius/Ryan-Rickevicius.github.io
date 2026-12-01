---
title: "{{ replace .File.ContentBaseName `-` ` ` | title }}"
description: ""
summary: "One sentence stating the main finding."
publishDate: "{{ now.Format "2006-01-02T15:04:05" }}"
draft: true
tags: [Research]
params:
  article_type: Research paper
  primary_category: ""
  industries: []
  methods: []
  tools: []
  featured: false
  executive_summary: ""
  key_findings: []
  implications: ""
  # Add every dataset, paper, and code repository cited. These render as References.
  sources: []
  cover: ""
  cover_alt: ""
  cover_caption: ""
  downloads: []
  embeds: []
---
<!-- Formal statistical research. Keep draft: true until the analysis is final.
     Report estimates with uncertainty and sample sizes. -->

## Abstract

<!-- 150 words or fewer: question, data, method, main result, implication. -->

## Research question

<!-- The question and hypotheses. -->

## Methodology

<!-- Data source, period, sample size, variables, model, and validation. -->

## Results

<!-- Estimates with confidence intervals or standard errors. Charts follow docs/VISUALIZATION-STANDARDS.md. -->

## Discussion

<!-- What the results mean and how they compare with prior work. -->

## Limitations

<!-- Design limits, threats to validity, and what would strengthen the work. -->
