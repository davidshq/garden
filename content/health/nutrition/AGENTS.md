- Use walmart.com for checking prices on foods and drinks.
- When creating or updating ingredient notes, set `smoothie_status: candidate` if `aip_core_status: allowed` and `smoothie_status` is missing or empty. Preserve any existing nonempty smoothie status.

## Ingredient notes

- Shared rules live in `nutrition-methodology.md`. Do not repeat methodology, disclaimers or source-definition caveats inside ingredient notes.
- Include sourced, food-specific findings under `## Bioactives and other valuable components` when documenting components beyond standard nutrient totals; follow the evidence and food-form rules in `nutrition-methodology.md`.
- Ingredient notes hold data and food-specific findings only: the owner's notes, nutrient properties with `_100g_source` labels, the primary source identity, AIP status, prices, and condensed Source comparisons tables (matched food plus rows differing more than 20%). Process notes about how research was done belong in the commit message, not the note.
- Do not add dated review or evidence sections (`## Something — December 5, 2026`), and do not restate frontmatter properties such as `aip_core_status` in prose or tables; the Bases display them.
- Dates: when nutrient values are re-verified against their source, update `nutrition_checked_on`. When Core/Modified AIP status is re-checked, update `aip_reviewed_on`. Do not introduce new date or audit properties.
- Before finishing, run `node scripts/nutrition-properties.mjs` (also `npm run check:nutrition`, and the first step of `npm run check`). It rejects retired properties, retired section headings, dated review sections and notes with more than 30 non-nutrient frontmatter keys.
