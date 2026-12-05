---
title: Nutrition Sources and Methodology
type: guide
aliases:
  - /health/nutrition/smoothies/h-n-smoothies-foods
tags:
  - nutrition
---

I'm using the [U.S. Department of Agriculture's FoodData Central](https://fdc.nal.usda.gov/) for nutritional values.

## Ingredient profiles and source comparisons

The ingredient expansion now uses USDA alongside government food-composition databases such as
[UK CoFID](https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid),
[ANSES-Ciqual](https://ciqual.anses.fr/cms/en/2025-anses-ciqual-table), and
[Australian AFCD](https://www.foodstandards.gov.au/science-data/food-nutrient-databases/afcd).
The ingredient notes compare exact USDA and CoFID records where matched;
other sources remain candidates for further research. A second database may
borrow USDA data and is not automatically independent evidence.

Select the best match for food form, market, and nutrient definitions. Record
provider, record ID, dataset/version, publication date, measurement date where
known, and access date. SR Legacy stopped updating in 2018; retain it only with
an explicit reason and comparison or research gap. A recent database release
does not guarantee recent measurements. See [USDA documentation](https://fdc.nal.usda.gov/Foundation_Foods_Documentation/).

Tables use 100 g of edible food and a serving with sourced gram weight. Calculate
servings from unrounded values, then round for display. Keep separately labeled
profiles for different products/preparations; no conversion from mL to g without
a sourced mass or density. Missing data are `Not reported`, not zero. A reported
zero is preserved without claiming analytical absence. Preserve nutrient
definitions, including total folate versus DFE and specific versus general
Atwater energy. Do not infer ALA from an unspecified 18:3 value.

Compare compatible values and show absolute differences and serving impact.
Differences over 20% relative to the primary value, zero-versus-positive results,
or practically important differences trigger review; this is an editorial screen,
not statistical significance. Do not average conflicts automatically. Record
borrowed values per row if used; the pilot keeps each primary profile separate.
Follow [FAO/INFOODS matching guidance](https://www.fao.org/infoods/infoods/standards-guidelines/en/).

### B5 and vitamin E definitions

CoFID reports pantothenate as calcium D-pantothenate and vitamin E as
alpha-tocopherol equivalents. These are distinct from USDA pantothenic acid and
alpha-tocopherol mass. Retain the declared forms and units; exclude B5 from the
cross-source percentage screen until its basis is reconciled. Ingredient notes
show the original B5 values separately, without a derived difference. Watercress
keeps its CoFID B5 and vitamin E measures in explicitly labeled rows; its standard
pantothenic-acid row remains unavailable.
[CoFID nutrient definitions, pp. 13–14](https://assets.publishing.service.gov.uk/media/60538e66d3bf7f03249bac58/McCance_and_Widdowsons_Composition_of_Foods_integrated_dataset_2021.pdf)

### Energy comparison basis

`nutrition_energy_method` identifies the primary calorie value's basis: Atwater
general factors, Atwater specific factors, CoFID calculation, rounded manufacturer
label, or USDA reported energy with an unspecified method. A missing calorie value
is marked `Not reported`. The Base displays this beside kcal per 100 g; compare
foods with compatible methods before ranking them. This property describes the
reported value and does not recalculate it. USDA's older energy ID 1008 alone
does not identify which Atwater method produced that value.
[USDA energy definitions](https://fdc.nal.usda.gov/Foundation_Foods_Documentation/)

### Research status

Blank nutrient-research properties mean research has not started. `partial`
means a sourced profile still has missing standard measures; `needs-review`
flags unresolved identity, source, or value questions. A completed source review is recorded separately as
`nutrition_evidence_status: reviewed-with-limitations`; missing nutrients keep the
profile partial or in need of review. No profile is marked complete solely because
a table exists. Base comparison values represent the named primary profile, including
its energy method; use the note to assess comparability before ranking foods.

# Abbreviations

| Substance    | Substance   | Substance      | Substance      | Substance     |
| ------------ | ----------- | -------------- | -------------- | ------------- |
| Calcium = Ca | Iron = Fe   | Magnesium = Mg | Phosphorus = P | Potassium = K |
| Zinc = Zn    | Copper = Cu | Manganese = Mn | Selenium = Se  | Sodium = Na   |
|              |             |                |                |               |

Where values have been < than I've used the value, e.g. Sodium < 2.49 mg, I've used 2.49 mg

For new sourced profiles from December 5, 2026 onward, retain the original `<`
qualifier instead of substituting the upper limit as an exact value. The rule
above describes older recorded values, which have not been silently rewritten.

## Reviewed dates and protocol fields

`nutrition_acquisition_start` and `nutrition_acquisition_end` are known collection
date ranges obtained by joining Foundation input-food IDs to sample/acquisition
records. They are not assay dates for every nutrient. `nutrition_measurement_date`
remains unknown when no suitable assay date is supplied. `nutrition_reviewed_on`
records the review date, and `nutrition_independence` states whether a matching
independent underlying source was established. A review can be finished while its
evidence outcome remains unresolved.

The current protocol views use `aip_core_status`, `aip_core_stage`,
`aip_modified_status` and `aip_modified_stage`, with external references and
`aip_reviewed_on`. Original `aip_status`, `aip_stage` and `aip_source` remain the
historical assessment. A reviewed `unknown` is not allowance, and a missing stage
is not inferred from a related food. Protocol publishers' food lists are guidance;
they do not establish personal tolerance or clinical efficacy.
