---
title: "{{ replace .File.ContentBaseName `-` ` ` | title }}"
description: ""
summary: "One sentence stating the main finding."
publishDate: "{{ now.Format "2006-01-02T15:04:05" }}"
draft: true
tags: []
params:
  # Brief, Executive note, Strategy note, Methodology, or Visualization study.
  # Use `hugo new content --kind research` for a formal research paper.
  article_type: Brief
  primary_category: ""
  industries: []
  methods: []
  tools: []
  featured: false
  key_findings: []
  implications: ""
  sources: []
  cover: ""
  cover_alt: ""
  cover_caption: ""
  downloads: []
  embeds: []
---
<!-- Lead with the conclusion. Use headings that state findings, not topics. -->

## The question

<!-- The question or decision that motivated this piece. -->

## What the data shows

<!-- The evidence, with charts that follow docs/VISUALIZATION-STANDARDS.md. -->

## What it means

<!-- Implications for the decision-maker. -->

## Limitations

<!-- What remains uncertain. -->
