---
title: Autoimmune Protocol Diet
tags:
  - relationships
  - autoimmune
---

# Ingredient AIP views

Food sections with ingredient notes use filtered Base tables. Food lists without
ingredient notes remain below.

The **Category** column (`aip_food_groups`) uses published AIP food-list categories, with related vegetable
and fruit sections combined for the existing views. Mushrooms, nuts and seeds
have separate groups. Products can belong to multiple groups, such as Non-Dairy
and the nut, seed or legume they derive from.
Original source placements remain recorded in the ingredient notes. Current
source matches and product-form limits are documented in the research ledger.
Group membership does not determine Core or Modified AIP status; the separate
status fields describe the named food or formulation.

The AIP views use `aip_core_status` and `aip_modified_status`, with any recorded
reintroduction stage included in the status value. Existing reviewed
assessments take precedence. Earlier classifications carried into these fields
remain marked `aip_review_status: pending` until reviewed against Core guidance;
they are not included in the reviewed-only views. Modified assessments remain
separate and are not inferred from Core classifications.

The shared elimination and reintroduction references are recorded in
[[health/nutrition/nutrition-methodology#Reviewed dates and protocol fields|nutrition methodology]].
Existing ingredient caveats still apply, including preparation and processing.
A `reintroduction` value without a stage number means none was recorded.

- `allowed`: allowed during elimination; included in the elimination view.
- `reintroduction - 1` through `reintroduction - 4`: excluded during elimination,
  with the recorded stage included in the value. Lower stages come earlier in
  the recorded reintroduction order. `reintroduction` alone leaves the stage unspecified.
- `excluded`: listed under Forbidden without a documented reintroduction stage.
- `unknown`: no recorded classification, or an explicitly uncertain assessment.
  Absence from the food list does not establish that an ingredient is allowed.

## Elimination phase

![[health/nutrition/ingredients/Ingredients.base#AIP Elimination]]

## Reintroductions

![[health/nutrition/ingredients/Ingredients.base#AIP Reintroductions]]

## Excluded without a recorded stage

![[health/nutrition/ingredients/Ingredients.base#AIP Excluded]]

## Unknown or uncertain

![[health/nutrition/ingredients/Ingredients.base#AIP Unknown]]


## Reviewed Core and Modified assessments

The reviewed fields describe the named reference food or product. `unknown` is
not an allowance, and a reintroduction stage is not evidence of personal tolerance.
Approved corrections are reflected above. Source details are recorded in each ingredient note and the research ledger.

![[health/nutrition/ingredients/Ingredients.base#Current Protocol Review]]

![[health/nutrition/ingredients/Ingredients.base#Core Elimination Reviewed]]

![[health/nutrition/ingredients/Ingredients.base#Modified Elimination Reviewed]]

![[health/nutrition/ingredients/Ingredients.base#Core Reintroductions Reviewed]]

![[health/nutrition/ingredients/Ingredients.base#Modified Reintroductions Reviewed]]

# Food groups

These tables include allowed, reintroduction, excluded and unknown ingredients.
Use the Core and Modified AIP columns to check each ingredient's status.

## Protein
- needs to be minimally processed.
- Beef
- Bison
- Bone Broth
- Gelatin Powder
	- Note: this is not a complete protein.
- Poultry
	- Chicken
	- Duck
	- Turkey
- Fish
- Lamb
- Pork
- Shellfish
	- Shrimp
- Venison

![[health/nutrition/ingredients/Ingredients.base#Protein]]
## Vegetables
![[health/nutrition/ingredients/Ingredients.base#Vegetables]]
## Mushrooms
![[health/nutrition/ingredients/Ingredients.base#Mushrooms]]
## Fruits
![[health/nutrition/ingredients/Ingredients.base#Fruits]]
## Fats
![[health/nutrition/ingredients/Ingredients.base#Fats]]
## Herbs & Spices
![[health/nutrition/ingredients/Ingredients.base#Herbs & Spices]]
## Flours
- Cassava
- Tigernut
- Coconut
- Arrowroot Starch
- Plantain
## Non-Dairy
![[health/nutrition/ingredients/Ingredients.base#Non-Dairy]]
## Sweeteners
![[health/nutrition/ingredients/Ingredients.base#Sweeteners]]
## Fermented / Pro-biotic Rich
- Kombucha
- Sauerkraut
- Pickles
- Coconut Kefir
- Probiotic Supplements
## Vinegars
![[health/nutrition/ingredients/Ingredients.base#Vinegars]]

## Nightshades
![[health/nutrition/ingredients/Ingredients.base#Nightshades]]

## Grains and Pseudo-Grains
![[health/nutrition/ingredients/Ingredients.base#Grains and Pseudo-Grains]]

## Legumes
![[health/nutrition/ingredients/Ingredients.base#Legumes]]

## Dairy
![[health/nutrition/ingredients/Ingredients.base#Dairy]]

## Eggs
![[health/nutrition/ingredients/Ingredients.base#Eggs]]

## Processed Foods

## Refined Vegetable Oils
![[health/nutrition/ingredients/Ingredients.base#Refined Vegetable Oils]]

## Nuts
- Due to lectins and phytic acid

![[health/nutrition/ingredients/Ingredients.base#Nuts]]

## Seeds
- Due to lectins and phytic acid

![[health/nutrition/ingredients/Ingredients.base#Seeds]]

## Spices
![[health/nutrition/ingredients/Ingredients.base#Spices]]

## Food Additives
- Trans Fats
- Food Coloring
- Emulsifiers
- Thickeners

## Algae
![[health/nutrition/ingredients/Ingredients.base#Algae]]

## Artificial Sweeteners
![[health/nutrition/ingredients/Ingredients.base#Artificial Sweeteners]]

## Beverages
- Alcohol
- Caffeine

# Forbidden
One initially avoids eating any forbidden foods. After a period of time on the strict elimination AIP one can begin to introduce foods one by one. There are four stages that one is meant to introduce - starting with Stage 1 and moving on up through Stage 4. The idea being that the items in Stage 1 are less likely to be the cause of issues than those in higher stages.

# Bibliography
- Khuram Shahzad. [AIP Food List (2025): Eat This, Not That. Autoimmune Medics.](https://autoimmunemedics.com/aip-food-list/) 7/10/25.
- Alina Petre. [AIP (Autoimmune Protocol) Diet: A Beginner's Guide.  Healthline.](https://www.healthline.com/nutrition/aip-diet-autoimmune-protocol-diet#bottom-line) 5/30/23.
- Michelle Hoover. [AIP Diet Food List. Unbound Wellness.](https://unboundwellness.com/aip-diet-food-list-with-a-free-printable-pdf/) 10/10/23.
- Chelsea Turner. [The AIP Diet: Complete Guide. Chelsea Turner Wellness.](https://chelseaturnerwellness.com/aip-diet-complete-guide-with-free-food-list/) 8/6/20.
- Sara Bianchetti. [Complete AIP Food List: Foods You Should Be Eating. People's Choice Beef Jerky.](https://peopleschoicebeefjerky.com/blogs/news/aip-foods-list) 9/23/24.
- Mickey Trescott. [How to Reintroduce Food on AIP: The Definitive Guide. Autoimmune Wellness.](https://autoimmunewellness.com/how-to-reintroduce-food-on-aip-the-definitive-guide/) 7/16/18.
- Sarah Ballantyne. [The Reintroduction Phase of the AIP. The Paleo Mom.](https://www.thepaleomom.com/reintroducing-foods-after-following-the-autoimmune-protocol/) 7/29/21.
- Arika. [Guide to AIP Reintroductions PLUS Printable Worksheets. Food Courage.](https://foodcourage.com/guide-to-aip-reintroductions-plus-printable-worksheets/#google_vignette) 3/13/22.
