// Validate structured nutrients and the live Base views that display them.
// Check: node scripts/nutrition-properties.mjs
import fs from "node:fs"
import assert from "node:assert/strict"
import YAML from "yaml"
import {
  compile,
  evaluate,
  evaluateFilter,
  isErrorValue,
} from "@quartz-community/bases-page/compiler"

export const nutrients = [
  ["energy_kcal", "Energy (kcal)", "Calories"],
  ["protein_g", "Protein (g)", "Protein g"],
  ["carbohydrate_g", "Total carbohydrate, by difference (g)", "Carbohydrate by difference g"],
  ["fiber_g", "Dietary fiber (g)", "Fiber g"],
  ["sugars_g", "Total sugars (g)", "Total sugars g"],
  ["added_sugars_g", "Added sugars (g)", "Added sugars g"],
  ["fat_g", "Total fat (g)", "Total fat g"],
  ["saturated_fat_g", "Saturated fat (g)", "Saturated fat g"],
  ["monounsaturated_fat_g", "Monounsaturated fat (g)", "Monounsaturated fat g"],
  ["polyunsaturated_fat_g", "Polyunsaturated fat (g)", "Polyunsaturated fat g"],
  ["cholesterol_mg", "Cholesterol (mg)", "Cholesterol mg"],
  ["ala_g", "ALA (g)", "ALA g"],
  ["epa_g", "EPA (g)", "EPA g"],
  ["dha_g", "DHA (g)", "DHA g"],
  ["vitamin_a_rae_ug", "Vitamin A (µg RAE)", "Vitamin A µg RAE"],
  ["vitamin_c_mg", "Vitamin C (mg)", "Vitamin C mg"],
  ["vitamin_d_d2_d3_ug", "Vitamin D, D2 + D3 (µg)", "Vitamin D D2+D3 µg"],
  [
    "vitamin_e_alpha_tocopherol_mg",
    "Vitamin E, alpha-tocopherol (mg)",
    "Vitamin E alpha-tocopherol mg",
  ],
  ["vitamin_k_phylloquinone_ug", "Vitamin K, phylloquinone (µg)", "Vitamin K phylloquinone µg"],
  ["thiamin_b1_mg", "Thiamin/B1 (mg)", "Thiamin B1 mg"],
  ["riboflavin_b2_mg", "Riboflavin/B2 (mg)", "Riboflavin B2 mg"],
  ["niacin_b3_mg", "Niacin/B3 (mg)", "Niacin B3 mg"],
  ["pantothenic_acid_b5_mg", "Pantothenic acid/B5 (mg)", "Pantothenic acid B5 mg"],
  ["vitamin_b6_mg", "Vitamin B6 (mg)", "Vitamin B6 mg"],
  ["folate_dfe_ug", "Folate (µg DFE)", "Folate µg DFE"],
  ["vitamin_b12_ug", "Vitamin B12 (µg)", "Vitamin B12 µg"],
  ["choline_mg", "Choline (mg)", "Choline mg"],
  ...[
    "Calcium",
    "Iron",
    "Magnesium",
    "Phosphorus",
    "Potassium",
    "Sodium",
    "Zinc",
    "Copper",
    "Manganese",
  ].map((name) => [`${name.toLowerCase()}_mg`, `${name} (mg)`, `${name} mg`]),
  ["selenium_ug", "Selenium (µg)", "Selenium µg"],
  ["iodine_ug", "Iodine (µg)", "Iodine µg"],
  ["water_g", "Water (g)", "Water g"],
  [
    "energy_atwater_general_kcal",
    "Energy, Atwater general factors (kcal; alternative)",
    "Alternative Atwater general kcal",
  ],
  ["folate_total_ug", "Folate, total (µg; not DFE)", "Total folate µg (not DFE)"],
  ["carbohydrate_label_g", "Total carbohydrate, label (g)", "Label carbohydrate g"],
  [
    "carbohydrate_unspecified_g",
    "Total carbohydrate (g)",
    "Carbohydrate g (unspecified definition)",
  ],
  ["carbohydrate_uk_label_g", "Carbohydrate (g), UK label definition", "UK label carbohydrate g"],
  ["salt_label_g", "Salt (g), label", "Label salt g"],
  ["xylitol_g", "Xylitol, declared ingredient (g)", "Declared xylitol g"],
  ["mannitol_g", "Mannitol, declared ingredient (g)", "Declared mannitol g"],
  ["carbohydrate_cofid_g", "Carbohydrate, CoFID definition (g)", "CoFID carbohydrate g"],
  [
    "vitamin_a_re_ug",
    "Vitamin A, retinol equivalents (µg RE; not RAE)",
    "Vitamin A µg RE (not RAE)",
  ],
  ["vitamin_d_cofid_ug", "Vitamin D, CoFID total (µg)", "CoFID total vitamin D µg"],
  [
    "vitamin_e_equivalents_mg",
    "Vitamin E (mg alpha-tocopherol equivalents)",
    "Vitamin E equivalents mg",
  ],
  [
    "pantothenate_calcium_mg",
    "Pantothenate, calcium D-pantothenate basis (mg)",
    "Calcium D-pantothenate mg",
  ],
]

