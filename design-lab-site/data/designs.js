const spacingScale = "4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px";

function buildDesignMarkdown({
  name,
  essence,
  palette,
  typography,
  buttons,
  cards,
  inputs,
  dos,
  donts
}) {
  return `# DESIGN.md — ${name}

## Brand Essence
${essence}

## Color Palette
\`\`\`
${palette}
\`\`\`

## Typography
${typography.map((line) => `- ${line}`).join("\n")}

## Spacing Scale
${spacingScale}

## Components
### Buttons
${buttons.map((line) => `- ${line}`).join("\n")}

### Cards
${cards.map((line) => `- ${line}`).join("\n")}

### Inputs
${inputs.map((line) => `- ${line}`).join("\n")}

## Do's
${dos.map((line) => `- ${line}`).join("\n")}

## Don'ts
${donts.map((line) => `- ${line}`).join("\n")}
`;
}

const designs = [
  {
    slug: "vercel",
    name: "Vercel",
    category: "Developer Tools",
    featured: true,
    tagline: "Black-and-white precision with zero ornamentation.",
    tags: ["dark", "minimal", "monospace"],
    tokens: {
      bg: "#000000",
      surface: "#111111",
      surfaceAlt: "#1a1a1a",
      accent: "#ffffff",
      accentFg: "#000000",
      text: "#ffffff",
      muted: "#888888",
      border: "#333333",
      fontFamily: "Geist Mono",
      borderRadius: "6px",
      shadow: "none",
      gradientFrom: "",
      gradientTo: ""
    },
    description:
      "Vercel uses strict black-and-white contrast, mono typography, and minimal decoration to emphasize speed and precision.",
    markdownContent: buildDesignMarkdown({
      name: "Vercel",
      essence: "Black and white precision. Geist tone. Ship fast, look sharp.",
      palette: `--color-bg:        #000000
--color-surface:   #111111
--color-border:    #333333
--color-accent:    #FFFFFF
--color-text:      #FFFFFF
--color-muted:     #888888`,
      typography: [
        "Font: Geist Mono",
        "Headings: 600 weight, tight tracking",
        "Body: 400 weight, 1.6 line-height",
        "Labels: uppercase, +0.08em letter spacing"
      ],
      buttons: [
        "Primary: white fill, black text, 6px radius",
        "Ghost: transparent with 1px border",
        "Hover: opacity drop to 0.85"
      ],
      cards: ["Flat dark panels, 1px strokes, no decorative shadow"],
      inputs: ["Dark filled fields, white focus border, compact spacing"],
      dos: ["Use strict monochrome hierarchy", "Keep UI dense and intentional"],
      donts: ["No gradients", "No rounded corners above 8px", "No serif fonts"]
    })
  },
  {
    slug: "linear",
    name: "Linear",
    category: "Developer Tools",
    featured: true,
    tagline: "Quiet graphite UI with restrained indigo accents.",
    tags: ["dark", "minimal", "saas"],
    tokens: {
      bg: "#0F0F10",
      surface: "#1A1A1F",
      surfaceAlt: "#202027",
      accent: "#5E6AD2",
      accentFg: "#F5F7FF",
      text: "#F7F8F8",
      muted: "#8A8F98",
      border: "#2C2D32",
      fontFamily: "Inter",
      borderRadius: "10px",
      shadow: "0 16px 40px rgba(0,0,0,0.35)",
      gradientFrom: "#5E6AD2",
      gradientTo: "#3C3E6A"
    },
    description:
      "Linear leans on deep neutral surfaces, soft edge highlights, and a controlled indigo accent for focus.",
    markdownContent: buildDesignMarkdown({
      name: "Linear",
      essence: "Calm velocity. Dark graphite UI with a single electric indigo lane.",
      palette: `--color-bg:        #0F0F10
--color-surface:   #1A1A1F
--color-border:    #2C2D32
--color-accent:    #5E6AD2
--color-text:      #F7F8F8
--color-muted:     #8A8F98`,
      typography: ["Font: Inter", "Tight UI copy", "Low-contrast muted metadata"],
      buttons: ["Primary: indigo fill", "Secondary: dark ghost with border"],
      cards: ["Matte dark blocks with subtle depth and radius"],
      inputs: ["Soft dark fields with indigo focus state"],
      dos: ["Keep spacing systematic", "Use accent sparingly for action"],
      donts: ["Avoid bright multicolor accents", "Avoid heavy drop shadows"]
    })
  },
  {
    slug: "supabase",
    name: "Supabase",
    category: "Developer Tools",
    tagline: "Open-source neon green over sober charcoal.",
    tags: ["dark", "developer", "saas"],
    tokens: {
      bg: "#1C1C1C",
      surface: "#242424",
      surfaceAlt: "#2A2A2A",
      accent: "#3ECF8E",
      accentFg: "#032B1B",
      text: "#F2F2F2",
      muted: "#A0A0A0",
      border: "#363636",
      fontFamily: "Inter",
      borderRadius: "8px",
      shadow: "0 12px 28px rgba(0,0,0,0.32)",
      gradientFrom: "#3ECF8E",
      gradientTo: "#28A66E"
    },
    description:
      "Supabase balances pragmatic dark UI foundations with bright green success-forward interaction points.",
    markdownContent: buildDesignMarkdown({
      name: "Supabase",
      essence: "Developer-first, open, and optimistic with emerald cues.",
      palette: `--color-bg:        #1C1C1C
--color-surface:   #242424
--color-border:    #363636
--color-accent:    #3ECF8E
--color-text:      #F2F2F2
--color-muted:     #A0A0A0`,
      typography: ["Font: Inter", "Readable medium-density text rhythm"],
      buttons: ["Primary: Supabase green", "Secondary: charcoal ghost"],
      cards: ["Dark layered surfaces, clear borders, compact radius"],
      inputs: ["Surface-alt fill, bright green focus ring"],
      dos: ["Use green for positive outcomes", "Maintain contrast and clarity"],
      donts: ["No soft pastel palette", "No ornamental gradients"]
    })
  },
  {
    slug: "sentry",
    name: "Sentry",
    category: "Developer Tools",
    tagline: "Signal-heavy observability with dark plum accents.",
    tags: ["dark", "developer", "monitoring"],
    tokens: {
      bg: "#1D1633",
      surface: "#241C3E",
      surfaceAlt: "#2D2450",
      accent: "#6D5EF4",
      accentFg: "#FFFFFF",
      text: "#F3F0FF",
      muted: "#A79FC6",
      border: "#3A2E66",
      fontFamily: "Rubik",
      borderRadius: "8px",
      shadow: "0 14px 32px rgba(11,7,23,0.45)",
      gradientFrom: "#6D5EF4",
      gradientTo: "#3B2D9E"
    },
    description:
      "Sentry's visual system combines reliability-focused dark panels with rich purple signal color.",
    markdownContent: buildDesignMarkdown({
      name: "Sentry",
      essence: "Calm incident response with legible telemetry and confident purple highlights.",
      palette: `--color-bg:        #1D1633
--color-surface:   #241C3E
--color-border:    #3A2E66
--color-accent:    #6D5EF4
--color-text:      #F3F0FF
--color-muted:     #A79FC6`,
      typography: ["Font: Rubik", "Semibold labels for monitoring priority"],
      buttons: ["Primary: violet action", "Ghost: bordered plum"],
      cards: ["Dark layered cards with clear status hierarchy"],
      inputs: ["Strong border delineation for dense forms"],
      dos: ["Prioritize readability in dense data views"],
      donts: ["Avoid low-contrast text", "Avoid playful iconography overload"]
    })
  },
  {
    slug: "resend",
    name: "Resend",
    category: "Developer Tools",
    tagline: "Email APIs with monochrome utility and crisp contrast.",
    tags: ["dark", "minimal", "monospace"],
    tokens: {
      bg: "#0B0B0D",
      surface: "#15161A",
      surfaceAlt: "#1D1E24",
      accent: "#F6F6F7",
      accentFg: "#0B0B0D",
      text: "#FAFAFA",
      muted: "#9B9EA8",
      border: "#2B2E37",
      fontFamily: "Geist Mono",
      borderRadius: "8px",
      shadow: "none",
      gradientFrom: "",
      gradientTo: ""
    },
    description:
      "Resend keeps its interface utilitarian: mono typography, dark shell, and white actions.",
    markdownContent: buildDesignMarkdown({
      name: "Resend",
      essence: "Transactional confidence with direct, no-noise composition.",
      palette: `--color-bg:        #0B0B0D
--color-surface:   #15161A
--color-border:    #2B2E37
--color-accent:    #F6F6F7
--color-text:      #FAFAFA
--color-muted:     #9B9EA8`,
      typography: ["Font: Geist Mono", "Dense technical labeling"],
      buttons: ["Primary: near-white fill", "Ghost: utility border"],
      cards: ["Tight modular blocks, clear dividers"],
      inputs: ["Hard-edged dark fields, light focus"],
      dos: ["Design for API clarity", "Keep typography functional"],
      donts: ["Avoid decorative color systems"]
    })
  },
  {
    slug: "warp",
    name: "Warp",
    category: "Developer Tools",
    tagline: "Terminal-native UI with saturated violet intelligence.",
    tags: ["dark", "developer", "monospace"],
    tokens: {
      bg: "#101223",
      surface: "#171A2F",
      surfaceAlt: "#1E2240",
      accent: "#7C5CFF",
      accentFg: "#FFFFFF",
      text: "#F4F5FF",
      muted: "#9EA4CB",
      border: "#2A2F59",
      fontFamily: "JetBrains Mono",
      borderRadius: "10px",
      shadow: "0 20px 38px rgba(7,8,17,0.45)",
      gradientFrom: "#7C5CFF",
      gradientTo: "#4F64FF"
    },
    description:
      "Warp blends modern terminal density with vibrant AI-era violet action cues.",
    markdownContent: buildDesignMarkdown({
      name: "Warp",
      essence: "Command-line speed wrapped in modern, expressive terminal polish.",
      palette: `--color-bg:        #101223
--color-surface:   #171A2F
--color-border:    #2A2F59
--color-accent:    #7C5CFF
--color-text:      #F4F5FF
--color-muted:     #9EA4CB`,
      typography: ["Font: JetBrains Mono", "High legibility for code-like layouts"],
      buttons: ["Primary: violet CTA", "Secondary: bordered indigo ghost"],
      cards: ["Terminal-panel styling with soft radius"],
      inputs: ["Monospace fields and visible focus contrast"],
      dos: ["Keep information hierarchy dense but clear"],
      donts: ["Avoid pastel visual language"]
    })
  },
  {
    slug: "figma",
    name: "Figma",
    category: "Design Tools",
    featured: true,
    tagline: "Playful multicolor accents over neutral product chrome.",
    tags: ["colorful", "design", "saas"],
    tokens: {
      bg: "#1E1E1E",
      surface: "#2A2A2A",
      surfaceAlt: "#313131",
      accent: "#1ABCFE",
      accentFg: "#0F1115",
      text: "#FFFFFF",
      muted: "#B8B8B8",
      border: "#3F3F3F",
      fontFamily: "Inter",
      borderRadius: "8px",
      shadow: "0 12px 24px rgba(0,0,0,0.35)",
      gradientFrom: "#1ABCFE",
      gradientTo: "#A259FF",
      accentPalette: ["#1ABCFE", "#FF7262", "#A259FF", "#0ACF83"]
    },
    description:
      "Figma balances neutral work surfaces with iconic multi-hue accents that signal creativity.",
    markdownContent: buildDesignMarkdown({
      name: "Figma",
      essence: "Utility-first canvas with playful color punctuation and collaborative energy.",
      palette: `--color-bg:        #1E1E1E
--color-surface:   #2A2A2A
--color-border:    #3F3F3F
--color-accent:    #1ABCFE / #FF7262 / #A259FF / #0ACF83
--color-text:      #FFFFFF
--color-muted:     #B8B8B8`,
      typography: ["Font: Inter", "Neutral text to let color chips carry identity"],
      buttons: ["Primary: bright accent fills", "Secondary: neutral dark controls"],
      cards: ["Canvas-like dark containers with practical spacing"],
      inputs: ["Compact tool-style controls with clear focus"],
      dos: ["Use signature multicolor moments", "Keep workspace surfaces neutral"],
      donts: ["Avoid heavy skeuomorphic effects"]
    })
  },
  {
    slug: "framer",
    name: "Framer",
    category: "Design Tools",
    tagline: "Ink-black editor with luminous electric blue moments.",
    tags: ["dark", "design", "minimal"],
    tokens: {
      bg: "#080808",
      surface: "#111111",
      surfaceAlt: "#191919",
      accent: "#0055FF",
      accentFg: "#FFFFFF",
      text: "#F6F6F6",
      muted: "#9F9F9F",
      border: "#2B2B2B",
      fontFamily: "Inter",
      borderRadius: "12px",
      shadow: "0 22px 44px rgba(0,0,0,0.45)",
      gradientFrom: "#0055FF",
      gradientTo: "#7B5CFF"
    },
    description:
      "Framer relies on black-heavy composition with bright saturated blue for key interactions.",
    markdownContent: buildDesignMarkdown({
      name: "Framer",
      essence: "Motion-first product surface with dramatic dark contrast.",
      palette: `--color-bg:        #080808
--color-surface:   #111111
--color-border:    #2B2B2B
--color-accent:    #0055FF
--color-text:      #F6F6F6
--color-muted:     #9F9F9F`,
      typography: ["Font: Inter", "Strong heading presence, clean UI body copy"],
      buttons: ["Primary: electric blue", "Secondary: dark ghost border"],
      cards: ["Rounded dark modules with depth"],
      inputs: ["Neutral dark fields with bright focus ring"],
      dos: ["Use motion and high contrast to lead attention"],
      donts: ["Avoid muted action colors"]
    })
  },
  {
    slug: "webflow",
    name: "Webflow",
    category: "Design Tools",
    tagline: "Builder-grade dark UI anchored by electric cobalt.",
    tags: ["dark", "design", "saas"],
    tokens: {
      bg: "#0B0D12",
      surface: "#121722",
      surfaceAlt: "#1A2131",
      accent: "#146EF5",
      accentFg: "#FFFFFF",
      text: "#F4F7FF",
      muted: "#9AA6C1",
      border: "#26314A",
      fontFamily: "Inter",
      borderRadius: "8px",
      shadow: "0 14px 30px rgba(4,8,20,0.42)",
      gradientFrom: "#146EF5",
      gradientTo: "#4C8DFF"
    },
    description:
      "Webflow uses dark utility surfaces with a high-energy blue to indicate creation and publishing actions.",
    markdownContent: buildDesignMarkdown({
      name: "Webflow",
      essence: "Professional site-building interface with sharp blue action channels.",
      palette: `--color-bg:        #0B0D12
--color-surface:   #121722
--color-border:    #26314A
--color-accent:    #146EF5
--color-text:      #F4F7FF
--color-muted:     #9AA6C1`,
      typography: ["Font: Inter", "Balanced UI readability for dense controls"],
      buttons: ["Primary: cobalt fill", "Secondary: bordered dark ghost"],
      cards: ["Structured panel blocks with modest radius"],
      inputs: ["Dark fields and bright focus outlines"],
      dos: ["Keep controls clear and modular"],
      donts: ["Avoid overloaded color palettes"]
    })
  },
  {
    slug: "raycast",
    name: "Raycast",
    category: "Design Tools",
    tagline: "Mac-native polish with deep charcoal and neon gradients.",
    tags: ["dark", "minimal", "productivity"],
    tokens: {
      bg: "#0F1115",
      surface: "#171A21",
      surfaceAlt: "#1E222C",
      accent: "#FF6363",
      accentFg: "#140B0B",
      text: "#F7F8FA",
      muted: "#98A1B2",
      border: "#2B3240",
      fontFamily: "SF Pro Display",
      borderRadius: "14px",
      shadow: "0 18px 36px rgba(0,0,0,0.4)",
      gradientFrom: "#FF6363",
      gradientTo: "#7D5CFF"
    },
    description:
      "Raycast combines refined dark desktop surfaces with vivid red-to-violet expressive highlights.",
    markdownContent: buildDesignMarkdown({
      name: "Raycast",
      essence: "Native desktop confidence with expressive command energy.",
      palette: `--color-bg:        #0F1115
--color-surface:   #171A21
--color-border:    #2B3240
--color-accent:    #FF6363
--color-text:      #F7F8FA
--color-muted:     #98A1B2`,
      typography: ["Font: SF Pro Display", "Compact command-oriented hierarchy"],
      buttons: ["Primary: warm red accent", "Secondary: translucent ghost"],
      cards: ["Rounded, polished floating surfaces"],
      inputs: ["Command-style fields with high focus clarity"],
      dos: ["Preserve premium desktop feel"],
      donts: ["Avoid flat, low-depth layouts"]
    })
  },
  {
    slug: "notion",
    name: "Notion",
    category: "Design Tools",
    featured: true,
    tagline: "Calm editorial minimalism with monochrome utility.",
    tags: ["minimal", "saas", "editorial"],
    tokens: {
      bg: "#191919",
      surface: "#202020",
      surfaceAlt: "#292929",
      accent: "#FFFFFF",
      accentFg: "#111111",
      text: "#ECECEC",
      muted: "#9B9B9B",
      border: "#303030",
      fontFamily: "Inter",
      borderRadius: "8px",
      shadow: "none",
      gradientFrom: "",
      gradientTo: ""
    },
    description:
      "Notion's interface is intentionally quiet, relying on spacing, typography, and monochrome structure.",
    markdownContent: buildDesignMarkdown({
      name: "Notion",
      essence: "Plain, structured, and writing-first with deliberate neutrality.",
      palette: `--color-bg:        #191919
--color-surface:   #202020
--color-border:    #303030
--color-accent:    #FFFFFF
--color-text:      #ECECEC
--color-muted:     #9B9B9B`,
      typography: ["Font: Inter", "Editorial rhythm with restrained emphasis"],
      buttons: ["Primary: white fill, dark text", "Secondary: minimal ghost"],
      cards: ["Simple paper-like dark blocks"],
      inputs: ["Low-noise forms with subtle focus"],
      dos: ["Favor clarity and hierarchy", "Use whitespace generously"],
      donts: ["Avoid ornamental decoration"]
    })
  },
  {
    slug: "stripe",
    name: "Stripe",
    category: "Fintech",
    featured: true,
    tagline: "Deep navy infrastructure with vivid purple signal.",
    tags: ["fintech", "dark", "saas"],
    tokens: {
      bg: "#0A2540",
      surface: "#0D2D4A",
      surfaceAlt: "#12395B",
      accent: "#635BFF",
      accentFg: "#FFFFFF",
      text: "#F6F9FC",
      muted: "#A3B3C4",
      border: "#254B74",
      fontFamily: "Inter",
      borderRadius: "12px",
      shadow: "0 20px 44px rgba(5,19,36,0.45)",
      gradientFrom: "#635BFF",
      gradientTo: "#00D4FF"
    },
    description:
      "Stripe pairs structured navy foundations with expressive purple action states and crisp enterprise typography.",
    markdownContent: buildDesignMarkdown({
      name: "Stripe",
      essence: "Financial infrastructure with high-trust navy foundations and bright product intelligence.",
      palette: `--color-bg:        #0A2540
--color-surface:   #0D2D4A
--color-border:    #254B74
--color-accent:    #635BFF
--color-text:      #F6F9FC
--color-muted:     #A3B3C4`,
      typography: ["Font: Inter", "Crisp large headings, readable enterprise body copy"],
      buttons: ["Primary: purple fill", "Secondary: navy ghost with blue border"],
      cards: ["Structured layered navy cards"],
      inputs: ["Accessible contrast and clear focus styling"],
      dos: ["Lead with trust and precision"],
      donts: ["Avoid noisy visual clutter"]
    })
  },
  {
    slug: "revolut",
    name: "Revolut",
    category: "Fintech",
    tagline: "Bold banking UI with monochrome base and electric blue.",
    tags: ["fintech", "dark", "minimal"],
    tokens: {
      bg: "#0E0E10",
      surface: "#15161A",
      surfaceAlt: "#1C1E24",
      accent: "#0075FF",
      accentFg: "#FFFFFF",
      text: "#F8F9FC",
      muted: "#9EA4B3",
      border: "#2D3240",
      fontFamily: "Inter",
      borderRadius: "14px",
      shadow: "0 18px 38px rgba(0,0,0,0.42)",
      gradientFrom: "#0075FF",
      gradientTo: "#00B8FF"
    },
    description:
      "Revolut's visuals combine premium dark banking surfaces with sharp electric action color.",
    markdownContent: buildDesignMarkdown({
      name: "Revolut",
      essence: "Premium mobile banking with bold confidence and clean transaction clarity.",
      palette: `--color-bg:        #0E0E10
--color-surface:   #15161A
--color-border:    #2D3240
--color-accent:    #0075FF
--color-text:      #F8F9FC
--color-muted:     #9EA4B3`,
      typography: ["Font: Inter", "High-legibility transactional hierarchy"],
      buttons: ["Primary: electric blue", "Secondary: border-only ghost"],
      cards: ["Rounded modern finance cards"],
      inputs: ["Soft dark forms with blue focus ring"],
      dos: ["Keep numbers and amounts prominent"],
      donts: ["Avoid whimsical color experimentation"]
    })
  },
  {
    slug: "coinbase",
    name: "Coinbase",
    category: "Fintech",
    tagline: "Clarity-first finance UI with trusted blue primaries.",
    tags: ["fintech", "saas", "minimal"],
    tokens: {
      bg: "#0A0B0D",
      surface: "#14171C",
      surfaceAlt: "#1C2129",
      accent: "#0052FF",
      accentFg: "#FFFFFF",
      text: "#F4F6FA",
      muted: "#95A0B5",
      border: "#2A3240",
      fontFamily: "Coinbase Sans",
      borderRadius: "10px",
      shadow: "0 16px 36px rgba(3,7,14,0.45)",
      gradientFrom: "#0052FF",
      gradientTo: "#4F7DFF"
    },
    description:
      "Coinbase emphasizes safety and clarity through crisp spacing, clean blue action states, and restrained density.",
    markdownContent: buildDesignMarkdown({
      name: "Coinbase",
      essence: "Trusted crypto infrastructure with explicit hierarchy and conservative visual language.",
      palette: `--color-bg:        #0A0B0D
--color-surface:   #14171C
--color-border:    #2A3240
--color-accent:    #0052FF
--color-text:      #F4F6FA
--color-muted:     #95A0B5`,
      typography: ["Font: Coinbase Sans", "Neutral hierarchy designed for financial trust"],
      buttons: ["Primary: Coinbase blue", "Secondary: bordered dark surface"],
      cards: ["Composed card modules with crisp separators"],
      inputs: ["Clear field boundaries and confident focus color"],
      dos: ["Prioritize confidence and legibility"],
      donts: ["Avoid over-saturated decorative palettes"]
    })
  },
  {
    slug: "mastercard",
    name: "Mastercard",
    category: "Fintech",
    tagline: "Heritage brand warmth with premium dark commerce panels.",
    tags: ["fintech", "colorful", "corporate"],
    tokens: {
      bg: "#111111",
      surface: "#191919",
      surfaceAlt: "#232323",
      accent: "#EB001B",
      accentFg: "#FFFFFF",
      text: "#F6F6F6",
      muted: "#B3B3B3",
      border: "#353535",
      fontFamily: "Mark Pro",
      borderRadius: "10px",
      shadow: "0 14px 30px rgba(0,0,0,0.38)",
      gradientFrom: "#EB001B",
      gradientTo: "#F79E1B"
    },
    description:
      "Mastercard carries iconic red-orange brand energy into a contemporary commerce UI shell.",
    markdownContent: buildDesignMarkdown({
      name: "Mastercard",
      essence: "Global commerce confidence with iconic warm brand cues.",
      palette: `--color-bg:        #111111
--color-surface:   #191919
--color-border:    #353535
--color-accent:    #EB001B / #F79E1B
--color-text:      #F6F6F6
--color-muted:     #B3B3B3`,
      typography: ["Font: Mark Pro", "Strong corporate heading rhythm"],
      buttons: ["Primary: mastercard red", "Secondary: dark ghost"],
      cards: ["Commerce-focused modules with soft radius"],
      inputs: ["Neutral fields with warm-accent focus cues"],
      dos: ["Use warm accents with restraint"],
      donts: ["Avoid icy or desaturated primaries"]
    })
  },
  {
    slug: "cursor",
    name: "Cursor",
    category: "AI Platforms",
    tagline: "AI-native coding workspace in smoky graphite.",
    tags: ["dark", "ai", "developer"],
    tokens: {
      bg: "#101114",
      surface: "#17191F",
      surfaceAlt: "#20232C",
      accent: "#7C8BFF",
      accentFg: "#0F1322",
      text: "#F3F5FF",
      muted: "#9CA3BA",
      border: "#2F3544",
      fontFamily: "Soehne",
      borderRadius: "10px",
      shadow: "0 16px 36px rgba(9,11,18,0.44)",
      gradientFrom: "#7C8BFF",
      gradientTo: "#4DCBFF"
    },
    description:
      "Cursor merges IDE familiarity with modern AI visual cues using cool blue-lavender accents.",
    markdownContent: buildDesignMarkdown({
      name: "Cursor",
      essence: "Focused coding momentum with AI assistance embedded into every surface.",
      palette: `--color-bg:        #101114
--color-surface:   #17191F
--color-border:    #2F3544
--color-accent:    #7C8BFF
--color-text:      #F3F5FF
--color-muted:     #9CA3BA`,
      typography: ["Font: Soehne", "Readable technical hierarchy"],
      buttons: ["Primary: cool lavender-blue", "Secondary: dark command ghost"],
      cards: ["IDE-like split panels with clear boundaries"],
      inputs: ["Command and prompt fields with vivid focus states"],
      dos: ["Prioritize coding readability"],
      donts: ["Avoid playful consumer-style layouts"]
    })
  },
  {
    slug: "superhuman",
    name: "Superhuman",
    category: "AI Platforms",
    tagline: "High-speed inbox aesthetic with black-and-neon elegance.",
    tags: ["dark", "ai", "productivity"],
    tokens: {
      bg: "#0B0A0F",
      surface: "#151320",
      surfaceAlt: "#1D1A2D",
      accent: "#7B61FF",
      accentFg: "#FFFFFF",
      text: "#F3F0FF",
      muted: "#A49BC8",
      border: "#2E2850",
      fontFamily: "Inter",
      borderRadius: "14px",
      shadow: "0 20px 42px rgba(9,7,16,0.48)",
      gradientFrom: "#7B61FF",
      gradientTo: "#FF5EC3"
    },
    description:
      "Superhuman uses luxurious dark surfaces with vivid, speed-oriented gradients and polished spacing.",
    markdownContent: buildDesignMarkdown({
      name: "Superhuman",
      essence: "Premium speed. High-intent controls and minimal friction interactions.",
      palette: `--color-bg:        #0B0A0F
--color-surface:   #151320
--color-border:    #2E2850
--color-accent:    #7B61FF
--color-text:      #F3F0FF
--color-muted:     #A49BC8`,
      typography: ["Font: Inter", "High-contrast hierarchy with concise copy blocks"],
      buttons: ["Primary: purple neon", "Secondary: gradient-outline ghost"],
      cards: ["Luxurious deep surfaces and soft rounding"],
      inputs: ["Fast-entry field styling with visible focus"],
      dos: ["Keep interactions sharp and premium"],
      donts: ["Avoid cluttered UI chrome"]
    })
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    category: "AI Platforms",
    tagline: "Audio intelligence UI with dark studio neutrals.",
    tags: ["dark", "ai", "saas"],
    tokens: {
      bg: "#0E0F12",
      surface: "#171A1F",
      surfaceAlt: "#20252E",
      accent: "#7F7BFF",
      accentFg: "#FFFFFF",
      text: "#F1F4FA",
      muted: "#98A4B8",
      border: "#2C3443",
      fontFamily: "Inter",
      borderRadius: "12px",
      shadow: "0 18px 36px rgba(8,9,14,0.42)",
      gradientFrom: "#7F7BFF",
      gradientTo: "#33B8FF"
    },
    description:
      "ElevenLabs favors clean studio-dark foundations with cool spectrum accents for voice creation workflows.",
    markdownContent: buildDesignMarkdown({
      name: "ElevenLabs",
      essence: "Studio-grade AI voice controls with calm dark acoustics.",
      palette: `--color-bg:        #0E0F12
--color-surface:   #171A1F
--color-border:    #2C3443
--color-accent:    #7F7BFF
--color-text:      #F1F4FA
--color-muted:     #98A4B8`,
      typography: ["Font: Inter", "Readable control-heavy hierarchy"],
      buttons: ["Primary: cool violet", "Secondary: neutral ghost"],
      cards: ["Modular production panels"],
      inputs: ["Surface-alt fields with accent focus ring"],
      dos: ["Preserve studio clarity and rhythm"],
      donts: ["Avoid loud multi-color motifs"]
    })
  },
  {
    slug: "airtable",
    name: "Airtable",
    category: "SaaS / Productivity",
    tagline: "Database UX with clean neutrals and vibrant action cues.",
    tags: ["saas", "colorful", "productivity"],
    tokens: {
      bg: "#121417",
      surface: "#1B1F24",
      surfaceAlt: "#252B33",
      accent: "#FCB400",
      accentFg: "#1F1300",
      text: "#F5F7FA",
      muted: "#A5AFBF",
      border: "#323A46",
      fontFamily: "Graphik",
      borderRadius: "12px",
      shadow: "0 16px 34px rgba(10,12,16,0.4)",
      gradientFrom: "#FCB400",
      gradientTo: "#FF6F61"
    },
    description:
      "Airtable balances structured productivity surfaces with warm, colorful accents for affordance.",
    markdownContent: buildDesignMarkdown({
      name: "Airtable",
      essence: "Flexible data workspaces with friendly but structured visual language.",
      palette: `--color-bg:        #121417
--color-surface:   #1B1F24
--color-border:    #323A46
--color-accent:    #FCB400
--color-text:      #F5F7FA
--color-muted:     #A5AFBF`,
      typography: ["Font: Graphik", "Clean table-first hierarchy"],
      buttons: ["Primary: warm yellow-orange", "Secondary: neutral ghost"],
      cards: ["Layered database-style cards"],
      inputs: ["Clear field boundaries for data entry"],
      dos: ["Preserve grid clarity and scanability"],
      donts: ["Avoid heavy visual noise"]
    })
  },
  {
    slug: "zapier",
    name: "Zapier",
    category: "SaaS / Productivity",
    tagline: "Automation UI with bold orange activation color.",
    tags: ["saas", "productivity", "minimal"],
    tokens: {
      bg: "#111111",
      surface: "#1A1A1A",
      surfaceAlt: "#242424",
      accent: "#FF4F00",
      accentFg: "#FFFFFF",
      text: "#F8F8F8",
      muted: "#A9A9A9",
      border: "#333333",
      fontFamily: "Inter",
      borderRadius: "10px",
      shadow: "0 14px 30px rgba(0,0,0,0.35)",
      gradientFrom: "#FF4F00",
      gradientTo: "#FF8A00"
    },
    description:
      "Zapier's product language is utilitarian and conversion-driven, with orange for immediate action focus.",
    markdownContent: buildDesignMarkdown({
      name: "Zapier",
      essence: "Automation should feel immediate and obvious, with strong CTA contrast.",
      palette: `--color-bg:        #111111
--color-surface:   #1A1A1A
--color-border:    #333333
--color-accent:    #FF4F00
--color-text:      #F8F8F8
--color-muted:     #A9A9A9`,
      typography: ["Font: Inter", "Action-first hierarchy with concise labels"],
      buttons: ["Primary: Zapier orange", "Secondary: dark ghost"],
      cards: ["Workflow modules with practical spacing"],
      inputs: ["Dark forms with orange focus styling"],
      dos: ["Make actions unmistakable"],
      donts: ["Avoid muted CTA colors"]
    })
  },
  {
    slug: "intercom",
    name: "Intercom",
    category: "SaaS / Productivity",
    tagline: "Messaging platform with deep navy and warm lime accents.",
    tags: ["saas", "productivity", "colorful"],
    tokens: {
      bg: "#0F1720",
      surface: "#182331",
      surfaceAlt: "#223040",
      accent: "#B8FF5A",
      accentFg: "#1A230E",
      text: "#F4F9FF",
      muted: "#9EB0C4",
      border: "#31445B",
      fontFamily: "Inter",
      borderRadius: "14px",
      shadow: "0 18px 34px rgba(9,14,20,0.4)",
      gradientFrom: "#B8FF5A",
      gradientTo: "#3FD7A0"
    },
    description:
      "Intercom uses rich navy foundations and bright lime accents to emphasize conversational momentum.",
    markdownContent: buildDesignMarkdown({
      name: "Intercom",
      essence: "Conversational software with bright, friendly, high-visibility actions.",
      palette: `--color-bg:        #0F1720
--color-surface:   #182331
--color-border:    #31445B
--color-accent:    #B8FF5A
--color-text:      #F4F9FF
--color-muted:     #9EB0C4`,
      typography: ["Font: Inter", "Friendly but precise product text"],
      buttons: ["Primary: lime action", "Secondary: navy border ghost"],
      cards: ["Rounded support-focused modules"],
      inputs: ["Message-like inputs with clean contrast"],
      dos: ["Keep tone clear and human"],
      donts: ["Avoid sterile enterprise monotony"]
    })
  },
  {
    slug: "airbnb",
    name: "Airbnb",
    category: "SaaS / Productivity",
    featured: true,
    tagline: "Soft hospitality UI with coral action and generous white space.",
    tags: ["saas", "minimal", "light"],
    tokens: {
      bg: "#FFFFFF",
      surface: "#F7F7F7",
      surfaceAlt: "#F0F0F0",
      accent: "#FF5A5F",
      accentFg: "#FFFFFF",
      text: "#222222",
      muted: "#717171",
      border: "#DDDDDD",
      fontFamily: "Circular",
      borderRadius: "12px",
      shadow: "0 10px 24px rgba(0,0,0,0.08)",
      gradientFrom: "#FF5A5F",
      gradientTo: "#FF385C"
    },
    description:
      "Airbnb's design language emphasizes warmth, photography-ready whitespace, and gentle rounded surfaces.",
    markdownContent: buildDesignMarkdown({
      name: "Airbnb",
      essence: "Belong anywhere: approachable, soft, and warm without visual clutter.",
      palette: `--color-bg:        #FFFFFF
--color-surface:   #F7F7F7
--color-border:    #DDDDDD
--color-accent:    #FF5A5F
--color-text:      #222222
--color-muted:     #717171`,
      typography: ["Font: Circular", "Friendly rounded geometry and clear hierarchy"],
      buttons: ["Primary: coral fill", "Secondary: soft ghost border"],
      cards: ["Large-radius cards with gentle shadows"],
      inputs: ["Light filled fields with coral focus ring"],
      dos: ["Use generous breathing room"],
      donts: ["Avoid harsh contrast blocks"]
    })
  },
  {
    slug: "cal-com",
    name: "Cal.com",
    category: "SaaS / Productivity",
    tagline: "Scheduling infrastructure with clean monochrome control.",
    tags: ["saas", "minimal", "dark"],
    tokens: {
      bg: "#0C0C0C",
      surface: "#171717",
      surfaceAlt: "#1E1E1E",
      accent: "#FFFFFF",
      accentFg: "#0C0C0C",
      text: "#F5F5F5",
      muted: "#9B9B9B",
      border: "#303030",
      fontFamily: "Geist Sans",
      borderRadius: "10px",
      shadow: "none",
      gradientFrom: "",
      gradientTo: ""
    },
    description:
      "Cal.com keeps a simple, infrastructure-minded interface with monochrome confidence and strong spacing.",
    markdownContent: buildDesignMarkdown({
      name: "Cal.com",
      essence: "Scheduling should be fast, neutral, and highly dependable.",
      palette: `--color-bg:        #0C0C0C
--color-surface:   #171717
--color-border:    #303030
--color-accent:    #FFFFFF
--color-text:      #F5F5F5
--color-muted:     #9B9B9B`,
      typography: ["Font: Geist Sans", "No-friction utility hierarchy"],
      buttons: ["Primary: white fill", "Secondary: subtle ghost"],
      cards: ["Simple monochrome modules"],
      inputs: ["Low-noise fields with strict contrast"],
      dos: ["Keep interactions straightforward"],
      donts: ["Avoid ornamental color usage"]
    })
  },
  {
    slug: "mintlify",
    name: "Mintlify",
    category: "SaaS / Productivity",
    tagline: "Docs-native product UI with glowing mint highlights.",
    tags: ["saas", "developer", "dark"],
    tokens: {
      bg: "#0E1116",
      surface: "#151A22",
      surfaceAlt: "#1D2430",
      accent: "#68F5C5",
      accentFg: "#092015",
      text: "#F2F7FF",
      muted: "#9EA9BC",
      border: "#2C3648",
      fontFamily: "Inter",
      borderRadius: "12px",
      shadow: "0 14px 30px rgba(7,11,17,0.42)",
      gradientFrom: "#68F5C5",
      gradientTo: "#5AA8FF"
    },
    description:
      "Mintlify's visual identity blends docs readability with mint-cyan highlights for developer clarity.",
    markdownContent: buildDesignMarkdown({
      name: "Mintlify",
      essence: "Documentation with product energy: clear reading lanes plus modern accent color.",
      palette: `--color-bg:        #0E1116
--color-surface:   #151A22
--color-border:    #2C3648
--color-accent:    #68F5C5
--color-text:      #F2F7FF
--color-muted:     #9EA9BC`,
      typography: ["Font: Inter", "Readable docs-first line-height and hierarchy"],
      buttons: ["Primary: mint accent", "Secondary: dark bordered ghost"],
      cards: ["Documentation-inspired information tiles"],
      inputs: ["Calm dark forms with mint focus treatment"],
      dos: ["Prioritize readability and clear navigation"],
      donts: ["Avoid heavy visual distractions"]
    })
  }
];

export default designs;
