---
title: Quantifying the Tunnel
description: Interactive simulation using 12,000 fictional pitch pairs. These are illustrative results, separate
  from the Statcast study.
draft: false
build:
  list: never
sitemap:
  disable: true
params:
  sport: Baseball
  project_type: Research
  question: When consecutive pitches finish farther apart, how often does the hitter swing through the second
    pitch?
  executive_summary: In the simulated season, hitters missed more often when pitches finished far apart. Those
    sequences also featured more sliders, changeups and pitches near the edge. Once the comparison accounts
    for those differences and the pitcher, the gap nearly vanishes.
  sources:
  - title: Baseball Prospectus · Introducing Pitch Tunnels
    url: https://www.baseballprospectus.com/news/article/31030/prospectus-feature-introducing-pitch-tunnels/
    note: Background on plate separation and the hitter’s decision point.
  - title: Baseball Savant · Statcast CSV documentation
    url: https://baseballsavant.mlb.com/csv-docs
    note: Field definitions for a future application to actual pitch tracking.
brief:
  companion: /projects/pitch-tunneling
  headline: Use separation to select film. Keep pitch calls unchanged.
  metrics:
  - title: Swings analyzed
    value: '6,130'
    context: 12,000 pairs · 48 pitchers
  - title: Observed gap
    value: '+12.3'
    unit: pp
    context: 28.0% wide vs. 15.7% close
  - title: Adjusted gap
    value: '+0.2'
    unit: pp
    context: 95% interval of −3.5 to +3.8 pp
  note: Whiff rate is misses per 100 swings. Wide pairs finish at least 12 inches apart. Close pairs finish
    under 6 inches apart. Gaps are rounded to tenths of a percentage point (pp).
  dataset: /uploads/documents/Pitch_Pairs_Simulated.csv
  visual_title: At the plate
  viewpoint: Catcher’s view
  initial: 2
  visuals:
  - title: Close
    image: /uploads/images/plate-close.svg
    alt: Illustration from the catcher’s view. The slider crosses the plate 4 inches right and 3 inches above
      the fastball, a 5-inch gap.
    caption: 4 in across · 3 in up
  - title: Wide
    image: /uploads/images/plate-wide.svg
    alt: Illustration from the catcher’s view. The slider crosses the plate 5 inches right and 12 inches above
      the fastball, a 13-inch gap.
    caption: 5 in across · 12 in up
