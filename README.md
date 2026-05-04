<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&size=36&duration=3000&pause=1000&color=3FB950&center=true&vCenter=true&width=600&lines=DESIGN.md;Design+Systems+for+AI+Agents;156+Themes.+One+Paste+Away." alt="Typing SVG" />

<br/>

[![Live Site](https://img.shields.io/badge/LIVE_SITE-designsmd.vercel.app-3FB950?style=for-the-badge&logo=vercel&logoColor=white)](https://designsmd.vercel.app/)
[![Themes](https://img.shields.io/badge/DESIGN_SYSTEMS-156-blueviolet?style=for-the-badge&logo=figma&logoColor=white)](#-design-systems)
[![AI Ready](https://img.shields.io/badge/AI_AGENT-READY-ff6b6b?style=for-the-badge&logo=openai&logoColor=white)](#-how-it-works)
[![Made with Love](https://img.shields.io/badge/MADE_WITH-%E2%9D%A4-E88C8C?style=for-the-badge)](#)

<br/>

> **The fastest way to give your AI coding agent a soul.**
> 
> A living directory of production-grade design systems — each one a single `.md` file,
> ready to paste into any AI agent and instantly ship beautiful, consistent UI.

<br/>

---

</div>

## 🧠 What Is DESIGN.md?

DESIGN.md is a **design system directory built specifically for AI-assisted development**. Every entry is a self-contained markdown specification that encodes:

- 🎨 **Color tokens** — primary, secondary, tertiary, surface, and semantic values
- 🔤 **Typography scales** — display, h1, body, label — with exact font, size, weight & letter-spacing
- 📦 **Component specs** — buttons, cards, and more with token references baked in
- 📐 **Spacing & radius** — consistent design language in a few lines
- ✅ **Do's & Don'ts** — opinionated rules that keep your AI on brand

Instead of spending hours prompting your AI to "make it look better," you paste one file — and it *knows* the system.

<br/>

---

## 🎯 Who Is This For?

<table>
<tr>
<td align="center" width="200">

🤖 **AI-Assisted Devs**

Using Cursor, Claude, v0, Copilot, or any LLM to build UI? Paste a DESIGN.md and stop fighting the defaults.

</td>
<td align="center" width="200">

⚡ **Indie Hackers**

Ship a visually polished MVP in hours, not days. Pick a theme, paste it, build.

</td>
<td align="center" width="200">

🎨 **Frontend Devs**

Tired of writing the same design tokens from scratch? Borrow a complete, battle-tested system.

</td>
<td align="center" width="200">

🧪 **Prototypers**

Need to explore different vibes quickly? Swap design systems like switching a config file.

</td>
</tr>
</table>

<br/>

---

## ⚡ How It Works

```
Pick a theme → Copy the DESIGN.md → Paste into your AI → Ship UI
```

It's that simple. Here's what a real DESIGN.md looks like inside:

```yaml
---
version: alpha
name: Terminal
description: Phosphor green on deep black. Fast, loud, honest.
colors:
  primary: "#E6EDF3"
  secondary: "#8B949E"
  tertiary: "#3FB950"       # The one accent. Reserve it.
  neutral:  "#0D1117"
  surface:  "#161B22"
typography:
  display:
    fontFamily: IBM Plex Mono
    fontSize: 3.5rem
    fontWeight: 600
  body:
    fontFamily: IBM Plex Mono
    fontSize: 0.95rem
    lineHeight: 1.55
rounded:
  sm: 4px  |  md: 6px  |  lg: 8px
spacing:
  sm: 8px  |  md: 16px  |  lg: 32px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    rounded: "{rounded.md}"
    padding: 12px 20px
---
```

Your AI reads it. Your UI reflects it. Every time.

<br/>

---

## 🗂️ Design Systems — 156 Themes & Counting

Themes are organized into categories so you can find the exact vibe instantly:

| Category | Vibe | Example Themes |
|----------|------|----------------|
| 🌑 **Dark** | Moody, high contrast | Terminal, Obsidian, Neon Arcade, Jazz Club, Vercel Ink |
| ⬜ **Minimal** | Clean, breathing room | Paper White, Gallery White, Notion Beige, OSS Terminal |
| 🧊 **Cool** | Calm blues & teals | Cobalt Product, Stripe Gradient, Spatial Glass, Neobank Mint |
| 🔴 **Bold** | High energy, loud | Bauhaus, Cyber Matrix, Cyberpunk City, Sports HUD |
| 🌿 **Organic** | Natural, earthy | Botanical, Forest Floor, Kraft Paper |
| 🖋️ **Editorial** | Journalistic, typographic | Heritage, Science Journal, Typewriter, Terracotta |
| 🕹️ **Gameplay** | Game UI & retro | Pixel Quest, Candy Tap, Farmsim Harvest |
| 🏛️ **Architecture** | Spatial, structural | Brutalist Office, Coworking Loft, Realty Open House |
| ✍️ **Mono** | Typewriter, terminal, print | Dispatch Mono, Airport Departures, Film Photography |
| 🎭 **And 30+ more...** | Fashion, Audio, Food, Fitness, Government, Kids, Music... | [Browse all →](https://designsmd.vercel.app/) |

<br/>

---

## 🔌 Works With Every AI Tool

<div align="center">

| Tool | How to use |
|------|-----------|
| **Claude** | Paste DESIGN.md into your prompt or project context |
| **Cursor / Windsurf** | Drop `design.md` into your repo root, reference in `.cursorrules` |
| **v0 by Vercel** | Paste the markdown block before your UI description |
| **GitHub Copilot** | Include in your workspace files for persistent context |
| **ChatGPT / GPT-4o** | Paste at the start of your conversation |
| **Any LLM** | It's just markdown — if it reads text, it reads this |

</div>

<br/>

---

## 🚀 Get Started in 30 Seconds

**1.** Open [designsmd.vercel.app](https://designsmd.vercel.app/)

**2.** Browse or filter by category (Dark, Minimal, Bold, Organic...)

**3.** Click **DOCS** on any theme to see the full spec & preview

**4.** Hit **Copy Markdown** or **Download .md**

**5.** Paste into your AI agent and describe your UI:

```
[paste your DESIGN.md here]

Build me a SaaS landing page with a hero section, 
feature grid, and pricing table using this design system.
```

**Done.** Your AI now has taste.

<br/>

---

## 💡 Why Markdown?

Most design system formats (Figma tokens, Style Dictionary, Tailwind configs) are tool-specific. Markdown is **universal** — every AI model reads it, every developer understands it, and it lives happily in any repo.

DESIGN.md is the **lingua franca** between your design intent and your AI's output.

```
Figma → export tokens → transform → configure → hope the AI reads it
                    vs
DESIGN.md → paste → ship 🚀
```

<br/>

---

## 🧩 Theme Spotlight

A few fan-favourite systems worth trying:

<table>
<tr>
<td>

**🖥️ Terminal**
```
Phosphor green · IBM Plex Mono
Zero decoration. Only signal.
Perfect for: dev tools, CLIs, dashboards
```

</td>
<td>

**🌊 Cobalt Product**
```
Deep navy · Slate accents
A shippable SaaS palette with spine.
Perfect for: B2B apps, analytics
```

</td>
</tr>
<tr>
<td>

**🏛️ Bauhaus**
```
Primary red · Primary yellow · Primary blue
Form follows function, always.
Perfect for: portfolios, agencies
```

</td>
<td>

**🌿 Botanical**
```
Pressed leaves · Tea-stained paper · Copper
Quiet, editorial, considered.
Perfect for: lifestyle, editorial, blogs
```

</td>
</tr>
<tr>
<td>

**🌃 Cyberpunk City**
```
Neon signage · Acid yellow · Deep violet
Rain-slick streets, neon reflections.
Perfect for: games, Web3, entertainment
```

</td>
<td>

**🎙️ OSS Terminal**
```
Bone paper · Diff green · PR purple
README-first aesthetic.
Perfect for: open source projects, docs
```

</td>
</tr>
</table>

<br/>

---

## 🛠️ For Developers: Using Tokens in Code

Each DESIGN.md ships with token references you can map directly to CSS variables:

```css
/* From the DESIGN.md → Your stylesheet */
:root {
  --color-primary:   #E6EDF3;
  --color-surface:   #161B22;
  --color-accent:    #3FB950;
  --font-display:    'IBM Plex Mono', monospace;
  --radius-md:       6px;
  --spacing-lg:      32px;
}
```

Or use them with Tailwind, CSS-in-JS, or any styling approach — the tokens are system-agnostic by design.

<br/>

---

## 📂 Repository Structure

```
design-md/
├── public/
│   └── design-mds/
│       ├── dark/
│       │   ├── terminal/design.md
│       │   ├── obsidian/design.md
│       │   └── ...
│       ├── minimal/
│       ├── bold/
│       ├── cool/
│       └── ...  (30+ categories)
├── src/
│   └── app/
│       ├── page.tsx          # Directory index
│       └── design/[slug]/    # Individual theme pages
└── README.md
```

<br/>

---

## 🤝 Contributing

Got a design system you love that isn't here? Contributions are welcome.

1. Fork the repo
2. Add your `design.md` under the correct category in `public/design-mds/`
3. Follow the existing schema (version, name, description, colors, typography, rounded, spacing, components)
4. Open a PR with a preview screenshot

A great DESIGN.md is **opinionated** — it has do's and don'ts, a clear voice, and a story behind the palette.

<br/>

---

<div align="center">

**Built for the age of AI-assisted development.**

*Stop fighting your AI for good UI. Give it a design system and get out of the way.*

<br/>

[![Visit DESIGN.md](https://img.shields.io/badge/BROWSE_ALL_156_THEMES-→-3FB950?style=for-the-badge&logo=vercel&logoColor=white)](https://designsmd.vercel.app/)

<br/>

<sub>Made with ☕ and a lot of color tokens</sub>

</div>