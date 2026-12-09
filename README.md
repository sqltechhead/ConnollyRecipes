<div align="center">

<img src="public/assets/images/ConnollySmokehouse.png" alt="Connolly Smokehouse logo" width="180" />

# Connolly Recipes

**Low, slow & made at home.**<br/>
Family recipes from the Connolly kitchen and BBQ shack: smoking, baking and everyday cooking.

[![Deploy](https://github.com/sqltechhead/ConnollyRecipes/actions/workflows/deploy.yml/badge.svg)](https://github.com/sqltechhead/ConnollyRecipes/actions/workflows/deploy.yml)
[![Live site](https://img.shields.io/badge/live-connollyrecipes.co.uk-ff7a45?logo=firefoxbrowser&logoColor=white)](https://connollyrecipes.co.uk)
[![Astro](https://img.shields.io/badge/Astro-4-ff5d01?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
![Recipes](https://img.shields.io/badge/recipes-47-22301f)

[**Visit the site →**](https://connollyrecipes.co.uk)

</div>

<br/>

<p align="center">
  <img src="docs/screenshots/homepage.png" alt="Connolly Recipes homepage" width="72%" />
  &nbsp;
  <img src="docs/screenshots/cook-mode.png" alt="Full-screen cook mode on a phone" width="22%" />
</p>

---

## ✨ Features

| Feature | What it does |
|---------|--------------|
| 🔥 **Cook mode** | Full-screen, one step at a time. Timers are detected from the step text, the screen stays awake, and arrow keys move between steps |
| ⏰ **Eat-at planner** | Pick when you want to eat and smoking recipes work backwards through the smoke, the wrap and the rest |
| ⚖️ **Servings scaler** | Every ingredient amount rescales, with tidy fractions (½, ¼, ⅓) |
| 🌡️ **Unit converter** | Metric ↔ imperial for weights, volumes, lengths and temperatures |
| 🛒 **Shopping list** | Add a recipe's ingredients in one tap and tick them off in the shop |
| ❤️ **Favourites & ratings** | Heart recipes and rate them out of five, saved on your device |
| 🔍 **Instant search** | Filters all recipes as you type |
| 🎄 **Seasonal Christmas plan** | The Christmas cooking plan appears on the homepage in November and December |
| 🌙 **Dark & light themes** | Smokehouse dark by default, with a light theme one click away |
| 🌡️ **Smoking temps guide** | Target temperatures for common cuts at `/smoking-temps` |

<p align="center">
  <img src="docs/screenshots/recipe-page.png" alt="Brisket recipe page with the eat-at planner" width="80%" />
</p>

## 🍽️ The menu

| House | Category | Recipes | Highlights |
|-------|----------|:-------:|------------|
| 🔥 Smokehouse | `smoking` | 10 | Brisket, pulled pork, pork belly burnt ends, beef short ribs |
| 🔥 Smokehouse | `rubs` | 2 | Brisket rub, pork rub |
| 🔥 Smokehouse | `sauces` | 2 | Dr Pepper BBQ sauce, BBQ sauce |
| 🥐 Bakehouse | `cakes` | 12 | Christmas cake, lemon tart, Toy Story and Peppa Pig cakes |
| 🥐 Bakehouse | `breads` | 7 | Croissants, pain au chocolat, French baguette, brioche buns |
| 🥐 Bakehouse | `traybakes` | 3 | Cookie dough brownies, Kinder cookie slices |
| 🍳 Kitchen | `cooking` | 11 | Turkey, Yorkshire puddings, pigs in blankets, the Christmas plan |

## 🚀 Running locally

1. Install [mise](https://mise.jdx.dev/) to manage the Node version:

   ```bash
   curl https://mise.run | sh
   eval "$(mise activate bash)"   # or zsh
   ```

2. Install Node 22 and the dependencies:

   ```bash
   mise install
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev        # → http://localhost:4300
   ```

4. Build and preview the production site:

   ```bash
   npm run build      # outputs to dist/
   npm run preview
   ```

> [!NOTE]
> On WSL, `npm run build` can fail on UNC paths. Use the `mise exec` commands in [CLAUDE.md](CLAUDE.md#build-commands) instead.

## 📝 Adding a recipe

1. Create a branch, for example `recipe/add-sourdough-bread` (see [Branching conventions](wiki/Branching-Conventions.md)).
2. Add a Markdown file at `src/content/recipes/<folder>/<slug>.md`.
3. Put any photos in `public/assets/images/`.
4. Open a PR and fill in the template (see [PR process](wiki/PR-Process.md)).

```markdown
---
title: "Brisket"
date: 2024-06-18
category: smoking            # smoking | cakes | traybakes | breads | cooking | rubs | sauces
tags: ["Beef"]
servings: 4
cookTime: "5½ hours"         # optional
image: assets/images/Brisket.jpg   # optional
description: "One sentence shown on the recipe card."
plan:                        # optional: turns on the eat-at planner
  - label: "Rub the brisket"
    when: "Night before"     # a fixed label instead of a time
  - label: "Brisket on, fat side down"
    before: 330              # minutes before eating
---

## Ingredients
### Meat
- [ ] 2kg Brisket Point

## Method
1. Trim the brisket of any excess fat...
```

| Convention | Why |
|------------|-----|
| Ingredients use `- [ ]` checkboxes | They render as tickable boxes, and the scaler and shopping list read them |
| Sub-sections use `###` between `## Ingredients` and `## Method` | The scaler walks every list in that range |
| Steps go in a numbered list under `## Method` | Cook mode turns each item into a full-screen step |
| Write durations as "3 hours" or "30 minutes" | Cook mode turns them into a timer |
| Internal links use `/recipes/{category}/{slug}` | No base-path prefix is needed |

## 🧱 Tech stack

| Layer | Tool |
|-------|------|
| Framework | [Astro 4](https://astro.build) with content collections and View Transitions |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) and the typography plugin |
| Type | Bricolage Grotesque (headings) and Inter (body) |
| Runtime | Node 22 via [mise](https://mise.jdx.dev/) |
| Hosting | GitHub Pages at [connollyrecipes.co.uk](https://connollyrecipes.co.uk) |
| CI/CD | GitHub Actions: build and deploy on every push to `master` |

## 🗂️ Project structure

```text
.
├── src/
│   ├── content/recipes/     # one Markdown file per recipe
│   ├── components/          # RecipeCard
│   ├── layouts/             # BaseLayout: header, footer, theme, favourites
│   ├── pages/               # home, categories, recipe pages, shopping list, smoking temps
│   └── styles/global.css
├── public/assets/images/    # recipe photos (deployed)
├── docs/screenshots/        # README images (not deployed)
├── wiki/                    # branching and PR conventions
└── .github/workflows/       # deploy and wiki sync
```

## 🚢 Deploying

Merge to `master`. GitHub Actions builds the site and publishes it to GitHub Pages in about two minutes.

> [!TIP]
> GitHub Pages must use **GitHub Actions** as its source: *Settings → Pages → Source*.

---

<div align="center">
<sub>Made with smoke, butter and a lot of patience · © Connolly Recipes</sub>
</div>
