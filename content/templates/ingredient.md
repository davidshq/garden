---
title:
type: ingredient
food_reactions: []
aip_food_groups: []
aip_core_status: unknown
aip_modified_status: unknown
aip_review_status: pending
nutrient_status: pending
nutrition_comparison_status: pending
tags:
  - nutrition
---

## Nutrients

Select an exact food/form and source before adding numeric properties.
Use the standard nutrient list below and the rules in
[[health/nutrition/nutrition-methodology|nutrition methodology]].

Record provider, record ID, dataset/version, publication date, underlying
measurement date if known, access date, edible portion, and serving gram weight.
Record `nutrition_energy_method` for the primary energy value before adding
`energy_kcal_100g`. Keep source-specific B5 forms and vitamin E equivalents
separate from the standard nutrient definitions when they differ.
Do not infer mass from volume without a source or measured density.

![[health/nutrition/nutrients/Nutrients.base#Per Ingredient]]

## Source comparisons

Name the matched CoFID or AFCD food and list only the rows that differ more
than 20% from the primary profile or are zero versus positive. Keep separately defined measures (CoFID
calcium D-pantothenate) in their own table. Omit this section when no matched
second source exists; `nutrition_comparison_status` records that.

## Recorded AIP assessment

Record the original classification and its source, plus any food-specific
reasoning behind `aip_core_status` and `aip_modified_status`. The status
properties themselves are the assessment; do not restate them in a table.
Do not infer personal tolerance or smoothie status.
