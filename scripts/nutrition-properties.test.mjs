import assert from "node:assert/strict"
import fs from "node:fs"
import test from "node:test"
import YAML from "yaml"
import { evaluate } from "@quartz-community/bases-page/compiler"
import {
  checkNoteHygiene,
  checkNutrientBasis,
  supplementarySourceUrl,
} from "./nutrition-properties.mjs"

const base = YAML.parse(
  fs.readFileSync("content/health/nutrition/nutrients/Nutrients.base", "utf8"),
)

test("iodine database citations link to the specialist dataset rather than a FoodData Central record", () => {
  for (const label of [
    "FDA added sugars: plain food",
    "FDA added sugars: single-ingredient sweetener",
    "USDA/FDA/NIH iodine R4, DB 71",
    "USDA 170554",
    "AFCD F008209",
    "COFID 14-384",
  ]) {
    const context = {
      note: {},
      self: { nutrition_source: "https://example.com/primary" },
      file: {},
      formula: { source_label: label },
    }
    assert.equal(evaluate(base.formulas.source_url, context), supplementarySourceUrl(label))
  }
})

test("serving-label values cannot be stored as per-100-g measurements", () => {
  const invalid = {
    nutrition_serving_ml: 240,
    energy_kcal_100g: 60,
  }
  assert.throws(() => checkNutrientBasis(invalid, "hemp-milk"), /nutrition_basis_g: 100/)
  const serving = { ...invalid, energy_kcal_serving: 60 }
  delete serving.energy_kcal_100g
  assert.doesNotThrow(() => checkNutrientBasis(serving, "hemp-milk"))
  const definition = { nutrient_property: "energy_kcal" }
  const context = {
    note: definition,
    self: {
      ...serving,
      file: {
        path: "hemp-milk.md",
        name: "hemp-milk",
        basename: "hemp-milk",
        folder: "",
        ext: "md",
        tags: [],
        links: [],
        properties: serving,
      },
    },
    file: {},
    formula: { per_serving_raw: 60 },
  }
  assert.equal(
    evaluate(base.views.find((view) => view.name === "Serving Only").filters.and[0], context),
    true,
  )
  assert.equal(
    evaluate(base.views.find((view) => view.name === "Per 100 g").filters.and[0], context),
    false,
  )
  assert.equal(evaluate(base.formulas.per_serving, context), 60)
})

test("all embedded value columns round long decimals while retaining zeros and qualifiers", () => {
  for (const [formula, basis] of [
    ["per_100g", "_100g"],
    ["per_serving", "_serving"],
  ]) {
    for (const [value, qualifier, expected] of [
      [66.66666666666667, undefined, 66.67],
      [16.666666666666668, undefined, 16.67],
      [0.05456, undefined, 0.05456],
      [0.00009, undefined, 0.00009],
      [0.00000123456789, undefined, 0.000001235],
      [0.00000000123456789, undefined, 0.00000000123456789],
      [0, undefined, 0],
      [null, "<33.33", "<33.33"],
      [null, "Trace (CoFID)", "Trace (CoFID)"],
      [null, "Not reported", "Not reported"],
    ]) {
      const key = `protein_g${basis}`
      const properties = { [key]: value }
      if (qualifier !== undefined) properties[key + "_qualifier"] = qualifier
      const context = {
        note: { nutrient_property: "protein_g" },
        self: {
          ...properties,
          file: {
            path: "test.md",
            name: "test",
            basename: "test",
            folder: "",
            ext: "md",
            tags: [],
            links: [],
            properties,
          },
        },
        file: {},
        formula: {},
      }
      context.formula.per_serving_explicit = evaluate(base.formulas.per_serving_explicit, context)
      context.formula.serving_override_stale = evaluate(
        base.formulas.serving_override_stale,
        context,
      )
      context.formula[formula + "_raw"] = evaluate(base.formulas[formula + "_raw"], context)
      assert.equal(evaluate(base.formulas[formula], context), expected, `${formula}: ${value}`)
      assert.equal(properties[key], value, "Rendering must preserve the stored value")
    }
  }
})

