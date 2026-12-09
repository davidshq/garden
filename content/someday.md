---
title: Someday
draft: true
tags:
  - nutrition
---

Ideas for nutrition tracking that aren't scheduled yet.

## Already raised in notes but not structured

- **Oxalate**: [[health/nutrition/ingredients/vegetables/spinach|spinach]] has an
  open question with no source. Also high in kale, chard, beet greens, rhubarb,
  almonds and cocoa; several are batched into smoothies, so the load adds up.
- **Caffeine and theobromine**: `h-n-mushrooms.md` records caffeine as prose, and
  `h-n-aip.md` lists caffeine as excluded. No value is stored for
  [[health/nutrition/ingredients/coffee|coffee]],
  [[health/nutrition/ingredients/seeds/cocoa|cocoa]] or
  [[health/nutrition/ingredients/seeds/dark-chocolate|dark chocolate]].
- **Lectins and phytic acid**: `h-n-aip.md` gives these as the reason legumes and
  grains are excluded; the research ledger marks the claim as not independently
  reviewed.
- **Carotenoids (lutein, zeaxanthin, lycopene)**: quoted in the parsley and açaí
  notes. `vitamin_a_rae` counts only provitamin-A carotenoids, so these don't
  show up in it.

## Available in USDA records already cited

These have their own FoodData Central nutrient IDs, so the existing primary
records usually report them.

- **Linoleic acid (18:2, omega-6)**: ALA, EPA and DHA are tracked but not the
  omega-6 side, so there's no omega-6:omega-3 ratio. Matters most for walnuts,
  hemp, sunflower, safflower and canola.
- **Individual sugars (fructose, glucose, sucrose) and starch**: `sugars_g` alone
  can't show fructose load. Also feeds the FODMAP screen below.
- **Trans fat**: excluded in `h-n-aip.md`; relevant for butter, ghee, cheese and
  ice cream.
- **Beta-carotene, lutein + zeaxanthin, lycopene**: reported for most produce.
- **Vitamin K2 (MK-4)**: reported for eggs, egg yolks, butter, ghee and cheese;
  `vitamin_k_phylloquinone` covers K1 only.
- **Amino acids (at least leucine and tryptophan)**:
  [[health/nutrition/ingredients/collagen-peptides|collagen peptides]] are an
  incomplete protein with no tryptophan, which `protein_g` can't show.

## Too much rather than too little

Ingredient notes record intake values but have no place to flag tolerable upper
intake levels (ULs).

- [[health/nutrition/ingredients/nuts/brazil-nut|Brazil nut]] selenium: USDA lists
  280 µg/100 g and the comparison source lists 1917 µg/100 g (+585%). The adult UL
  is 400 µg/day, so a few nuts can matter.
- [[health/nutrition/ingredients/vegetables/seaweed|Seaweed]] iodine: currently
  `Not reported`; iodine varies widely by species and dried form.
- Decide whether ULs belong per nutrient (in `nutrients/`) or per ingredient.

## Heavy metals

Not available from food-composition databases; needs separate sources (e.g. FDA
Total Diet Study, Consumer Reports testing).

- Arsenic: [[health/nutrition/ingredients/grains/rice|rice]].
- Cadmium and lead: [[health/nutrition/ingredients/seeds/cocoa|cocoa]],
  [[health/nutrition/ingredients/seeds/dark-chocolate|dark chocolate]].
- Lead: [[health/nutrition/ingredients/spices/cinnamon|cinnamon]],
  [[health/nutrition/ingredients/spices/turmeric|turmeric]].
- Decide whether to track per ingredient or in a separate risk note.

## FODMAP

Not tracked anywhere yet. Commonly screened alongside AIP. Individual sugars
(fructose, glucose, sucrose) from USDA would cover part of it; fructans and
polyols need FODMAP-specific sources (e.g. Monash University).

## Histamine

Not tracked anywhere yet. Commonly screened alongside AIP. Needs
histamine-specific sources; values depend heavily on freshness, fermentation and
storage.

## Property budget

Ingredient notes allow 30 non-nutrient frontmatter keys and currently use 20–23.
Numeric properties ending in `_100g`/`_serving` don't count toward the limit;
categorical flags such as `fodmap_level` do.