const definitionsFolder = "content/health/nutrition/nutrients"

export function displayValue(value) {
  if (value === null || value < 0.000001) return value
  const decimals = Math.max(0, 3 - Math.floor(Math.log10(value)))
  const scale = 10 ** decimals
  return Math.round(value * scale) / scale
}

export function checkEnergyLabels(note, file) {
  const method = note.nutrition_energy_method
  if (method === "Atwater specific factors" || method === "Atwater general factors") {
    assert.equal(
      note.energy_kcal_label,
      `Energy, ${method} (kcal)`,
      `${file}: primary energy label disagrees with the recorded energy method`,
    )
  }
  if (Object.hasOwn(note, "energy_atwater_general_kcal_100g")) {
    assert.equal(
      method,
      "Atwater specific factors",
      `${file}: alternative energy needs its own primary basis`,
    )
    assert.equal(
      note.energy_atwater_general_kcal_label ??
        "Energy, Atwater general factors (kcal; alternative)",
      "Energy, Atwater general factors (kcal; alternative)",
      `${file}: incorrect alternative energy label`,
    )
  }
}

export function checkNutrientBasis(note, file) {
  const prefixes = new Set([""])
  for (const key of Object.keys(note)) {
    const profile = key.match(/^(profile_.+_)nutrition_table_basis$/)
    if (profile) prefixes.add(profile[1])
  }
  for (const prefix of prefixes) {
    const hasPer100g = Object.keys(note).some(
      (key) =>
        key.endsWith("_100g") &&
        key.startsWith(prefix) &&
        (prefix !== "" || !key.startsWith("profile_")),
    )
    if (!hasPer100g) continue
    assert(
      note[prefix + "nutrition_table_basis"]?.startsWith("Per 100 g"),
      `${file}: per-100-g properties require an explicit per-100-g source basis`,
    )
    if (note.nutrition_basis_g !== undefined) {
      assert.equal(note.nutrition_basis_g, 100, `${file}: incompatible gram basis`)
    }
  }
}

