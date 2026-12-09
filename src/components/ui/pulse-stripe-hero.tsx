"use client"

import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// A landing-page opener in three beats. A card whose vertical stripes pulse in a
// slow travelling wave (and flare under the pointer) holds the headline and
// stats that count up. Under it a band of customer wordmarks drifts by, and a
// statement lights up word by word as it scrolls through.

export type PulseStat = {
  /** Number to count up to. */
  value: number
  /** Decimal places shown while counting. */
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
}

export type PulseStripePalette = { from: string; to: string; glow: string; ink: string }

export const PULSE_PALETTES = {
  // soft light surface with primary glow (default for themed apps)
  light: { from: "#f8fafc", to: "#ffffff", glow: "#4f46e5", ink: "#0f172a" },
  // deep ink lit by sodium street lamps
  sodium: { from: "#1c140c", to: "#070605", glow: "#ffa64d", ink: "#f5e9d6" },
  // newsprint and vermilion, like a two-colour print
  paper: { from: "#f2ebdd", to: "#e3d8c3", glow: "#d6421d", ink: "#1a1612" },
  // slate under moonlight
  mercury: { from: "#151a20", to: "#06080b", glow: "#d6e4f2", ink: "#edf2f7" },
} satisfies Record<string, PulseStripePalette>

export type PulseStripeHeroProps = {
  eyebrow?: string
  title?: string
  description?: React.ReactNode
  cta?: {
    label: string
    href?: string
    onClick?: (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void
    id?: string
    className?: string
    dataCta?: string
  }
  /** Optional outline / secondary action next to the primary CTA. */
  secondaryCta?: {
    label: string
    href?: string
    onClick?: (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void
    id?: string
    className?: string
    dataCta?: string
  }
  stats?: PulseStat[]
  /** Customer names, set as wordmarks in the drifting band. Empty hides the band. */
  logos?: string[]
  /** Statement that lights up word by word on scroll. Empty hides it. */
  statement?: string
  statementLabel?: string
  palette?: keyof typeof PULSE_PALETTES | PulseStripePalette
  /** Number of stripes across the card. */
  stripes?: number
  /** Card height. Keep it a definite length; percentages collapse once installed. */
  height?: string
  className?: string
}

// #region format
/** Formats a counter frame: fixed decimals, thousands separated. */
export function formatStat(v: number, decimals = 0, prefix = "", suffix = ""): string {
  const n = Math.max(0, v)
  const fixed = n.toFixed(decimals)
  const [int, frac] = fixed.split(".")
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  return prefix + grouped + (frac ? "." + frac : "") + suffix
}

/** Phase offset (seconds, negative) for stripe i so the pulse travels across. */
export function stripeDelay(i: number, n: number, period = 4.2): number {
  if (n <= 0) return 0
  return -((i / n) * period * 1.5) % period
}

/** Splits "a *b* c" into plain and italic runs. */
export function runs(line: string): { text: string; em: boolean }[] {
  return line
    .split("*")
    .map((text, i) => ({ text, em: i % 2 === 1 }))
    .filter((r) => r.text)
}

/** Words of the statement, keeping punctuation on its word. */
export function words(text: string): string[] {
  return text.split(/\s+/).filter(Boolean)
}
// #endregion

// Wordmark styles for the band; they cycle so the names don't all look alike.
const MARKS = [
  { fontWeight: 800, letterSpacing: "-0.04em" },
  { fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" as const, fontSize: "0.78em" },
  { fontFamily: "ui-serif,Georgia,serif", fontStyle: "italic" as const, fontWeight: 500 },
  { fontWeight: 300, letterSpacing: "-0.02em" },
  { fontWeight: 700, letterSpacing: "0.02em", textTransform: "lowercase" as const },
]

const CSS =
  ".psh-root{position:relative;width:100%;background:var(--color-background,#fff);color:var(--color-foreground,#111);font-family:var(--font-sans,ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif);padding:12px}" +
  ".psh-root *{box-sizing:border-box}" +
  ".psh-card{position:relative;overflow:hidden;isolation:isolate;border-radius:30px;color:var(--psh-ink);background:linear-gradient(180deg,var(--psh-from),var(--psh-to));" +
  "box-shadow:0 50px 90px -50px rgba(0,0,0,.18),inset 0 1px 0 color-mix(in oklab,var(--psh-ink) 10%,transparent);clip-path:inset(6% 4% 6% 4% round 30px);transition:clip-path 1.5s cubic-bezier(.77,0,.18,1)}" +
  ".psh-in .psh-card{clip-path:inset(0 0 0 0 round 30px)}" +
  ".psh-stripes{position:absolute;inset:0;display:flex}" +
  ".psh-col{position:relative;flex:1;overflow:hidden;border-right:1px solid color-mix(in oklab,var(--psh-ink) 8%,transparent);transform-origin:50% 100%;transform:scaleY(0);transition:transform 1.4s cubic-bezier(.16,1,.3,1),background-color .6s}" +
  ".psh-in .psh-col{transform:none}" +
  ".psh-col::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent,color-mix(in oklab,var(--psh-ink) 4%,transparent) 60%,color-mix(in oklab,var(--psh-glow) 10%,transparent));opacity:.8}" +
  ".psh-col>i{position:absolute;left:0;right:0;top:-60%;height:60%;background:linear-gradient(180deg,transparent,color-mix(in oklab,var(--psh-glow) 22%,transparent) 45%,color-mix(in oklab,var(--psh-glow) 70%,transparent) 78%,var(--psh-glow) 84%,transparent 100%);" +
  "filter:blur(6px);opacity:.55;animation:psh-pulse 4.2s cubic-bezier(.45,0,.25,1) infinite}" +
  ".psh-col:hover{background-color:color-mix(in oklab,var(--psh-glow) 9%,transparent);transition:background-color .15s}" +
  ".psh-col:hover>i{opacity:.9}" +
  ".psh-shade{position:absolute;inset:0;pointer-events:none;background:radial-gradient(70% 55% at 50% 38%,color-mix(in oklab,var(--psh-to) 55%,transparent),transparent 75%),linear-gradient(0deg,color-mix(in oklab,var(--psh-to) 85%,transparent),transparent 45%)}" +
  ".psh-lamp{position:absolute;left:-10%;right:-10%;bottom:-38%;height:70%;pointer-events:none;border-radius:50%;background:radial-gradient(closest-side,color-mix(in oklab,var(--psh-glow) 22%,transparent),transparent);filter:blur(10px);animation:psh-breathe 7s ease-in-out infinite}" +
  ".psh-grain{position:absolute;inset:0;pointer-events:none;opacity:.1;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}" +
  ".psh-inner{position:relative;z-index:1;height:100%;display:flex;flex-direction:column;align-items:center;text-align:center;padding:clamp(28px,5vw,64px) 20px clamp(24px,3vw,40px);pointer-events:none}" +
  ".psh-top{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center}" +
  ".psh-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.8}" +
  ".psh-eyebrow i{width:6px;height:6px;border-radius:50%;background:var(--psh-glow);box-shadow:0 0 12px var(--psh-glow)}" +
  ".psh-h{margin:20px 0 0;max-width:16ch;font-family:var(--font-heading,ui-serif,Georgia,serif);font-weight:400;font-size:clamp(46px,7.6vw,124px);line-height:.94;letter-spacing:-.03em;text-wrap:balance}" +
  ".psh-h em{font-style:italic;color:var(--psh-glow)}" +
  ".psh-line{display:block;overflow:hidden;padding-bottom:.06em}" +
  ".psh-line>span{display:block;transform:translateY(105%);transition:transform 1.2s cubic-bezier(.16,1,.3,1)}" +
  ".psh-in .psh-line>span{transform:none}" +
  ".psh-desc{margin:20px 0 0;max-width:46ch;font-size:clamp(15px,1.2vw,17px);line-height:1.55;font-weight:420;opacity:.82;text-wrap:balance}" +
  ".psh-fade{opacity:0;transform:translateY(12px);transition:opacity .9s ease,transform 1.1s cubic-bezier(.16,1,.3,1)}" +
  ".psh-in .psh-fade{opacity:1;transform:none}" +
  ".psh-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;margin-top:28px}" +
  ".psh-cta{display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 8px 0 22px;border-radius:999px;font-size:15px;font-weight:600;text-decoration:none;cursor:pointer;border:0;pointer-events:auto;" +
  "color:var(--psh-to);background:var(--psh-ink);box-shadow:0 14px 30px -12px rgba(0,0,0,.25);transition:transform .45s cubic-bezier(.3,1.5,.5,1),box-shadow .3s}" +
  ".psh-cta:hover{transform:translateY(-2px);box-shadow:0 20px 36px -12px rgba(0,0,0,.3)}" +
  ".psh-cta:active{transform:scale(.96)}" +
  ".psh-cta:focus-visible{outline:2px solid var(--psh-ink);outline-offset:3px}" +
  ".psh-cta b{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--psh-to);color:var(--psh-ink);transition:transform .45s cubic-bezier(.3,1.5,.5,1)}" +
  ".psh-cta:hover b{transform:rotate(-45deg)}" +
  ".psh-cta-secondary{padding:0 22px;color:var(--psh-ink);background:transparent;box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--psh-ink) 22%,transparent)}" +
  ".psh-cta-secondary:hover{background:color-mix(in oklab,var(--psh-ink) 6%,transparent);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--psh-ink) 32%,transparent)}" +
  ".psh-cta-secondary b{background:color-mix(in oklab,var(--psh-ink) 10%,transparent);color:var(--psh-ink)}" +
  ".psh-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:min(980px,100%);margin-top:32px;border-top:1px solid color-mix(in oklab,var(--psh-ink) 18%,transparent)}" +
  ".psh-stat{display:flex;flex-direction:column;padding:22px 8px 0;border-left:1px solid color-mix(in oklab,var(--psh-ink) 12%,transparent)}" +
  ".psh-stat:first-child{border-left:0}" +
  ".psh-num{display:block;font-weight:600;font-size:clamp(26px,3.2vw,46px);letter-spacing:-.04em;font-variant-numeric:tabular-nums;line-height:1}" +
  ".psh-lab{display:block;margin-top:8px;font-size:12.5px;opacity:.7}" +
  ".psh-band{position:relative;overflow:hidden;margin-top:12px;padding:30px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}" +
  ".psh-track{display:flex;width:max-content;animation:psh-drift 38s linear infinite}" +
  ".psh-band:hover .psh-track{animation-play-state:paused}" +
  ".psh-mark{flex:none;padding:0 clamp(28px,4vw,56px);font-size:clamp(20px,2vw,26px);color:var(--color-muted-foreground,#777);white-space:nowrap;transition:color .3s}" +
  ".psh-mark:hover{color:var(--color-foreground,#111)}" +
  ".psh-say{max-width:1100px;margin:0 auto;padding:clamp(64px,12vw,160px) 24px}" +
  ".psh-say-lab{display:block;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--psh-glow);text-align:center}" +
  ".psh-say p{margin:20px 0 0;text-align:center;font-family:var(--font-heading,ui-serif,Georgia,serif);font-weight:400;font-size:clamp(30px,4.2vw,62px);line-height:1.1;letter-spacing:-.025em;text-wrap:balance}" +
  ".psh-word{opacity:.16;transition:opacity .25s linear}" +
  "@keyframes psh-pulse{0%{transform:translateY(0)}100%{transform:translateY(270%)}}" +
  "@keyframes psh-drift{to{transform:translateX(-50%)}}" +
  "@keyframes psh-breathe{0%,100%{opacity:.75;transform:scaleX(1)}50%{opacity:1;transform:scaleX(1.06)}}" +
  "@media (max-width:720px){.psh-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.psh-stat:nth-child(3){border-left:0}.psh-stat:nth-child(n+3){margin-top:4px}.psh-root{padding:8px}.psh-card{border-radius:22px}}" +
  "@media (prefers-reduced-motion:reduce){.psh-col>i,.psh-track,.psh-lamp{animation:none}.psh-card,.psh-col,.psh-line>span,.psh-fade,.psh-cta,.psh-cta b{transition:none}.psh-word{opacity:1}.psh-fade{opacity:1;transform:none}.psh-line>span{transform:none}.psh-col{transform:none}.psh-card{clip-path:inset(0 0 0 0 round 30px)}}"

export default function PulseStripeHero({
  eyebrow = "Overnight freight, routed live",
  title = "Freight that moves *while the city sleeps.*",
  description = "Nightline plans every van, depot and dock door for the overnight run, and re-routes in seconds when a motorway closes at 2 a.m.",
  cta = { label: "Book a route review" },
  secondaryCta,
  stats = [
    { value: 1.2, decimals: 1, suffix: "M", label: "Parcels routed a night" },
    { value: 412, label: "Depots on the network" },
    { value: 99.2, decimals: 1, suffix: "%", label: "Delivered before 7 a.m." },
    { value: 38, suffix: "s", label: "Average re-route" },
  ],
  logos = ["Halvard Freight", "NORTHGATE", "Ostler & Co", "Basalt Rail", "kestrel", "Pinewell", "MERIDIAN", "Fathom Cold Chain"],
  statement = "Most networks plan the night at six and hope. Nightline keeps planning until the last van is back in the yard.",
  statementLabel = "Why Nightline",
  palette = "light",
  stripes = 16,
  height = "calc(100svh - 24px)",
  className,
}: PulseStripeHeroProps) {
  const root = React.useRef(null as HTMLElement | null)
  const [ready, setReady] = React.useState(false)
  const pal = typeof palette === "string" ? PULSE_PALETTES[palette] || PULSE_PALETTES.light : palette

  React.useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const raf = requestAnimationFrame(() => setReady(true))
    const ctx = gsap.context(() => {
      el.querySelectorAll(".psh-num").forEach((node, i) => {
        const s = stats[i]
        if (!s) return
        const out = node as HTMLElement
        if (reduce) {
          out.textContent = formatStat(s.value, s.decimals, s.prefix, s.suffix)
          return
        }
        const o = { v: 0 }
        out.textContent = formatStat(0, s.decimals, s.prefix, s.suffix)
        gsap.to(o, {
          v: s.value,
          duration: 2.2,
          delay: 0.9 + i * 0.12,
          ease: "power3.out",
          onUpdate: () => {
            out.textContent = formatStat(o.v, s.decimals, s.prefix, s.suffix)
          },
          scrollTrigger: { trigger: el.querySelector(".psh-card"), start: "top 85%", once: true },
        })
      })
      const ws = el.querySelectorAll(".psh-word")
      if (ws.length && !reduce) {
        gsap.to(ws, {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: el.querySelector(".psh-say p"), start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        })
      }
    }, el)
    return () => {
      cancelAnimationFrame(raf)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const n = Math.max(1, Math.round(stripes))
  return (
    <section
      ref={root}
      className={"psh-root" + (ready ? " psh-in" : "") + (className ? " " + className : "")}
      style={
        {
          "--psh-from": pal.from,
          "--psh-to": pal.to,
          "--psh-glow": pal.glow,
          "--psh-ink": pal.ink,
        } as React.CSSProperties
      }
    >
      <style>{CSS}</style>
      <div className="psh-card" style={{ height }}>
        <div className="psh-stripes" aria-hidden="true">
          {Array.from({ length: n }, (_, i) => (
            <span
              className="psh-col"
              key={i}
              style={{ transitionDelay: 0.25 + Math.abs(i - (n - 1) / 2) * 0.05 + "s" }}
            >
              <i style={{ animationDelay: stripeDelay(i, n) + "s" }} />
            </span>
          ))}
        </div>
        <div className="psh-lamp" aria-hidden="true" />
        <div className="psh-shade" aria-hidden="true" />
        <div className="psh-grain" aria-hidden="true" />
        <div className="psh-inner">
          <div className="psh-top">
            {eyebrow ? (
              <span className="psh-eyebrow psh-fade" style={{ transitionDelay: ".45s" }}>
                <i aria-hidden="true" />
                {eyebrow}
              </span>
            ) : null}
            <h1 className="psh-h">
              <span className="psh-line">
                <span style={{ transitionDelay: ".55s" }}>
                  {runs(title).map((r, j) =>
                    r.em ? <em key={j}>{r.text}</em> : <React.Fragment key={j}>{r.text}</React.Fragment>,
                  )}
                </span>
              </span>
            </h1>
            {description ? (
              <p className="psh-desc psh-fade" style={{ transitionDelay: ".75s" }}>
                {description}
              </p>
            ) : null}
            {cta || secondaryCta ? (
              <div className="psh-actions psh-fade" style={{ transitionDelay: ".9s" }}>
                {cta
                  ? React.createElement(
                      cta.href ? "a" : "button",
                      {
                        id: cta.id,
                        "data-cta": cta.dataCta,
                        className: ["psh-cta", cta.className].filter(Boolean).join(" "),
                        href: cta.href,
                        type: cta.href ? undefined : "button",
                        onClick: cta.onClick,
                      },
                      cta.label,
                      <b key="b" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M3 8h10M9 4l4 4-4 4"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </b>,
                    )
                  : null}
                {secondaryCta
                  ? React.createElement(
                      secondaryCta.href ? "a" : "button",
                      {
                        id: secondaryCta.id,
                        "data-cta": secondaryCta.dataCta,
                        className: ["psh-cta", "psh-cta-secondary", secondaryCta.className]
                          .filter(Boolean)
                          .join(" "),
                        href: secondaryCta.href,
                        type: secondaryCta.href ? undefined : "button",
                        onClick: secondaryCta.onClick,
                      },
                      secondaryCta.label,
                    )
                  : null}
              </div>
            ) : null}
          </div>
          {stats.length ? (
            <dl className="psh-stats psh-fade" style={{ transitionDelay: "1s", margin: 0 }}>
              {stats.map((s, i) => (
                <div className="psh-stat" key={i}>
                  <dt className="psh-lab" style={{ order: 2 }}>
                    {s.label}
                  </dt>
                  <dd
                    className="psh-num"
                    style={{ margin: 0 }}
                    aria-label={formatStat(s.value, s.decimals, s.prefix, s.suffix)}
                  >
                    {formatStat(s.value, s.decimals, s.prefix, s.suffix)}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
      {logos.length ? (
        <div className="psh-band" aria-label="Customers">
          <div className="psh-track">
            {[0, 1].map((copy) =>
              logos.map((name, i) => (
                <span
                  className="psh-mark"
                  key={copy + "-" + i}
                  aria-hidden={copy === 1 ? "true" : undefined}
                  style={MARKS[i % MARKS.length]}
                >
                  {name}
                </span>
              )),
            )}
          </div>
        </div>
      ) : null}
      {statement ? (
        <div className="psh-say">
          {statementLabel ? <span className="psh-say-lab">{statementLabel}</span> : null}
          <p aria-label={statement}>
            {words(statement).map((w, i) => (
              <React.Fragment key={i}>
                <span className="psh-word" aria-hidden="true">
                  {w}
                </span>{" "}
              </React.Fragment>
            ))}
          </p>
        </div>
      ) : null}
    </section>
  )
}