test("both Bases calculate serving values and honor explicit overrides", () => {
  const comparison = YAML.parse(
    fs.readFileSync("content/health/nutrition/ingredients/Ingredients.base", "utf8"),
  )
  for (const [overrides, expected] of [
    [{}, 114.1],
    [{ energy_kcal_serving: 114 }, 114],
    [{ energy_kcal_serving: 0 }, 0],
    [{ nutrition_serving_g: 496 }, 228.2],
    [{ nutrition_serving_g: 496, energy_kcal_serving: 114 }, "Check serving weight"],
    [{ nutrition_serving_g: 496, energy_kcal_serving: 0 }, "Check serving weight"],
    [{ nutrition_serving_override_g: null, energy_kcal_serving: 114 }, "Check serving weight"],
    [{ energy_kcal_serving: null, energy_kcal_serving_qualifier: "Trace (CoFID)" }, null],
    [{ energy_kcal_100g: null }, null],
    [{ nutrition_serving_g: null }, null],
    [{ nutrition_calculate_servings: false }, null],
  ]) {
    const note = {
      energy_kcal_100g: 46,
      nutrition_serving_g: 248,
      nutrition_serving_override_g: 248,
      nutrition_calculate_servings: true,
      ...overrides,
    }
    const file = {
      path: "apple-juice.md",
      name: "apple-juice",
      basename: "apple-juice",
      folder: "",
      ext: "md",
      tags: [],
      links: [],
      properties: note,
    }
    const context = { note, file, self: { ...note, file }, formula: {} }
    context.formula.serving_override_stale = evaluate(
      comparison.formulas.serving_override_stale,
      context,
    )
    context.formula.energy_kcal_serving_calculated = evaluate(
      comparison.formulas.energy_kcal_serving_calculated,
      context,
    )
    assert.equal(evaluate(comparison.formulas.energy_kcal_serving, context), expected)

    context.note = { nutrient_property: "energy_kcal" }
    context.formula.per_100g_raw = evaluate(base.formulas.per_100g_raw, context)
    context.formula.per_serving_explicit = evaluate(base.formulas.per_serving_explicit, context)
    context.formula.serving_override_stale = evaluate(base.formulas.serving_override_stale, context)
    context.formula.per_serving_raw = evaluate(base.formulas.per_serving_raw, context)
    assert.equal(
      evaluate(base.formulas.per_serving, context),
      note.energy_kcal_serving_qualifier ?? expected,
    )
  }
})

test("retired process properties and dated review sections are rejected", () => {
  const clean = "---\ntitle: Apples\n---\n\n## Nutrients\n\n## AIP notes\n"
  assert.doesNotThrow(() =>
    checkNoteHygiene(clean, { title: "Apples", nutrition_checked_on: "2026-12-05" }, "apples"),
  )
  assert.throws(
    () => checkNoteHygiene(clean, { iodine_ug_100g_source_url: "https://x" }, "apples"),
    /retired property/,
  )
  assert.throws(
    () => checkNoteHygiene(clean, { nutrition_reviewed_on: "2026-12-05" }, "apples"),
    /retired property/,
  )
  assert.throws(
    () => checkNoteHygiene(clean, { energy_atwater_general_kcal_100g: 61 }, "apples"),
    /retired property/,
  )
  assert.throws(
    () =>
      checkNoteHygiene(clean + "\n## Nutrition evidence review — December 5, 2026\n", {}, "apples"),
    /retired section/,
  )
  for (const heading of [
    "Source comparisons",
    "Recorded AIP assessment",
    "Consideration notes",
    "AIP source groups",
  ]) {
    assert.throws(
      () => checkNoteHygiene(clean + `\n## ${heading}\n`, {}, "apples"),
      /retired section/,
    )
  }
  assert.throws(
    () => checkNoteHygiene(clean, { nutrition_comparison_status: "unresolved" }, "apples"),
    /retired property/,
  )
  assert.throws(
    () => checkNoteHygiene(clean + "\n## Second look — March 2027\n", {}, "apples"),
    /dated review section/,
  )
  const bloated = Object.fromEntries(Array.from({ length: 31 }, (_, i) => [`k${i}`, i]))
  assert.throws(() => checkNoteHygiene(clean, bloated, "apples"), /non-nutrient frontmatter keys/)
})

test("ingredient reaction values have sources and render in separate Base columns", () => {
  const root = "content/health/nutrition"
  const ingredients = YAML.parse(fs.readFileSync(root + "/ingredients/Ingredients.base", "utf8"))
  const guide = fs.readFileSync(root + "/food-reactions.md", "utf8")
  const documented = new Set([...guide.matchAll(/^\| `([^`]+)` \| \[.+?\]\(https:\/\//gm)].map(m => m[1]))
  const view = ingredients.views.find(v => v.name === "Food reactions")
  const columns = ["US", "Allergy", "Cross", "Digestive", "Immune"]
  assert.ok(documented.size > 0)
  for (const path of fs.globSync(root + "/ingredients/**/*.md")) {
    const text = fs.readFileSync(path, "utf8")
    if (!text.startsWith("---\n")) continue
    const note = YAML.parse(text.split("---\n")[1])
    if (note.type !== "ingredient") continue
    const tags = note.food_reactions ?? []
    assert.ok(Array.isArray(tags), path)
    assert.equal(tags.length, new Set(tags).size, path)
    for (const tag of tags) {
      assert.ok(documented.has(tag), path + ": missing source for " + tag)
      assert.ok(columns.some(c => tag.startsWith(c + ": ")), path)
    }
    for (const column of columns) {
      const key = "reaction_" + column.toLowerCase()
      assert.ok(view.order.includes("formula." + key))
      const expected = tags.filter(t => t.startsWith(column + ": ")).map(t => t.slice(column.length + 2))
      const actual = evaluate(ingredients.formulas[key], { note, file: {}, formula: {} })
      assert.equal(actual, expected.join(", "), path + ": " + key)
    }
  }
})