export function check() {
  const base = YAML.parse(fs.readFileSync(`${definitionsFolder}/Nutrients.base`, "utf8"))
  const definitions = [...fs.globSync(`${definitionsFolder}/*.md`)].map((file) => {
    const text = fs.readFileSync(file, "utf8")
    return YAML.parse(text.match(/^---\n([\s\S]*?)\n---\n/)[1])
  })
  assert.equal(definitions.length, nutrients.length, "Missing nutrient row definitions")
  const names = new Set()
  for (const definition of definitions) {
    assert.equal(definition.type, "nutrient", "Row definition must be visible to the Base")
    assert(!names.has(definition.nutrient_property), "Duplicate nutrient definition")
    names.add(definition.nutrient_property)
    const index = nutrients.findIndex(([id]) => id === definition.nutrient_property)
    assert(index >= 0, "Unknown nutrient definition")
    assert.equal(definition.title, nutrients[index][1])
    assert.equal(definition.nutrient_order, index)
  }
  for (const expression of Object.values(base.formulas)) compile(expression)
  let notes = 0,
    rows = 0,
    cells = 0
  for (const file of fs.globSync("content/health/nutrition/ingredients/**/*.md")) {
    const text = fs.readFileSync(file, "utf8")
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/)
    if (!fm) continue
    const actual = YAML.parse(fm[1])
    checkEnergyLabels(actual, file)
    checkNutrientBasis(actual, file)
    const hasServingOverride = Object.entries(actual).some(
      ([key, value]) =>
        !key.startsWith("profile_") && key.endsWith("_serving") && typeof value === "number",
    )
    if (
      (actual.nutrition_calculate_servings === true && hasServingOverride) ||
      Object.hasOwn(actual, "nutrition_serving_override_g")
    ) {
      assert(
        Number.isFinite(actual.nutrition_serving_override_g) &&
          actual.nutrition_serving_override_g > 0 &&
          actual.nutrition_serving_override_g === actual.nutrition_serving_g,
        `${file}: review numeric serving overrides for the current serving weight`,
      )
    }
    if (actual.nutrition_calculate_servings === true) {
      assert(
        actual.nutrition_serving_g > 0 &&
          /\bcalculated\b/i.test(actual.nutrition_serving_description ?? "") &&
          !/label/i.test(
            [
              actual.nutrition_table_basis,
              actual.nutrition_serving_description,
              actual.nutrition_energy_method,
            ].join(" "),
          ),
        `${file}: serving calculations require a calculated profile and a serving mass`,
      )
    }
    const embeds = [
      ...text.matchAll(/!\[\[health\/nutrition\/nutrients\/Nutrients\.base#([^\]]+)\]\]/g),
    ]
    if (!embeds.length) {
      assert(
        !Object.keys(actual).some((key) => /_(100g|serving)$/.test(key)),
        `${file}: nutrient properties need a table embed`,
      )
      continue
    }
    notes++
    const section = text.split("## Nutrients\n")[1]?.split("\n## ")[0]
    assert(!/^\| Nutrient \|/m.test(section), `${file}: duplicate handwritten nutrient table`)
    const selfFile = {
      path: file.slice(8),
      name: file.split("/").pop(),
      basename: file.split("/").pop().slice(0, -3),
      folder: file.slice(8, file.lastIndexOf("/")),
      ext: "md",
      tags: [],
      links: [],
      properties: actual,
    }
    const self = { ...actual, file: selfFile, note: actual }
    const knownKeys = new Set()
    for (const [, viewName] of embeds) {
      const view = base.views.find((view) => view.name === viewName)
      assert(view, `${file}: unknown embedded view ${viewName}`)
      const prefix = viewName === "70% Cocoa" ? "profile_70_cocoa_" : ""
      const servingOnly = viewName === "Serving Only"
      const rowBasis = servingOnly ? "_serving" : "_100g"
      if (servingOnly) {
        assert(
          actual.nutrition_serving_g > 0 || actual.nutrition_serving_ml > 0,
          `${file}: serving-only profile needs a known serving quantity`,
        )
      }
      let tableRows = 0
      for (const definition of definitions) {
        const id = prefix + definition.nutrient_property
        const context = {
          note: definition,
          file: {
            path: "definition.md",
            name: "definition.md",
            basename: "definition",
            folder: definitionsFolder.slice(8),
            ext: "md",
            tags: [],
            links: [],
          },
          self,
          formula: {},
        }
        for (const name of [
          "per_100g_raw",
          "per_serving_explicit",
          "serving_override_stale",
          "per_serving_raw",
          "cocoa_100g_raw",
          "cocoa_serving_raw",
        ]) {
          context.formula[name] = evaluate(base.formulas[name], context)
        }
        const included = evaluateFilter(view.filters, context)
        assert.equal(included, Object.hasOwn(actual, id + rowBasis), `${file}: row filter ${id}`)
        if (!included) continue
        tableRows++
        rows++
        const bases = servingOnly
          ? ["_serving"]
          : ["_100g", ...(viewName === "Per 100 g" ? [] : ["_serving"])]
        for (const basis of bases) {
          const key = id + basis
          knownKeys.add(key)
          const derived =
            !Object.hasOwn(actual, key) &&
            !prefix &&
            !servingOnly &&
            basis === "_serving" &&
            actual.nutrition_calculate_servings === true &&
            typeof actual[id + "_100g"] === "number" &&
            actual[id + "_100g_qualifier"] == null &&
            actual[key + "_qualifier"] == null
          assert(derived || Object.hasOwn(actual, key), `${file}: missing ${key}`)
          const value = derived
              ? (actual[id + "_100g"] * actual.nutrition_serving_g) / 100
              : actual[key],
            qualifier = actual[key + "_qualifier"]
          if (value === null) {
            assert(
              typeof qualifier === "string" &&
                (qualifier === "Not reported" ||
                  qualifier === "Trace (CoFID)" ||
                  qualifier === "Not established from rounded serving" ||
                  /^<\d+(\.\d+)?$/.test(qualifier)),
              `${file}: missing/unknown qualifier ${key}`,
            )
          } else {
            assert(
              typeof value === "number" && Number.isFinite(value) && value >= 0,
              `${file}: invalid number ${key}`,
            )
            assert.equal(qualifier, undefined, `${file}: stale qualifier ${key}`)
          }
          const formula = prefix
            ? basis === "_100g"
              ? "cocoa_100g"
              : "cocoa_serving"
            : basis === "_100g"
              ? "per_100g"
              : "per_serving"
          assert.deepEqual(
            evaluate(base.formulas[formula], context),
            qualifier ?? displayValue(value),
            `${file}: rendered ${key}`,
          )
          cells++
        }
        const label = evaluate(base.formulas[prefix ? "cocoa_nutrient" : "nutrient"], context)
        assert.equal(label, actual[id + "_label"] ?? definition.title)
        const sourceKey = id + rowBasis + "_source"
        if (Object.hasOwn(actual, sourceKey)) {
          assert(actual[sourceKey], `${file}: blank supplementary source`)
          assert(
            /^https?:\/\//.test(actual[sourceKey + "_url"]),
            `${file}: missing supplementary URL`,
          )
        }
        const source = evaluate(
          base.formulas[prefix ? "cocoa_source" : servingOnly ? "serving_source" : "source"],
          context,
        )
        assert(!isErrorValue(source), `${file}: source formula error`)
        assert.equal(
          source.url,
          actual[sourceKey + "_url"] ?? actual[prefix ? prefix + "source" : "nutrition_source"],
        )
      }
      assert(tableRows >= 39, `${file}: incomplete row schema`)
    }
    for (const key of Object.keys(actual).filter((key) => /_(100g|serving)$/.test(key)))
      assert(knownKeys.has(key), `${file}: undisplayed nutrient ${key}`)
    for (const reference of [...text.matchAll(/\[\^([^\]]+)\]: /g)]) {
      assert(
        text.includes(`[^${reference[1]}]`) && text.indexOf(`[^${reference[1]}]`) < reference.index,
        `${file}: orphaned source footnote`,
      )
    }
  }
  console.log(
    `${notes} ingredient notes, ${rows} live nutrient rows, ${cells} value cells checked; no duplicate handwritten nutrient tables.`,
  )
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file:").href) check()
