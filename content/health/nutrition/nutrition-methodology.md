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
flags unresolved identity, source, or value questions. Missing nutrients keep
the profile partial or in need of review. No profile is marked complete solely because
a table exists. Base comparison values represent the named primary profile, including
its energy method; use the note to assess comparability before ranking foods.

## Bioactives and other valuable components

Ingredient notes use this section for useful characteristics beyond the standard
nutrient totals: named polyphenols, sulfur compounds, carotenoids, specific fiber
types, and beneficial fermentation cultures. Record the component, why it may
matter, the evidence supporting that role, and preparation effects that change
its availability. A missing section means this aspect has not been documented;
it does not mean the ingredient lacks bioactives.

Prefer government or university evidence summaries, systematic reviews, and
peer-reviewed food-composition studies. Composition establishes presence;
laboratory or animal experiments suggest mechanisms; observational studies show
associations; human trials test effects in a particular population and preparation.
Keep those distinctions explicit. Evidence from an extract or supplement does not
establish the same effect from a culinary serving. Record quantities only when
the source matches the food form, processing, units, and serving basis.

Flavonoid research includes promising human findings for vascular and metabolic
markers, but effects differ among subclasses and preparations; it does not establish
a benefit for every flavonoid-containing food. [Oregon State LPI: Flavonoids](https://lpi.oregonstate.edu/mic/dietary-factors/phytochemicals/flavonoids)

Glucosinolate breakdown products are studied for cellular defense pathways;
evidence that eating cruciferous vegetables prevents cancer remains inconclusive.
[Oregon State LPI: Cruciferous vegetables](https://lpi.oregonstate.edu/mic/food-beverages/cruciferous-vegetables)

Lutein and zeaxanthin have roles in the eye's macula without vitamin A activity.
Provitamin A carotenoids overlap the existing vitamin A totals; naming them does
not add another nutrient contribution. [Oregon State LPI: Carotenoids](https://lpi.oregonstate.edu/mic/dietary-factors/phytochemicals/carotenoids)

Specific fibers are part of total dietary fiber, not extra grams to add to it.
Fermentability, viscosity, and particle size affect their physiological roles;
one fiber's clinical findings do not apply to every other fiber.
[Oregon State LPI: Fiber](https://lpi.oregonstate.edu/mic/other-nutrients/fiber)

These features are recorded qualitatively alongside the nutrient profiles. They
have no assigned Daily Value or added points in the smoothie nutrient-gap ranking.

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

Each ingredient note keeps its primary source identity in properties and a
condensed Source comparisons section: the matched CoFID and AFCD food, the rows
that differ more than 20% from the primary profile, and separately defined B5
measures. The per-note evidence narratives, sample-collection date ranges and
derivation counts written during the December 2026 research pass were removed as
process records; `nutrition_comparison_status` summarizes the outcome. Underlying
measurement dates are unknown unless a source establishes them; publication,
database release, website access and label modification dates are not
measurement dates.

Independence is assessed for the matched food and individual nutrient components.
Two databases may reuse the same measurements. USDA-derived comparisons do not
independently confirm USDA values; AFCD analytical components can coexist with
borrowed or imputed components. A database name or an “Analysed” food-level label
does not establish independence of every value. Ingredient research sections retain
the specific provenance, matching limits and independent-source findings.
Manufacturer labels are rounded evidence, not independent full laboratory profiles.
Screened differences do not prove independent agreement; missing nutrients and
unmatched food forms remain evidence limits, not measured zeros.

The Nutrient Coverage view shows the reference food, research and comparison status
and source. Shared evidence rules live here;
ingredient-specific findings remain in each ingredient note.

The shared AIP references are the
[elimination phase guide](https://theautoimmuneprotocol.com/aip-elimination-phase-guide/)
for Core and Modified elimination guidance and the
[reintroduction phase guide](https://theautoimmuneprotocol.com/aip-reintroduction-phase-guide/)
for reintroduction guidance and stages. Food-specific evidence and caveats remain
in each ingredient note.

The current protocol views use `aip_core_status` and `aip_modified_status`,
with these shared references and `aip_reviewed_on`. Where no Core assessment existed,
the earlier classification
and stage were carried into the Core status with `aip_review_status: pending`.
These entries are excluded from reviewed-only
views. Reintroduction stages are stored in the status values, for example
`reintroduction - 2`; `reintroduction` without a number leaves the stage unspecified.
The assessments and recorded stage numbers are preserved.
A reviewed `unknown` is not allowance, and a missing stage
is not inferred from a related food. Protocol publishers' food lists are guidance;
they do not establish personal tolerance or clinical efficacy.

## AFCD follow-up and approved corrections

AFCD Release 3 comparisons use its per-100-g worksheet, exact public food keys
and food-details sampling narratives. A food-level “Analysed” label can coexist
with borrowed or imputed components, so independence is assessed from the
narrative rather than the label alone. Alternative measures remain separate
from the primary profile and Base numbers. Numeric differences use unrounded
source values; mg EPA/DHA are converted to g. Missing/qualified primary values
are not converted to exact zeros.

Approved classification corrections are reflected in `aip_core_status` and
`aip_modified_status`, with their corresponding stage fields. In particular,
regular Ribes gooseberries and Cape gooseberries are distinct ingredient notes.

## Filling missing nutrient entries

### Added sugars

Plain foods prepared without added sweeteners have `added_sugars_g_100g: 0`,
including raw, dried, ground, frozen and plainly cooked foods. Plain dairy,
tofu, tempeh and unsweetened fermented vegetables follow the same rule.
For named products, use the ingredient list to establish the absence of added
sweeteners. This is a value established from food identity or formulation;
a laboratory measurement or an explicit database entry is not required.
The source label `FDA added sugars: plain food` identifies this basis.

Under the [FDA definition of added sugars](https://www.fda.gov/food/nutrition-facts-label/added-sugars-nutrition-facts-label),
naturally occurring sugars in fruit, vegetables and milk are excluded. Sugar,
honey and syrups sold as sweeteners count toward added sugars; for these
single-ingredient sweeteners, use the recorded total sugars, with the source
label `FDA added sugars: single-ingredient sweetener`. Sugar alcohols and pure
stevia extract are not added sugars. Sweetened foods and drinks, and products
with an unspecified formulation, require recipe or label information.

### Other missing measures

Previously blank nutrient rows can use a compatible reference already collected,
with a source footnote on each filled row. Existing values remain unchanged.
These tables are explicitly multisource references, not single measured samples.
Standard nutrient coverage is `complete` only when all 39 standard rows have a
sourced value or qualifier; that status does not resolve source disagreements.
Existing comparison logs retain their original source-to-source basis.

USDA Legacy matches reuse the corresponding food identifier or a named compatible
form. CoFID and AFCD values retain their definitions and provenance, including
borrowed/imputed estimates and possible imputed zeros. D2+D3 can be calculated
from the two declared components; vitamin-D equivalents are not substituted.
AFCD DFE is used only when folic acid is explicitly zero. Incompatible food forms,
unnamed ALA, rounded tiny-serving zeros and unreported branded micronutrients
remain unavailable. Newly filled Base numbers identify their supplementary source.
The Ingredients Base keeps these in the Nutrient Sources view as source overrides;
a populated nutrient value with no override uses the note's main Nutrition source.

## Structured nutrient properties

Ingredient properties are the source of truth for their nutrient profiles.
Names include their units: for example, `potassium_mg_100g` and
`potassium_mg_serving`. The Base provides per-100-g and per-serving views for
macros and sugars, fats, vitamins, and minerals. An explicit serving property
takes precedence, including a recorded zero or a qualified value. Profiles
with `nutrition_calculate_servings: true` calculate missing numeric serving
values from the per-100-g value and the recorded serving mass, using the
display rounding below. These profiles retain explicit values where that
calculation differs from the original serving table. The
`nutrition_serving_override_g` property records the weight used for those
numeric overrides. If the serving weight changes, both Bases show “Check
serving weight” in place of each affected override. Review the override values
before recording a new override weight. Manufacturer label amounts are stored
explicitly.

Numeric properties contain reported numbers, including reported zeros, or values
established from food identity under the added-sugars rule above.
Qualified or unavailable entries have a null numeric property and a companion
`_qualifier` property retaining the recorded text, such as `Trace (CoFID)`,
`Not reported`, `<1`, or `Not established from rounded serving`. A less-than
limit is not stored as an exact amount. Qualifier columns appear beside the
corresponding values in the nutrient views.

Supplementary sources use the corresponding `_100g_source` property; the
label (`AFCD F000111`, `USDA 168204`, `COFID 14-319`) identifies the footnote in
the note, and the Base derives the link from the label. Otherwise the main
`nutrition_source` applies. Different nutrient definitions have separate
properties: carbohydrate by difference, label carbohydrate, UK-label carbohydrate,
and CoFID carbohydrate; folate DFE and total folate; vitamin A RAE and RE;
vitamin E alpha-tocopherol and equivalents; and pantothenic acid and calcium
D-pantothenate.

The existing four numeric properties retain their original precision. Newly
structured values use the precision recorded in the original tables; additional
source precision is not invented. Embedded nutrient tables round display values
to four significant digits below 1,000 and whole units above it. Values below
0.000001 retain their stored precision, so small positive quantities do not become
displayed zeros. Qualifiers are displayed unchanged; rounding does not modify
stored nutrient values. `nutrition_basis_g: 100` declares the per-100-g basis
and `nutrition_energy_method` the energy basis. Nutrient labels use the shared
definitions unless an ingredient has an explicit `_label` property.

Ingredient notes embed [[health/nutrition/nutrients/Nutrients.base|Nutrients]] to
display one nutrient per row directly from their properties. The shared nutrient
definition notes supply row names and ordering, not copies of ingredient values.
Notes with no serving values use the per-100-g view. Serving-only label profiles use
`_serving` properties and the Serving Only view; they have no `_100g` properties
unless a sourced mass or density establishes that conversion. The serving views
show recorded gram and mL quantities separately. Source footnotes and research
comparisons remain in the ingredient notes. Edit the ingredient's properties to
update both its embedded table and the Ingredients Base; there is no separate
handwritten profile table to maintain. The source-comparison tables retain their
separate research values.

Run `node scripts/nutrition-properties.mjs` from the repository root to validate
the properties, qualifiers, source links, row definitions, and embedded formulas.
The check also rejects duplicate handwritten nutrient profiles and properties
that are missing from the embedded views.
