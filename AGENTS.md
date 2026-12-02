# Agent notes — omniderweb2

## UI / screen design — MCP + skills first (mandatory)

Before writing or changing **any** screen, page, section, dialog, or product UI, you **must** use installed MCP tools and skills. Do **not** invent layouts from scratch or skip research because the change “looks small.”

### Hard rules

1. **Read the skill(s) first** — open and follow the relevant skill `SKILL.md` before coding.
2. **Call MCP before coding** — search / fetch registry examples (21st, Magic UI, ReUI) for the surface you are building.
3. **Adapt, don’t invent** — reuse registry patterns and this project’s tokens/components; do not hand-roll duplicates of what already exists.
4. **No exceptions for “quick UI”** — polish, redesign, new screens, and non-trivial layout tweaks all require MCP + skill use.

### Primary registries (use MCP + skills)

| Source | When | How |
| --- | --- | --- |
| **21st.dev** | Heroes, sections, themes, component inspiration | MCP `plugin-21st-21st` / CLI `21st search` · skills `21st-cli-use`, `21st-ui-build`, `21st-ui-explore`, `21st-ui-review` |
| **magicui.design** | Motion-rich UI (marquees, blur-fade, shiny buttons, animated heroes) | MCP `@magicuidesign/mcp` · skill `magic-ui` · `npx shadcn@latest add @magicui/...` |
| **reui.io** | App/admin primitives, blocks, scored search, install APIs | MCP `user-reui` · skill `reui` |

### Workflow by surface

1. **Hero / marketing**
   - Search all three for patterns that match product + brand.
   - Prefer strong composition: brand-first, one headline, one support line, one CTA group, one dominant visual — not a dashboard of chips/stats.
   - Pull previews / code when useful; adapt to existing tokens, copy, and layout.

2. **Section** (features, social proof, inbox demos, pricing, FAQ, …)
   - Search by section intent (e.g. "feature grid", "logo cloud", "testimonials", "inbox", "CTA").
   - Compose from the strongest matches; raise the bar to **premium** quality.

3. **App / product UI** (tables, filters, dialogs, boards, settings, flows)
   - Prefer ReUI / existing `components/ui` first via MCP `user-reui` + skill `reui`.
   - Still consult 21st / Magic UI when a pattern clearly improves UX.

### Also use (when they fit)

- **Motion / craft:** `animate`, `choreograph`, `emil-design-eng`, `animation-performance`, `find-animation-opportunities`, `gestures`, `mobile-native`
- **Taste / critique:** `impeccable`, `design-taste-frontend`, `web-design-guidelines`, `21st-ui-review`, `break-ui`
- Any other project skill under `.agents/skills/` / `.cursor/skills/` that fits the task

Pick the best tool for the job. Skills/MCPs are required helpers, not an optional allowlist of three vendors.

### Quality bar

- Output should feel **premium** (production marketing / product grade), not generic AI layout.
- Respect this repo's existing visual language, tokens, and components when adapting external code.
- Prefer install-from-registry + adapt over hand-rolling duplicates of what already exists in a registry.
- After UI work, spot-check a11y, responsive behavior, and motion performance when motion was added.
