<div align="center">

<img src="public/assets/images/ConnollySmokehouse.png" alt="Connolly Smokehouse logo" width="180" />

# Connolly Recipes

**Low, slow & made at home.**<br/>
Family recipes from the Connolly kitchen and BBQ shack: smoking, baking and everyday cooking, kept in one well-used sticker book.

[![Deploy](https://github.com/sqltechhead/ConnollyRecipes/actions/workflows/deploy.yml/badge.svg)](https://github.com/sqltechhead/ConnollyRecipes/actions/workflows/deploy.yml)
[![Live site](https://img.shields.io/badge/live-connollyrecipes.co.uk-ff7a45?logo=firefoxbrowser&logoColor=white)](https://connollyrecipes.co.uk)
[![Astro](https://img.shields.io/badge/Astro-4-ff5d01?logo=astro&logoColor=white)](https://astro.build)
[![Share cards](https://img.shields.io/badge/share_cards-satori-ff8fb8)](https://github.com/vercel/satori)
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

**In the kitchen**

| Feature | What it does |
|---------|--------------|
| 🔥 **Cook mode** | Full-screen, one step at a time, screen kept awake. Finish and it's "Dinner's ready!", with confetti |
| ⏲️ **Tap-to-start timers** | Times in the method ("smoke for 3 hours", "rest 30 mins") become chips. Run several at once from a dock that follows you between pages, with a beep, vibration and a notification when one's done |
| ⏰ **Eat-at planner** | Pick when you want to eat and smoking recipes work backwards through the smoke, the wrap and the rest |
| ⚖️ **Servings scaler** | Every ingredient amount rescales, with tidy fractions (½, ¼, ⅓) |
| 🍰 **Tin converter** | Baking in a different tin? Rescales by area, e.g. a 7″ square to a 9″ square. The recipe's tin is read from the method when it's mentioned |
| 🌡️ **Unit converter** | Metric ↔ imperial for weights, volumes, lengths and temperatures |
| 🔗 **Pairs with** | Rubs and sauces link to the meats they go on, with wood suggestions on smoked recipes |

**Planning**

| Feature | What it does |
|---------|--------------|
| 🎰 **What's for tea?** | The Tea-O-Matic fruit machine on the homepage picks a recipe, filtered by category and time to spare |
| 🥫 **What's in the cupboard?** | Tick what you've got at `/pantry` and recipes rank by how few ingredients you're missing |
| 📅 **Week planner** | Stick recipes on days at `/week`, then make one shopping list from the lot |
| 🛒 **Shopping list** | Sorted by aisle (or by recipe), ticked off in the shop |
| 🍂 **Seasonal shelf** | The homepage shelf changes with the month: Christmas countdown, BBQ season, autumn bakes… |

**Keeping track**

| Feature | What it does |
|---------|--------------|
| 📓 **Cook log** | "Made it!" stamps the date on the recipe, with private notes for next time. Cards show "Made ×3" |
| ❤️ **Favourites & ratings** | Heart recipes (with a burst of hearts) and rate them out of five |
| 🖼️ **Share cards** | Every recipe gets its own 1200×630 preview image, so links shared on WhatsApp look the part |
| 🔍 **Instant search** | Filters all recipes as you type |
| 🌙 **Light & after-hours themes** | The sticker book is light by default, with a dark "after hours" version one click away |
| 🌡️ **Smoking temps guide** | Target temperatures, smoker temperatures and wood pairings at `/smoking-temps` |

Everything personal (favourites, ratings, cook log, pantry, week plan, timers, shopping list) is saved in the browser. There are no accounts and no tracking.

<p align="center">
  <img src="docs/screenshots/recipe-page.png" alt="Brisket recipe page with the cook log, scaler and eat-at planner" width="80%" />
</p>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/whats-for-tea.png" alt="The Tea-O-Matic fruit machine" /></td>
    <td width="50%"><img src="docs/screenshots/pantry.png" alt="What's in the cupboard: recipes ranked by missing ingredients" /></td>
  </tr>
  <tr>
    <td align="center"><sub>What's for tea? Pull the lever</sub></td>
    <td align="center"><sub>What's in the cupboard? Ranks recipes by what you're missing</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/week.png" alt="Week planner as sticky notes" /></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><sub>The week planner turns the whole week into one shopping list</sub></td>
  </tr>
</table>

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
tin: "8in round"             # optional: the tin the recipe uses (else read from the method)
pairs: ["rubs/brisketrub"]   # optional: extra "Pairs with" links
wood: ["Oak", "Hickory"]     # optional: overrides the wood suggestion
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
| Write durations as "3 hours" or "30 minutes" | They become tap-to-start timer chips |
| Mention the tin in the method ("a square 7\" tray", "20cm round tin") | The tin converter picks it up |
| Write ingredients plainly ("200g dark chocolate") | The pantry and the shopping-list aisles read them |
| Internal links use `/recipes/{category}/{slug}` | No base-path prefix is needed |

## 🧱 Tech stack

| Layer | Tool |
|-------|------|
| Framework | [Astro 4](https://astro.build) with content collections and View Transitions |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) and the typography plugin |
| Type | Fraunces (soft, wonky headings) and Nunito (body), self-hosted via Fontsource |
| Share cards | [satori](https://github.com/vercel/satori) + [resvg](https://github.com/yisibl/resvg-js) at build time |
| Runtime | Node 22 via [mise](https://mise.jdx.dev/) |
| Hosting | GitHub Pages at [connollyrecipes.co.uk](https://connollyrecipes.co.uk) |
| CI/CD | GitHub Actions: build and deploy on every push to `master` |

## 🗂️ Project structure

```text
.
├── src/
│   ├── content/recipes/     # one Markdown file per recipe
│   ├── components/          # RecipeCard, Sticker
│   ├── layouts/             # BaseLayout: header, footer, theme, favourites, timer dock
│   ├── lib/                 # categories + stickers, recipe parsing, pantry vocabulary, share cards
│   ├── pages/               # home, categories, recipes, pantry, week, shopping list, smoking temps, og/
│   ├── scripts/             # browser code: storage, timers, confetti
│   └── styles/global.css    # the sticker-book theme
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
<sub>Made with smoke, butter, stickers and a lot of patience · © Connolly Recipes</sub>
</div>
