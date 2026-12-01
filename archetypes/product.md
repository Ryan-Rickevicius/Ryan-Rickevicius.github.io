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
  primary_category: Product & Technology
  categories: []
  career_fields: []
  industries: []
  project_type: Software Product
  methods: []
  tools: []
  business_skills: []
  featured: false
  question: ""
  approach: ""
  executive_summary: ""
  evidence_note: ""
  # Keep proposed metrics and observed results separate. Do not invent user research.
  proposed_metrics: []
  observed_results: []
  links: []
  sources: []
  downloads: []
  embeds: []
---
<!-- Authoring template, not completed work. Keep draft: true until reviewed.
     Public GitHub source is visible even when a website draft is unpublished.
     Delete any section you cannot support with real evidence. -->

## A. Product overview

<!-- What it is, who it is for, and its current state (prototype, beta, in use). -->

## B. Problem discovery

<!-- How the problem was identified. Only describe research you actually did. -->

## C. Target users

<!-- Primary and secondary users and their jobs to be done. -->

## D. Requirements

<!-- Must-have and nice-to-have requirements, and what is out of scope. -->

## E. Prioritization

<!-- How features were ranked (impact, effort, risk) and what was cut. -->

## F. Design

<!-- Key screens or flows, with screenshots of the real product. -->

## G. Architecture

<!-- Stack, data flow, and important engineering decisions. Link the repository. -->

## H. Metrics

<!-- Proposed success metrics versus observed results, clearly separated. -->

## I. Commercialization

<!-- Pricing or adoption assumptions, labeled as assumptions. -->

## J. Roadmap

<!-- Next releases and what would decide them. -->