chapters:
- title: What the hitter sees and where the pitches finish
  label: Study design
  anchor: method
  intro: Imagine two sliders that reach the same spot. One follows a fastball just above it. The other follows
    a fastball a foot higher. Did the previous location matter, or was the slider itself hard to hit?
  blocks:
  - kind: text
    title: Define the measurement
    text: Plate Distance Differential (PDD) is the straight-line distance between the two crossing points at
      home plate. A fastball opens each pair. The next pitch is a fastball, slider or changeup. We measure
      a swing and miss on pitch two only.
  - kind: formula
    title: Worked example
    expression: PDD = √(Δx² + Δz²)
    image: /uploads/images/pdd-example.svg
    alt: A right triangle with a five-inch horizontal side, a twelve-inch vertical side and a thirteen-inch
      diagonal.
    text: A change of 5 inches across and 12 inches up gives √(25 + 144) = **13 inches**. Reversing the direction
      produces the same distance.
  - kind: text
    text: Baseball Prospectus distinguishes separation at the plate from separation earlier in flight, when
      a hitter must decide to swing. This example measures the endpoints. A 13-inch gap alone says nothing
      about how long two pitches looked alike. [Source](#report-sources)
  - kind: flow
    title: Follow the sample
    items:
    - title: simulated pairs
      value: '12,000'
      context: 48 pitchers × 250 pairs
    - title: second-pitch swings
      value: '6,130'
      context: 5,870 takes excluded
    - title: swings and misses
      value: '1,402'
      context: 4,728 swings with contact
  - kind: text
    text: Each row represents one pitch pair. Pairs from the same pitcher share a simulated tendency to draw
      misses. All pairs have a recorded separation and outcome. The simulation generates the distance directly,
      so the illustrated pitch coordinates are examples. The CSV includes every take, swing and miss.
  - kind: note
    title: The denominator changes the question.
    text: Hitters missed on **22.9% of swings** and on **11.7% of all second pitches**. The first measures
      contact difficulty once the hitter commits. The second also reflects the decision to swing.
- title: The gap shrinks after adjustment
  label: Results
  anchor: evidence
  intro: In the raw counts, hitters missed 649 of 2,322 swings on wide pairs and 168 of 1,072 on close pairs.
    The adjusted comparison asks what those rates would look like with a common mix of pitchers and pitch situations.
  blocks:
  - kind: chart
    tenths: true
    style: Grouped bars
    title: Figure 02  /  Misses per 100 swings
    filter_label: After a fastball
    unit: '%'
    series: Adjusted
    comparison: Observed
    interval: 95% interval
    ceiling: 40
    row_label: Distance
    count_label: Swings
    event_label: Misses
    views:
    - title: All
      headline: The apparent advantage almost disappears
      sample: 6,130 swings
      rows:
      - title: Close
        detail: Below 6 in
        count: '1,072'
        events: '168'
        other: 15.7
        estimate: 22.4
        low: 19.2
        high: 25.7
      - title: Middle
        detail: 6 to <12 in
        count: '2,736'
        events: '585'
        other: 21.4
        estimate: 23.3
        low: 21.0
        high: 25.6
      - title: Wide
        detail: 12 in or more
        count: '2,322'
        events: '649'
        other: 28.0
        estimate: 22.6
        low: 20.6
        high: 24.6
      takeaway: '**All pitch pairs.** The wide-minus-close gap falls from **+12.3** to **+0.2 percentage points**
        after adjustment. The adjusted gap’s 95% interval runs from -3.5 to +3.8 points.'
    - title: Fastball
      headline: Two fastballs show a smaller raw gap
      sample: 2,584 swings
      rows:
      - title: Close
        detail: Below 6 in
        count: '744'
        events: '104'
        other: 14.0
        estimate: 16.6
        low: 14.0
        high: 19.2
      - title: Middle
        detail: 6 to <12 in
        count: '1,274'
        events: '212'
        other: 16.6
        estimate: 17.4
        low: 15.6
        high: 19.1
      - title: Wide
        detail: 12 in or more
        count: '566'
        events: '124'
        other: 21.9
        estimate: 16.8
        low: 14.6
        high: 18.9
      takeaway: '**Fastball then fastball.** The wide-minus-close gap falls from **+7.9** to **+0.1 percentage
        points** after adjustment. The adjusted gap’s 95% interval runs from -2.8 to +3.1 points.'
    - title: Slider
      headline: Sliders show the largest raw gap
      sample: 2,152 swings
      rows:
      - title: Close
        detail: Below 6 in
        count: '164'
        events: '30'
        other: 18.3
        estimate: 28.1
        low: 23.7
        high: 32.4
      - title: Middle
        detail: 6 to <12 in
        count: '845'
        events: '221'
        other: 26.2
        estimate: 29.1
        low: 25.8
        high: 32.5
      - title: Wide
        detail: 12 in or more
        count: '1,143'
        events: '364'
        other: 31.8
        estimate: 28.3
        low: 25.6
        high: 31.0
      takeaway: '**Fastball then slider.** The wide-minus-close gap falls from **+13.6** to **+0.2 percentage
        points** after adjustment. The adjusted gap’s 95% interval runs from -4.1 to +4.5 points.'
    - title: Changeup
      headline: Changeups show the smallest raw gap
      sample: 1,394 swings
      rows:
      - title: Close
        detail: Below 6 in
        count: '164'
        events: '34'
        other: 20.7
        estimate: 24.4
        low: 20.4
        high: 28.4
      - title: Middle
        detail: 6 to <12 in
        count: '617'
        events: '152'
        other: 24.6
        estimate: 25.4
        low: 22.1
        high: 28.6
      - title: Wide
        detail: 12 in or more
        count: '613'
        events: '161'
        other: 26.3
        estimate: 24.6
        low: 21.8
        high: 27.3
      takeaway: '**Fastball then changeup.** The wide-minus-close gap falls from **+5.5** to **+0.2 percentage
        points** after adjustment. The adjusted gap’s 95% interval runs from -3.7 to +4.1 points.'
    caption: Whiskers show approximate 95% intervals for the adjusted rates. The interval for the difference
      comes from the paired estimates in each refit. [See calculation](#uncertainty).
  - kind: text
    title: What changed between groups?
    text: Wide pairs more often finished near the edge of the zone. They also occurred more frequently with
      two strikes and ended more often with a slider or changeup. A coach comparing the two groups directly
      would be comparing several things at once.
  - kind: chart
    tenths: true
    style: Compact pairs
    title: Figure 03  /  Context across all swings
    unit: '%'
    series: Wide
    comparison: Close
    ceiling: 100
    views:
    - title: Share within each band
      rows:
      - title: Second pitch near the edge
        other: 4.4
        estimate: 68.0
      - title: Two strikes before pitch two
        other: 28.1
        estimate: 60.5
      - title: Slider or changeup second
        other: 30.6
        estimate: 75.6
    caption: Each row is a separate characteristic of the second pitch. A swing can satisfy all three. Close
      pairs have less than 6 inches of separation and wide pairs have at least 12.
  - kind: text
    text: In particular, only 4.4% of close-pair swings came against a pitch near the edge. Adjusting the groups
      requires projecting into situations with relatively few examples. That weakens the case for a universal
      rule.
  jump: Explore the results
- title: Would knowing the distance help on the next swing?
  label: Validation
  anchor: checks
  intro: The adjusted estimate is close to zero. A separate check asks whether adding distance helps predict
    misses in simulated pairs the model has never seen.
  blocks:
  - kind: text
    title: Compare two models on the same swings
    text: Both models use the pitcher, second pitch type, two-strike status, finish area and handedness matchup.
      Only the second model includes separation bands. Both predict a miss conditional on a swing.
  - kind: flow
    split: 80
    items:
    - title: First 200 pairs per pitcher
      value: 4,912 training swings
    - title: Last 50 pairs
      value: 1,218 test swings
  - kind: table
    title: Performance on 1,218 held-out swings · simulated
    prose: false
    cells: |-
      Model | Brier score | Log loss | Mean prediction
      Pitch context | 0.16490 | 0.51075 | 23.31%
      Context + separation | 0.16503 | 0.51125 | 23.31%
    caption: Lower is better for both scores. The Brier score averages squared probability errors. Log loss
      penalizes confident errors more heavily. The actual test-set whiff rate was 21.35%.
  - kind: text
    title: How much confidence should a coach have?
    text: The distance model’s scores were slightly worse on this split. Both models overestimated misses by
      about two percentage points. This single test gives little reason to add separation to a forecasting
      tool. The same pitchers appear in training and testing, so the comparison says nothing about an unfamiliar
      pitcher.
  - kind: chart
    tenths: true
    style: Interval
    title: Figure 04  /  Adjusted wide-minus-close gap
    series: Adjusted gap
    interval: 95% interval
    ceiling: 5
    unit: pp
    views:
    - title: All pitches
      rows:
      - title: Wide minus close
        estimate: 0.2
        low: -3.5
        high: 3.8
    caption: The approximate 95% interval includes both a decrease and an increase in whiffs. The example leaves
      room for effects a coach could care about in either direction.
  - kind: note
    title: What would change the decision?
    text: Look for a stable gain within comparable pitch combinations, good predictions on a later sample,
      and a benefit large enough to outweigh lost strikes or harder contact. These checks would need real tracking
      data.
- title: Which sequences should make the film cut?
  label: Pitching staff guide
  anchor: staff
  intro: Use the gap to find contrasting clips for discussion. A pitcher can execute a plan well and still
    give up contact. A miss can also come from a pitch that missed its target.
  blocks:
  - kind: note
    badge: Recommendation · simulation only
    title: Review the sequence before changing the target.
    text: Start with one pitcher’s fastball–slider combination. Hold the slider’s finish area and count as
      constant as possible. Change which fastball preceded it. Ask the pitcher and catcher what they intended
      before showing the outcome.
  - kind: steps
    title: A proposed film session
    items:
    - title: Build a balanced set of clips
      text: The analyst would select close and wide pairs from the same pitcher, with comparable velocity,
        batter side, count and second-pitch location. Include takes, misses and contact. Flag sparse matches
        instead of filling gaps with unrelated sequences.
    - title: Stop the video before the result
      text: The pitching coach would pause as the second pitch approaches the hitter’s decision point. Compare
        the intended target, release and visible trajectory. Ask whether the fastball changes what the hitter
        can anticipate.
    - title: Separate execution from the outcome
      text: Reveal the result and record whether the pitcher hit the intended location. A wide pair caused
        by poor command deserves a different discussion from an intentionally elevated fastball followed by
        a buried slider.
  - kind: table
    title: What to track in a future pilot
    prose: true
    cells: |-
      Signal | Question for staff | Possible response
      Whiffs per swing | Does the gap persist in matched situations? | Review a second set of games before recommending a change.
      Takes and balls | Do hitters simply take more uncompetitive pitches? | Check misses per pitch and strike rate alongside whiff rate.
      Quality of contact | What happens when the hitter connects? | Reconsider the sequence if harder contact outweighs extra misses.
    caption: This is a proposed workflow. The simulated records contain no video, intended targets, batted-ball
      measurements or evidence of adoption by a team.
  jump: Pitching staff guide
- title: Reproduce the comparison
  label: Technical appendix
  anchor: appendix
  intro: The downloadable CSV contains all 12,000 fictional pitch pairs. You can recover the counts directly and
    refit the models from the supplied fields.
  blocks:
  - kind: download
    title: Pitch pairs · simulated
    caption: 12,000 rows   /   9 fields   /   CSV
  - kind: detail
    title: Model specification
    text: Fit a binary logistic regression on the 6,130 rows with a swing. The outcome is one for a miss and
      zero for contact. Fit a separate intercept for each of the 48 fictional pitchers and common slopes. This
      demonstration uses fixed pitcher effects. The original PDF describes a different mixed-effects analysis.
    anchor: spec
    expanded: true
    equation: logit P(miss | swing) = α(pitcher) + β(type) + β(count) + β(edge) + β(side) + β(distance)
    after: Estimate by maximum likelihood with no penalty. Use indicators for each non-reference level. The
      reference swing is a fastball, fewer than two strikes, a central finish, opposite-handed matchup and
      less than 6 inches of separation.
    table_title: Full-sample model · simulated
    cells: |-
      Term | Log-odds coefficient | Odds ratio
      Slider | +0.5439 | 1.723
      Changeup | +0.3900 | 1.477
      Two strikes | -0.0164 | 0.984
      Near the edge | +0.6936 | 2.001
      Same side | +0.2767 | 1.319
      Middle distance | +0.0556 | 1.057
      Wide distance | +0.0106 | 1.011
    note: Odds ratios compare odds at fixed values of the remaining inputs. The absolute percentages in the
      report come from averaging predicted probabilities.
  - kind: detail
    title: Standardization and uncertainty
    text: |-
      For each eligible swing, predict the chance of a miss three times by assigning each distance band in turn. Keep the pitcher and all other covariates fixed. Average the probabilities in each band over the same swings. Subtract the close average from the wide average.

      Pitch-type filters average over the selected subset with the same fitted model. The model has no pitch-type-by-distance interaction. Differences between filtered estimates can reflect the mix of swings and the nonlinear probability scale.

      Refit 48 times, leaving out one pitcher at a time. Recompute each average and contrast over the retained swings. For a quantity θ, calculate its jackknife standard error from the 48 estimates.
    anchor: uncertainty
    equation: SE = √[(47 / 48) × Σ(θᵢ − mean θ)²]
    after: Each interval uses the full estimate plus or minus 1.96 standard errors. These intervals describe
      sampling variation within the fictional exercise. They cannot quantify the effect of an intervention
      on real pitchers.
  - kind: detail
    title: Data dictionary and sample rules
    text: Each simulated pitcher has 250 ordered pairs. All start with a four-seam fastball. Pair indices are
      artificial sequence numbers. The test set uses indices 201–250 for every pitcher.
    terms:
    - term: sim_pitcher
      definition: Fictional pitcher number, 1 through 48.
    - term: pair_index
      definition: Sequence number within the pitcher, 1 through 250.
    - term: second_pitch
      definition: FF for four-seam fastball, SL for slider, CH for changeup.
    - term: two_strikes
      definition: 1 when there are two strikes before pitch two.
    - term: periphery
      definition: 1 for a simulated edge finish, 0 for central. This is a generated category without exact
        coordinates.
    - term: same_side
      definition: 1 for a same-handed pitcher and batter matchup.
    - term: pdd_in
      definition: Separation in inches, rounded to tenths. Close is below 6, middle is 6 to under 12, wide
        is 12 or more.
    - term: swing
      definition: 1 for a swing on the second pitch, 0 for a take.
    - term: miss
      definition: 1 for a swing and miss, 0 otherwise. Filter to swings before computing whiff rate.
  - kind: detail
    title: Simulation design and limits
    text: |-
      This illustration generates the pitch type, count, finish area, handedness and pitcher tendencies first. The distance distribution shifts with these features. Swings depend on count, finish and pitch type. Misses depend on these factors, pitcher, matchup and a small programmed separation effect.

      The built-in dependence is deliberate. It makes the raw comparison misleading, demonstrating why a reviewer should inspect the comparison groups. A fitted result can differ from the programmed relationship through sampling variation.

      No pitch crosses a real plate in this exercise. The data contain neither specific hitters nor trajectory, spin, speed or command measurements. The apparent pattern cannot be generalized to professional baseball.
  jump: Technical appendix
---
