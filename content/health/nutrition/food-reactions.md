---
title: Food reactions
type: guide
tags:
  - nutrition
  - smoothies
---

Compare the same ingredient across five questions. For example, sesame is a US
major allergen and a seed allowed on Modified AIP. An apple can appear under
both birch pollen and digestive triggers for entirely different reasons.

**A blank cell means no finding has been entered.** The table covers selected
associations. A case report establishes that a reaction occurred in someone.
It cannot tell you the chance of a reaction in another person.

![[health/nutrition/ingredients/Ingredients.base#Food reactions]]

## Reading the columns

- **US major allergen source** identifies the named food or its base ingredient
  under the [FDA categories](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know). Check the actual package for other
  ingredients and cross-contact. The [current tree nut list](https://www.fda.gov/food/food-allergensgluten-free-guidance-documents-regulatory-information/frequently-asked-questions-food-allergen-labeling-guidance-industry)
  omits coconut and chestnut.
- **Allergy evidence** distinguishes reports from population estimates. The
  sesame survey estimated convincing allergy in 0.23% of US children and adults
  using symptoms reported in a survey. This figure does not estimate personal
  risk. Alpha-gal entries apply specifically to people with alpha-gal syndrome.
- **Cross-reactivity or linked allergy** includes pollen-food associations,
  especially with raw produce, and pairs of nuts that can cause reactions in
  the same person. An association alone does not establish a second allergy.
- **Digestive considerations** describe fermentable carbohydrates (FODMAPs)
  and examples from Monash. GOS means galacto-oligosaccharides. Portion,
  preparation and the combined serving matter. A lower FODMAP example can still
  cause an allergic reaction. The tofu entry refers to firm tofu, cheese to
  cheddar and peppers to red bell peppers. A pure ingredient and a blend with
  added inulin can differ.
- **Specific immune conditions** separates gluten in celiac disease from wheat
  allergy. Oats have a separate cross-contact entry. FPIES (food protein-induced
  enterocolitis syndrome) is a non-IgE food allergy, described here mainly in
  infants and children. These are condition-specific findings. An AIP exclusion
  by itself provides no evidence that an ingredient triggers an autoimmune flare.

For suspected allergy, see the [AAAAI guide to food allergy](https://www.aaaai.org/tools-for-the-public/conditions-library/allergies/food-allergy-ttr).
Previous reactions require individual assessment. Neither an ingredient list nor
an IgG panel can diagnose food allergy.

## Antinutrients and digestive tolerance

| Component | Food examples | When it matters | Preparation or clinical context |
| --- | --- | --- | --- |
| Oxalate | Spinach, Swiss chard, rhubarb stalk | Can bind calcium; high urinary oxalate matters for some calcium-oxalate stone formers | Boiling and discarding water can remove soluble oxalate; dietary calcium consumed with meals binds some oxalate in the gut |
| Phytate | Whole grains, legumes, seeds | Can reduce iron and zinc absorption, especially when diets are marginal in these minerals | Fermentation, germination and some soaking processes reduce phytate to varying degrees; not a universal reason to avoid these foods |
| Lectins | Raw or improperly cooked kidney beans | Phytohaemagglutinin can cause acute gastrointestinal illness | Cook dried beans according to food-safety guidance; properly processed canned beans are cooked |
| Glucosinolate breakdown products | Cabbage and other crucifers | Very high raw intake with iodine deficiency is a greater thyroid concern than ordinary food portions | Cooking lowers plant enzyme activity; available evidence does not support routine avoidance of crucifers for thyroid health |
| FODMAPs | Fructans in onions; GOS in pulses; lactose in milk; polyols in some fruit | Can trigger gas, pain or altered stools in people with IBS | Portion and processing matter; a low-FODMAP diet is a short trial followed by reintroduction and personalization, preferably with a dietitian |
| Histamine and other biogenic amines | Some aged and fermented foods; improperly stored fish can cause histamine poisoning | Food poisoning is distinct from suspected chronic histamine intolerance; symptoms have many possible causes | Histamine amounts depend on processing and storage. Clinical guidelines find insufficient evidence for a reliable stand-alone diagnostic test for histamine intolerance |

Sources: [NIDDK: Diet and IBS](https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/eating-diet-nutrition); [National Kidney Foundation](https://www.kidney.org/kidney-topics/kidney-stones-diet-and-prevention); [FDA: Natural toxins in food](https://www.fda.gov/food/chemical-contaminants-pesticides/natural-toxins-food); [review of antinutrients](https://pmc.ncbi.nlm.nih.gov/articles/PMC7600777/); [systematic review of Brassica and thyroid function](https://pmc.ncbi.nlm.nih.gov/articles/PMC11012840/); [clinical guideline on suspected reactions to ingested histamine](https://pubmed.ncbi.nlm.nih.gov/34651098/).

Food allergy, celiac disease, enzyme deficiencies and IBS are different conditions. Food-specific IgG panels are not valid tests for food intolerance; IgG can reflect normal exposure ([AAAAI: IgG testing](https://www.aaaai.org/tools-for-the-public/conditions-library/allergies/igg-food-test)). A symptom diary and clinically appropriate testing can help distinguish them. Do not undertake home reintroduction of a suspected serious allergen or stop eating gluten before celiac testing without clinical guidance.

## Property values and sources

The [nutrition methodology](nutrition-methodology.md) describes how to update
the `food_reactions` list. Each row below gives the exact value and the evidence
behind it. For a blend, check whether a finding applies to the product's actual form.

| Value | Source |
| --- | --- |
| `Allergy: Alpha-gal if mammalian` | [CDC](https://www.cdc.gov/alpha-gal-syndrome/data-research/products-containing-alpha-gal/index.html) |
| `Allergy: Alpha-gal in mammalian meat` | [CDC](https://www.cdc.gov/alpha-gal-syndrome/data-research/products-containing-alpha-gal/index.html) |
| `Allergy: Amaranth flour case report` | [Amaranth](https://pubmed.ncbi.nlm.nih.gov/23517398/) |
| `Allergy: Buckwheat allergy including anaphylaxis` | [Buckwheat](https://pubmed.ncbi.nlm.nih.gov/33806876/) |
| `Allergy: Hemp seed case report` | [Hemp](https://pubmed.ncbi.nlm.nih.gov/12847507/) |
| `Allergy: Kidney bean case report` | [Kidney](https://pubmed.ncbi.nlm.nih.gov/20804466/) |
| `Allergy: Legume reactions reported` | [Legumes](https://pmc.ncbi.nlm.nih.gov/articles/PMC11364600/) |
| `Allergy: Limited case reports` | [Chia](https://pmc.ncbi.nlm.nih.gov/articles/PMC13610422/) |
| `Allergy: Possible alpha-gal in dairy` | [CDC](https://www.cdc.gov/alpha-gal-syndrome/data-research/products-containing-alpha-gal/index.html) |
| `Allergy: Quinoa case report` | [Quinoa](https://pubmed.ncbi.nlm.nih.gov/19220209/) |
| `Allergy: Seed reactions reported` | [Seeds](https://pubmed.ncbi.nlm.nih.gov/38449016/) |
| `Allergy: US population survey` | [Sesame](https://pubmed.ncbi.nlm.nih.gov/31373655/) |
| `Cross: Birch pollen` | [Pollen](https://www.aaaai.org/Aaaai/media/Media-Library-PDFs/Tools%20for%20the%20Public/Conditions%20Library/Library%20-%20Allergies/OAS-table_revised.pdf) |
| `Cross: Cashew and pistachio` | [FARE](https://www.foodallergy.org/living-food-allergies/food-allergy-essentials/common-allergens/tree-nut) |
| `Cross: Grass pollen` | [Pollen](https://www.aaaai.org/Aaaai/media/Media-Library-PDFs/Tools%20for%20the%20Public/Conditions%20Library/Library%20-%20Allergies/OAS-table_revised.pdf) |
| `Cross: Mugwort pollen` | [Pollen](https://www.aaaai.org/Aaaai/media/Media-Library-PDFs/Tools%20for%20the%20Public/Conditions%20Library/Library%20-%20Allergies/OAS-table_revised.pdf) |
| `Cross: Ragweed pollen` | [Pollen](https://www.aaaai.org/Aaaai/media/Media-Library-PDFs/Tools%20for%20the%20Public/Conditions%20Library/Library%20-%20Allergies/OAS-table_revised.pdf) |
| `Cross: Walnut and pecan` | [FARE](https://www.foodallergy.org/living-food-allergies/food-allergy-essentials/common-allergens/tree-nut) |
| `Digestive: Excess fructose` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Fructans` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Fructans and GOS` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: GOS in pulses` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: GOS varies with canning and draining` | [Pulses](https://www.monashfodmap.com/about-fodmap-and-ibs/frequently-asked-questions/) |
| `Digestive: Higher FODMAP example` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Higher FODMAP if whole-bean` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Higher FODMAP in some breads` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Lactose` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Low lactose in butter or hard cheese` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Lower FODMAP example` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Mannitol` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Digestive: Polyol` | [Polyols](https://www.monashfodmap.com/blog/update-label-reading/) |
| `Digestive: Sorbitol` | [Monash](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) |
| `Immune: Celiac disease (check gluten cross-contact)` | [Celiac](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/eating-diet-nutrition) |
| `Immune: Celiac disease (gluten)` | [Celiac](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/eating-diet-nutrition) |
| `Immune: FPIES (primarily pediatric)` | [FPIES](https://www.aaaai.org/Aaaai/media/MediaLibrary/PDF%20Documents/Practice%20and%20Parameters/April-2017-Guidelines-FPIES-Diagnosis-Management.pdf) |
| `US: Crustacean shellfish` | [FDA](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) |
| `US: Egg` | [FDA](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) |
| `US: Fish` | [FDA](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) |
| `US: Milk` | [FDA](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) |
| `US: Peanut` | [FDA](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) |
| `US: Sesame` | [FDA](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) |
| `US: Soy` | [FDA](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) |
| `US: Tree nut` | [Tree](https://www.fda.gov/food/food-allergensgluten-free-guidance-documents-regulatory-information/frequently-asked-questions-food-allergen-labeling-guidance-industry) |
| `US: Wheat` | [FDA](https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know) |
