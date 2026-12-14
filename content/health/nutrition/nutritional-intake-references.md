---
title: Nutritional Intake References
type: guide
tags:
  - nutrition
---

# Reference dataset

See [[health/nutrition/nutritional-adequacy|Evaluating Nutritional Adequacy]] for interpretation. These records are separate from composition properties because a nutrient can have multiple reference values, units, populations and intake scopes. Existing nutrient definitions are linked only where the measurement basis is compatible.

![[health/nutrition/intake-references/Intake References.base#FDA Daily Values]]

![[health/nutrition/intake-references/Intake References.base#Dietary Reference Intakes]]

## Coverage

The initial dataset contains all 35 entries in the FDA general Daily Value table (adults and children age four and older), and a **partial** set of age- and sex-specific DRIs for vitamins A, D, E, calcium and iodine. Missing life stages and nutrients are not yet transcribed; consult the source tables rather than extrapolating. Special FDA labeling populations are not yet included. The DRI tables published by Health Canada summarize the joint US–Canadian National Academies reference values.

## Schema

Each note represents one nutrient and one reference population. Numeric fields are `reference_dv`, `reference_ear`, `reference_rda`, `reference_ai` and `reference_ul`. Units are daily amounts unless otherwise stated. `reference_profile` retains the published age and sex grouping; `reference_scope` and `reference_ul_scope` distinguish the applicable intake sources. Null denotes not determinable in the cited table; an absent property has not been recorded or does not apply. Neither means zero. Do not use UL as a target. Do not automatically compare incompatible nutrient forms. Vitamin K and niacin DVs are deliberately not mapped to phylloquinone-only or measured niacin-only definitions.

## Sources

- [FDA general Daily Values](https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels)
- [Health Canada — vitamin DRIs](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-vitamins.html)
- [Health Canada — element DRIs](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html)
- [Health Canada — macronutrient DRIs](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html)
- [NIH overview](https://ods.od.nih.gov/HealthInformation/nutrientrecommendations/)

