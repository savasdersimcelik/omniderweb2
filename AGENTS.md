# Agent notes — omniderweb2

## Superpowers

Orta ve büyük işlerde Superpowers workflow’unu kullan (brainstorm → plan → TDD):
yeni ekran/feature, çok dosyalı refactor, davranış değişikliği.

Küçük fix’lerde (tek satır, typo, net bug) atlayabilirsin.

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

## Graphify

Yerel grafik: `graphify-out/` (gitignore’da). Kullanım: `GRAPHIFY.md` (yoksa tenantback’teki `GRAPHIFY.md` ile aynı CLI).

### Plan / kodlama sırasında

Plan yazarken veya kodlarken mimari / bağımlılık / etki alanı belirsizse Graphify’dan yardım al:

```bash
cd /home/mealbox/Projeler/node/sdchatbot/omniderweb2
graphify query "<soru / ekran / özellik>"
graphify explain "<bileşen / hook / kavram>"
graphify path "<A>" "<B>"
graphify affected "<sembol veya dosya>"
```

- Net bildiğin küçük fix’lerde şart değil.
- `graphify-out/graph.json` yoksa Grep/Read yeterli; istenirse extract.
- UI için MCP/registry kuralları ayrı; Graphify kod haritası için.

### İlk oluşturma

`graphify-out/graph.json` yoksa (veya sıfırdan kuruyorsan):

```bash
cd /home/mealbox/Projeler/node/sdchatbot/omniderweb2
graphify extract . --code-only
graphify cluster-only . --no-label
```

Sonra isteğe bağlı community isimleri için aşağıdaki `label` adımını çalıştır.

### Commit / push sonrası güncelle

Kod değişikliğinden sonra, özellikle **sen (agent) commit veya push yaptıysan**, graph’ı güncelle:

```bash
cd /home/mealbox/Projeler/node/sdchatbot/omniderweb2
graphify update .
```

- Commit başarılı olduktan sonra çalıştır. Push yaptıysan ve commit sonrası zaten güncellediysen tekrar gerekmez.
- İnsan elle commit/push ettiyse sen otomatik tetiklenmezsin; sonraki oturumda graph eskiyse yine `graphify update .` çalıştır.
- Büyük silme/refactor sonrası reddederse: `graphify update . --force`

### Community isimleri (Ollama)

Bu makinede Ollama kurulu. Anlamlı community isimleri için (ücretsiz, lokal):

```bash
cd /home/mealbox/Projeler/node/sdchatbot/omniderweb2
graphify label . --backend ollama --model qwen2.5-coder:7b
```

- Ollama API’si OpenAI uyumlu client ister: `pipx inject graphifyy openai` (bir kez).
- `label` bazen node sayısı düştü diye `graph.json` yazmayı reddeder; o durumda mevcut etiketli grafi bozma — gerekirse kullanıcıya söyle.
- Her commit’te `label` çalıştırma (yavaş). Sadece isimler `Community N` kaldığında veya kullanıcı istediğinde.
- Günlük kod senkronu için yalnızca `graphify update .` yeterli (LLM yok).
