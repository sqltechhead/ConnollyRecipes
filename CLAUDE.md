# CLAUDE.md

Project-specific rules and conventions for working on Connolly Recipes.

## Documentation Formatting

| Format | When to use |
|--------|-------------|
| Table | Any structured data with two or more columns — tech stacks, option comparisons, labelled lists |
| Numbered list | Ordered steps where sequence matters — workflows, how-to guides, processes |
| Bullet points | Unordered items that don't fit a table — tips, constraints, feature lists |

Never use bullet points for sequential steps. Never use numbered lists for unordered items.

## Build Commands

`npm run build` fails in WSL due to UNC path issues. Always use:

```bash
# Build
~/.local/bin/mise exec -- /home/connollyd/projects/recipes/node_modules/.bin/astro build

# Dev server
~/.local/bin/mise exec -- /home/connollyd/projects/recipes/node_modules/.bin/astro dev --host
```

## Astro / View Transitions

All page-level scripts must be wrapped in `astro:page-load` — not top-level module execution — so they reinitialise correctly after View Transitions navigation:

```ts
document.addEventListener('astro:page-load', () => {
  // all init logic here
});
```

The header, progress bar and timer dock use `transition:persist` and must not be re-mounted on navigation. Because the header is persisted, `BaseLayout` refreshes its active-link states on every `astro:page-load`.

## Base URL

`base` is `/` — the site is served from the root of `connollyrecipes.co.uk`. Internal links in markdown use `/recipes/{category}/{slug}` with no prefix. In templates, always derive the base from `import.meta.env.BASE_URL`:

```ts
const rawBase = import.meta.env.BASE_URL;
const base = rawBase.endsWith('/') ? rawBase : rawBase + '/';
```

## Recipe Content

### Frontmatter schema

```yaml
title: "Recipe Title"
date: YYYY-MM-DD
category: smoking        # smoking | cakes | traybakes | breads | cooking | rubs | sauces
tags: ["Tag1"]           # optional
servings: 4
prepTime: "30 mins"      # optional
cookTime: "2 hours"      # optional
image: assets/images/filename.jpg  # required — see "Photos"
description: "One sentence shown on the recipe card."
plan:                    # optional — enables the eat-at planner
  - label: "Rub the meat"
    when: "Night before" # fixed label instead of a time
  - label: "On the smoker"
    before: 330          # minutes before eating
tin: "8in round"         # optional — tin converter; otherwise detected from the method text
pairs: ["rubs/brisketrub"] # optional — extra "Pairs with" links (slugs)
wood: ["Oak"]            # optional — overrides the wood suggested from the meat
```

### Markdown conventions

- Ingredient lists use `- [ ]` task-list checkboxes (rendered as interactive checkboxes)
- Sub-sections within ingredients use `###` headings between `## Ingredients` and `## Method`
- Internal links use `/recipes/{category}/{slug}` — the remark plugin no longer prefixes these
- Images go in `public/assets/images/`

### Photos

Every recipe must have a photo. Do not open a PR for a new recipe without one.

- If no photo has been supplied, ask for it before opening the PR
- Use a real photo of the finished dish, not a stock image, a generated image or one taken from another site
- Save it in `public/assets/images/` and set `image:` in the frontmatter
- Use landscape, ideally 4:3, with the food in the middle: recipe pages crop to 16:9 and cards to 4:3
- Strip location metadata before committing, as the repo is public
- Some older recipes have no photo yet; add one when updating them if it is available

### What reads the Markdown

| Feature | Reads | Where |
|---------|-------|-------|
| Pantry, week planner, shopping-list aisles | Lines under `## Ingredients` | `src/lib/recipes.ts` (`ingredientLines`), `src/lib/pantry.ts` (vocabulary + aisles) |
| Tap-to-start timers | Durations in `## Method` steps ("3 hours", "25-30 minutes") | `src/scripts/timers.ts` |
| Tin converter | `tin:` or a tin mentioned in the method | `parseTin` in `src/lib/recipes.ts` |
| Pairs with | `pairs:`, links between recipes, and the meat named in the title | `pairsFor` in `src/lib/recipes.ts` |
| "Cookable" (shown in pantry, week, What's for tea?) | Has both `## Ingredients` and `## Method` | `isCookable` |

When an ingredient isn't recognised by the pantry, add a pattern to `VOCAB` in `src/lib/pantry.ts` (more specific phrases first).

### Servings scaler

The client-side scaler collects all `ul` elements between `## Ingredients` and the next `## Method` h2, walking siblings to handle sub-sectioned recipes. It scales text nodes using fraction symbols (½ ¼ etc.) and integrates with the unit converter and the tin converter (the multiplier is servings × tin) — always call the unified `render()` function rather than updating text nodes directly. Ingredient text is wrapped in `.ing-text` spans before the scaler collects nodes, so the scribble strike-through works.

## localStorage Keys

| Key | Type | Purpose |
|-----|------|---------|
| `theme` | `'dark' \| 'light'` | Dark mode preference |
| `fav-recipes` | `string[]` | Slugs of favourited recipes |
| `ratings` | `Record<string, number>` | Star ratings keyed by slug (1–5) |
| `units` | `'imperial' \| 'metric'` | Unit converter preference |
| `shopping-list` | `ShoppingItem[]` | Shopping list items |
| `shopping-group` | `'aisle' \| 'recipe'` | How the shopping list is grouped |
| `cook-log` | `Record<string, { made: string[]; notes: string }>` | "Made it" dates (ISO) and notes, keyed by slug |
| `week-plan` | `Record<'mon'…'sun', string[]>` | Recipe slugs planned for each day |
| `pantry` | `string[]` | Pantry vocabulary keys ticked as "in the cupboard" |
| `pantry-staples` | `'on' \| 'off'` | Whether salt, pepper, oil and water count as owned |
| `timers` | `Timer[]` | Running timers with end timestamps, so they survive navigation and reloads |

Read and write these through `src/scripts/store.ts` (`read`/`write` never throw).

## Design: sticker book

| Token | Use |
|-------|-----|
| `--paper`, `--card`, `--ink`, `--line` | CSS variables in `global.css`; Tailwind colours `paper`, `card`, `ink`, `ink2`, `muted`, `line`, `soft` map to them, so dark mode is one class |
| Category colours | `smoking` #ff6b35, `cakes` #ff8fb8, `traybakes` #ffb347, `breads` #f2c46d, `cooking` #6fa8ff, `rubs` #e6452e, `sauces` #7cc67a — always with dark ink text on them |
| Components | `.index-card`, `.tape`, `.price-tag`, `.btn`, `.chip`, `.field`, `.sticker` in `global.css` |
| Stickers | `stickerSvg()` / `<Sticker>` from `src/lib/categories.ts`; add a body there for any new category |
| Type | Fraunces Variable with `SOFT 100, WONK 1` for headings; Nunito for body |

Light is the default theme; `.dark` ("after hours") is opt-in and stored as `theme: 'dark'`. Motion respects `prefers-reduced-motion`.

## Branching & PRs

See [wiki/Branching-Conventions.md](wiki/Branching-Conventions.md) and [wiki/PR-Process.md](wiki/PR-Process.md).

Branch format: `type/short-description` — types are `recipe/`, `feature/`, `fix/`, `style/`, `chore/`.
