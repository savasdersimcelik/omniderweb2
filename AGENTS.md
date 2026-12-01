# Agent notes — omniderweb2

## UI research before coding (mandatory)

When building or redesigning **marketing / landing UI** (heroes, sections, feature grids, CTAs, testimonials, pricing, footers, etc.), do **not** invent from scratch first. Research and compare real registry options, then adapt the best fit into this project's design language.

### Primary registries (use MCP + skills)

| Source | When | How |
| --- | --- | --- |
| **21st.dev** | Heroes, sections, themes, component inspiration | MCP `plugin-21st-21st` / CLI `21st search` · skills `21st-cli-use`, `21st-ui-build`, `21st-ui-explore`, `21st-ui-review` |
| **magicui.design** | Motion-rich UI (marquees, blur-fade, shiny buttons, animated heroes) | MCP `@magicuidesign/mcp` · skill `magic-ui` · `npx shadcn@latest add @magicui/...` |
| **reui.io** | App/admin primitives, blocks, scored search, install APIs | MCP `user-reui` · skill `reui` |

### Workflow by surface

1. **Hero**
   - Search all three for hero patterns that match product + brand.
   - Prefer strong composition: brand-first, one headline, one support line, one CTA group, one dominant visual — not a dashboard of chips/stats.
   - Pull previews / code when useful; adapt to existing tokens, copy, and layout — do not dump foreign design systems wholesale.

2. **Section** (features, social proof, inbox demos, pricing, FAQ, …)
   - Search by section intent (e.g. "feature grid", "logo cloud", "testimonials", "inbox", "CTA").
   - Compose from the strongest matches; raise the bar to **premium** quality: hierarchy, density, empty/loading/error where interactive, responsive, intentional motion (not decoration spam).

3. **App / product UI** (tables, filters, dialogs, boards)
   - Prefer ReUI / existing `components/ui` first; still consult 21st / Magic UI when a pattern clearly improves UX.

### Not limited to these three

Also use other installed skills and MCPs whenever they improve the result, for example:

- **Motion / craft:** `animate`, `choreograph`, `emil-design-eng`, `animation-performance`, `find-animation-opportunities`, `gestures`, `mobile-native`
- **Taste / critique:** `impeccable`, `design-taste-frontend`, `web-design-guidelines`, `21st-ui-review`, `break-ui`
- Any other project skill under `.agents/skills/` that fits the task

Pick the best tool for the job. Registry research is the default for marketing UI; skills/MCPs are helpers, not a closed allowlist of three vendors.

### Quality bar

- Output should feel **premium** (production marketing / product grade), not generic AI layout.
- Respect this repo's existing visual language, tokens, and components when adapting external code.
- Prefer install-from-registry + adapt over hand-rolling duplicates of what already exists in a registry.
- After UI work, spot-check a11y, responsive behavior, and motion performance when motion was added.
