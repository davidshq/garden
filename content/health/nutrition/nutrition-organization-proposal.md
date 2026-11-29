---
title: Nutrition Organization Proposal
draft: true
tags:
  - nutrition
---

# Proposal

Maintain shared ingredient information once, keep recipes easy to edit in Obsidian,
and use Bases to display the same notes in the vault and on the Quartz website.
Start with smoothies before extending the approach to other meals.

## Notes and properties

| Note type         | Contents                                                                                    | Suggested properties                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Ingredient        | Nutrition sources, preparation observations, dated product prices, and measured conversions | `type: ingredient`, `category`, `smoothie_status` (tried or candidate)                         |
| Recipe version    | Ingredient links, quantities, preparation state, instructions, and results                  | `type: recipe`, `recipe_group: smoothie`, `status` (current, experimental, historical), `date` |
| Batch preparation | Shopping, scaling, storage, and the workflow for preparing many smoothies                   | `type: guide`                                                                                  |

Ingredient notes belong in `nutrition/ingredients/` so other meals can reuse them.
Recipe quantities belong in each recipe's Markdown table, rather than in the
ingredient's properties. Record whether amounts refer to raw, cooked, frozen, or
pre-blended ingredients; distinguish weight from fluid volume and record added water.

## Bases and navigation

- **Ingredients Base:** filter ingredient notes; show category and smoothie status.
- **Recipes Base:** filter smoothie recipes; show status and date, with separate
  views for current, experimental, and historical versions.
- **Smoothie overview:** link to the current recipe and batch guide; embed the
  recipe views. Use links or section embeds for shared explanations.

Bases render through the enabled Quartz BasesPage plugin. Website results update
when the site rebuilds. Use native Bases rather than Dataview for published views.

## First implementation

1. Review the current, next, and next-next recipes together. Preserve differences
   and uncertainties; identify the current recipe rather than guessing.
2. Pilot shared notes for chia, spinach, and blueberries, moving reusable facts
   out of recipe prose. Keep dates, sources, and preparation distinctions.
3. Create the two Bases and a small recipe template. Replace copied tables for
   the same recipe version with one maintained ingredient table.
4. Give experiments descriptive or dated names. Preserve historical quantities
   and observations as snapshots, and retain aliases when renaming existing notes.
5. Check editing in Obsidian and published tables, links, and embeds in Quartz.

Defer automatic nutrition totals, costs, and shopping lists until quantities and
sources are consistent. Avoid a separate note for every recipe ingredient unless
the benefit of calculations justifies the extra editing work.

## Implementation

Implemented in the [[health/nutrition/smoothies/h-n-smoothies|smoothie overview]]:
three shared ingredient notes, Ingredients and Recipes Bases, a batch guide,
descriptive experiments with legacy aliases, dated historical snapshots, and
`templates/smoothie-recipe.md` (excluded from website publication). The original
current recipe remains current. Conflicting next-version records are separate
experiments; missing dates and preparation states remain explicit uncertainties.
