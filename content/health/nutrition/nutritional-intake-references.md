---
title: Nutritional Intake References
type: guide
tags:
  - nutrition
---

# Reference dataset

See [[health/nutrition/nutritional-adequacy|Evaluating Nutritional Adequacy]] for interpretation. Reference records are separate from food composition. Follow linked nutrient definitions only after checking measurement basis and units.

![[health/nutrition/intake-references/Intake References.base#FDA Daily Values]]

![[health/nutrition/intake-references/Intake References.base#Dietary Reference Intakes]]

## Coverage

35 general FDA Daily Values and 32 DRI nutrient/measurement categories with all 22 source population groups. The DRI transcription is still partial: selenium, zinc, potassium, sodium, chloride and other trace-element references remain to be added, as do AMDRs, special FDA labeling groups and individualized energy equations. No fixed EPA/DHA target is implied by the ALA reference. Do not treat this dataset as a complete clinical assessment.

## Schema

Each note represents one nutrient and one population. `reference_ear`, `reference_rda`, `reference_ai`, `reference_ul` and `reference_dv` store numbers. Null means not determined or not applicable in the source column, not zero or unlimited. An absent property is unrecorded. `reference_unit` is a daily amount unless explicitly per kg/day. `reference_ul_unit` and `reference_ul_scope` are independently specified: folate UL is folic acid, not DFE; vitamin A UL is preformed vitamin A; magnesium UL excludes food magnesium. Do not compare a total-food intake against a supplement-only UL. Niacin equivalents and phylloquinone-only food data are not interchangeable with total niacin and vitamin K references.

Protein per kg and reference-weight protein are alternative expressions, not additive. Total water includes moisture from food. Digestible carbohydrate is not total label carbohydrate. Source footnotes include further population-specific guidance; consult the original tables.

## Sources

- [FDA Daily Values](https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels)
- [Vitamin DRIs](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-vitamins.html)
- [Element DRIs](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html)
- [Macronutrient DRIs](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html)

The Health Canada tables summarize joint US–Canadian National Academies DRIs.
