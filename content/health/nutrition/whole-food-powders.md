---
title: Food Forms and Processing
type: guide
tags:
  - nutrition
  - smoothies
---

## Fresh and frozen produce

Bouzari, Holstege and Barrett compared eight refrigerated and frozen commodities, including spinach, broccoli and berries. Many measured nutrients were comparable, but results varied by food and nutrient ([vitamins](https://pubmed.ncbi.nlm.nih.gov/25526594/), [minerals, fiber and phenolics](https://pubmed.ncbi.nlm.nih.gov/25525668/)). Blanching before freezing inhibits deterioration but can reduce water-soluble nutrients. Canning also involves heating; compare the actual canned food profile, including added salt or sugar.

## Whole-food powders

A whole-food powder is the entire edible food dried and milled, fibre included.
Freeze-drying often better preserves heat-sensitive compounds than thermal drying. Two other products share the name
"powder" and are not the same thing: **juice powders** (juiced first, usually
dried onto maltodextrin or acacia) and **extracts** (selected compounds only).
For an equivalent-food comparison, select a single-ingredient powder.

![[health/nutrition/ingredients/Ingredients.base#Powders]]

## Properties

| Property                    | Meaning                                                                                                                                                                                                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `usual_form`                | How the food is normally bought, matching its nutrition profile. `fresh`: produce, meat, fish, eggs. `prepared`: liquids, dairy, ferments and processed foods. `dry`: grains, flours, legumes, nuts, seeds, spices, collagen and algae; already dry, so there is no fresh form to compare and the powder properties below stay blank. |
| `powder_availability`       | Fresh and prepared foods only. `common`: whole-food powder from several US sellers. `niche`: one or two sellers, imports, wholesale packs or freeze-dried pieces only. `processed-only`: sold only as juice powder, extract or on a carrier. `none`: no whole-food powder found.                                                      |
| `powder_form`               | What is actually sold, and what to watch for on the label.                                                                                                                                                                                                                                                                            |
| `powder_retention`          | How much of the food's main nutritional value a freeze-dried whole powder keeps: `high`, `moderate` or `low`. Air- and drum-dried powders sit a step lower for heat-sensitive nutrients.                                                                                                                                              |
| `powder_price_per_100g_usd` | Lowest-priced single-ingredient consumer pack with a stated net weight, December 2026, whatever the drying method. Blank where no such price is recorded.                                                                                                                                                                             |
| `raw_price_per_100g_usd`    | USDA ERS 2023 average fresh retail price, divided by the ERS edible-yield factor (capped at 1).                                                                                                                                                                                                                                       |

## Price comparison

Powder and fresh prices are compared on dry matter. The Base converts the powder
price to a fresh-equivalent price using the note's `water_g_100g` and an assumed
5% residual moisture in the powder:

`fresh-equivalent $/100 g = powder $/100 g × (100 − water) ÷ 95`

`Powder ÷ raw price` is that figure divided by `raw_price_per_100g_usd`. Below 1,
the powder is cheaper for equivalent dry matter, not necessarily equivalent nutrition.

For recipe substitutions: powder grams = fresh edible grams × (100 − fresh water %) ÷ (100 − powder water %). Use the ingredient's recorded moisture and the product's moisture specification (5% is the Base assumption). This does not apply to extracts, juice powders, defatted products or powders on carriers.

- **Several recorded vegetable powders are cheaper**: spinach 0.4× (air-dried
  powder; freeze-dried costs more), kale 0.5×, tomatoes 0.5×, cauliflower 0.6×, celery 0.7×, broccoli 0.8×.
- **Some recorded berry powders are near parity**: strawberries 0.9×, blueberries 1.3×; raspberries 2.9×.
- **Several recorded fruit powders cost more**: pomegranate 3.3×, papaya 4.0×,
  oranges 5.2×, cherries 5.6×, pineapple 7.2×, mango 9.3×, bananas 16.7×.

Ratios for raspberries, bananas, mango, apples, grapes and corn use small jars of
freeze-dried pieces, which cost more per gram than pouch powders. Powder prices
are organic retail; ERS fresh prices are national averages across conventional
and organic. Fresh prices are for 2023 and powder prices for 2026. The priced
product is the cheapest one, which may be air-dried even where `powder_retention`
describes the freeze-dried form; check `powder_form` before comparing.

Acai is sold frozen as pulp, with no fresh retail price, so its ratio column is
blank.

## What survives drying

| Component                                          | Freeze-dried                                                                      | Hot-air or drum-dried                                                               | Source                                                                                                                                                                                         |
| -------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Minerals, fibre, protein                           | Generally retained in whole-food solids                                                       | Kept                                                                                | General composition                                                                                                                                                                            |
| Vitamin C                                          | Often better retained than after hot drying; losses vary                                             | Large losses; in jujube, oven- and sun-drying lost 90–93% relative to freeze-drying | [Plants 2023](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10181298/)                                                                                                                          |
| Anthocyanins and phenolics (berries)               | Higher than air-dried in blueberries, tart cherries, strawberries and cranberries | Lower; about 57% of freeze-dried phenolics in jujube                                | [Food Chemistry 2018](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_2038272092), [Stevanović 2021](https://agris.fao.org/search/zh/records/6474814f79cbb2c2c1b92233) |
| Carotenoids (lutein, β-carotene) in leaves         | Often better retained than after hot drying                                        | Over 70% lower when drying temperature rises from −25 °C to 75 °C                   | [HortScience 2008](https://journals.ashs.org/view/journals/hortsci/43/6/article-p1731.xml)                                                                                                     |
| B vitamins and tocopherols in kale                 | Best preserved, especially stored cold                                            | Lower                                                                               | [Korus 2022](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8758846/)                                                                                                                            |
| Enzyme-dependent compounds (sulforaphane, allicin) | Depends on whether the enzyme survives processing                                 | Often lost when the food is blanched or dried hot                                   | See [[health/nutrition/ingredients/vegetables/broccoli\|Broccoli]], [[health/nutrition/ingredients/herbs/garlic\|Garlic]]                                                                      |
| Live cultures                                      | Depends on organism and process                                 | Depends on organism and process                                                    | Verify viable counts on product labels                                                                                                                                                                                 |

Review: [Harguindeguy and Fissore 2020, Drying Technology](https://iris.polito.it/retrieve/e384c431-f30b-d4b2-e053-9f05fe0a1d67/94_DT_2020_vol38.pdf).
Folate and vitamin K retention in dried spinach or kale is not established.

## Storage

Losses continue after drying, and moisture drives them. Freeze-dried raspberries
kept at 23 °C for a year lost 27–32% of anthocyanins when very dry (water
activity 0.05–0.07) and 78–89% at water activity 0.11–0.43
([Syamaladevi 2012](https://pubmed.ncbi.nlm.nih.gov/22417493/)). Freeze-dried wild
blueberry powder held its anthocyanins for 130 days at 25 °C, and 4 °C storage
preserved it best
([Fracassetti 2013](https://air.unimi.it/retrieve/handle/2434/224588/1032025/Fracassetti%20et%20al.,%20post-print%20JAFC.pdf)).
Keep powders sealed, dry and cool according to package instructions. If cold storage is specified, avoid exposing cold powder to humid air and condensation.

## Health effects

- Much of the clinical evidence for berries was produced with freeze-dried
  powder, so the powder form is the tested form. See
  [[health/nutrition/ingredients/fruits/blueberries|Blueberries]].
- Structure is lost. Solid fruit is more filling than puréed fruit or juice
  ([Flood-Obbagy 2009](https://pubmed.ncbi.nlm.nih.gov/19110020/)). Blended whole
  fruit gave a lower glucose peak than chewed fruit in one trial
  ([Crummett 2022](https://mdpi.com/2072-6643/14/21/4565)). These cited studies did not test rehydrated fruit powder.
- Fresh produce in a smoothie is already blended, so swapping in powder changes
  nutrient retention and price more than it changes structure.

## Food safety and supplier checks

- Freezing and freeze-drying do not reliably kill pathogens. Follow frozen-product cooking instructions and choose powders intended for direct consumption. [University of Minnesota Extension: freeze-drying](https://extension.umn.edu/food/preparing/cooking-at-home/food-preservation/freeze-drying).
- Wash produce under running water unless labeled prewashed and ready to eat. Refrigerate prepared smoothies promptly; freeze large batches in freezer-safe containers and thaw in the refrigerator.
- For powders, check the edible plant part or mushroom species, drying method, carriers, lot identity and storage instructions. Prefer lot-specific laboratory results for relevant pathogens and contaminants over generic quality claims. Contaminant exposure in micrograms/day equals concentration in mg/kg × grams consumed/day.
- For smoothie substitutions, use the Base's dry-matter comparison, test a small batch for flavor and texture, and recalculate nutrient contributions only with compatible composition data. See [[health/nutrition/smoothies/h-n-smoothies-reducing-friction|Reducing Friction]].
