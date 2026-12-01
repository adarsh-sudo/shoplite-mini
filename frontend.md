# frontend.md — Building UI That Feels Designed, Not Generated

> Put this file in your project root (or reference it from `CLAUDE.md`). Any agent or developer building UI in this project follows it on every task. The brief always wins: if the product owner specifies a look, follow it exactly. This file governs every axis the brief leaves open.

---

## 0. The one idea behind everything

Great UI is what people **feel**, not what they notice. The gap between good and great is never one dramatic decision. It is hundreds of small, deliberate choices: the hover state, the empty dashboard, the error at 3am on a bad connection, the words on a button.

"AI slop" is not ugly. It is **unchosen**. Every value came from a default instead of from the product. The cure is not decoration; it is intention. For every color, font, radius, animation, and sentence, you should be able to say *why this, for this product*.

Twelve dimensions separate good from great:

| # | Dimension | Good UI | Great UI |
|---|---|---|---|
| 1 | Visual hierarchy | Elements arranged | Eye guided without effort |
| 2 | Microinteractions | Buttons work | Every state communicates |
| 3 | White space | Content fits | Space creates meaning |
| 4 | Familiarity vs novelty | Generic template | Familiar structure, distinct voice |
| 5 | Consistency | Screens look similar | One living system |
| 6 | Emotional design | Task completed | User feels something |
| 7 | Invisible UI | Everything present | Only essentials remain |
| 8 | Empathy | Happy path only | Every state considered |
| 9 | Cognitive load | Everything at once | Think less, do more |
| 10 | Motion | Decoration | Communication |
| 11 | Onboarding | Feature tour | Value in under 60 seconds |
| 12 | Accessibility & ethics | Bolted on | Built for everyone, manipulates no one |

---

## 1. Mandatory workflow

Do not write UI code until steps 1–3 are done.

### Step 1 — Ground the design in the subject
State, in writing, before designing:
- **Subject:** what the product is, concretely.
- **Audience:** who uses it, in what context (desk, phone on a train, under stress, all day).
- **Primary job:** the one thing this screen must make easy.
- **Density:** an analyst dashboard can be dense; a consumer onboarding flow cannot. Audience dictates complexity.

Distinctive choices come from the subject's world: its industry, materials, vernacular, artifacts. A tool for surgeons, a kids' reading app, and a trading terminal must not look alike. If you could swap the logo and the design would still fit any other product, it isn't designed yet.

### Step 2 — Write a compact design plan
- **Color:** 4–6 named hex values with roles (see §3).
- **Type:** one or two families, their roles, and the scale (see §4).
- **Layout:** a one-sentence concept plus an ASCII wireframe. State alignment (left, centered, asymmetric) and why.
- **The memorable thing:** the single element where boldness is spent. Everything else stays quiet.

```
Example wireframe
┌───────────────────────────────────────────┐
│ logo                       nav   nav  [CTA]│
├───────────────────────────────────────────┤
│ Headline that states the value, big        │
│ Short supporting line                      │
│ [Primary action]  secondary link           │
│                         ┌───────────────┐  │
│                         │ live product  │  │
│                         └───────────────┘  │
└───────────────────────────────────────────┘
```

### Step 3 — Slop check the plan
Mentally run the same brief for a different, similar product. If you arrive at the same palette, fonts, or layout, those parts are defaults. Revise them and note what changed and why. Check against the tells in §2.

### Step 4 — Build to the quality floor
Tokens first, then components with every state, then screens. Semantic HTML, responsive from 375px, visible keyboard focus, reduced motion respected, WCAG AA contrast. This floor is never announced in the UI; it is just there.

### Step 5 — Critique and subtract
Screenshot and look at it. Squint test for hierarchy. Grayscale test. Then take one thing away (Chanel's rule: before leaving the house, remove one accessory). Run the pre-ship checklist in §15.

---

## 2. The slop catalog — recognize and avoid

These are legitimate only when the brief asks for them. Otherwise they are defaults, not choices.

### Visual tells
- Inter / Roboto / Arial / system-ui used because nothing was chosen.
- **The "alternative" trap:** Fraunces, Playfair, Space Grotesk, Instrument Sans, Clash Display, and JetBrains Mono for labels have become the *new* default of "distinctive" AI output. Picking from a famous-alternatives list is still not choosing. Choose from the subject.
- Purple/indigo gradient on white; purple-to-pink glows.
- Warm cream background (~`#F4F1EA`) + high-contrast serif + terracotta accent (~`#D97757`).
- Near-black background with one acid-green or vermilion accent.
- Broadsheet cosplay: hairline rules, zero radius, dense newspaper columns, for a product that is not a publication.
- **The SaaS card kit:** everything chopped into identical rounded cards, one radius on everything, the same `rgba(0,0,0,.1)` shadow under each, gradient washes as decoration.
- Nav → hero → three feature cards with icons → testimonial → footer, regardless of content.
- Big number + small label + stats row + gradient accent as the automatic hero.
- Radial blurry "glow blobs" behind the hero for atmosphere.
- Emoji or generic icon set as the only illustration.

### Template chrome tells
- Tracked-out ALL-CAPS eyebrow label above every heading.
- Numbered markers (01 / 02 / 03) on content that is not a sequence.
- Meta strings joined with middle dots: `Design · Code · 2026`.
- Labels built as `WORD — fragment` with a spaced em dash.
- A single word in the headline italicized, bolded, or recolored.
- `→` appended to every link and button.
- Monospace font for small data labels in a non-technical product.
- `#0B0B0B` / `#111` pretending to be black.

### Motion tells
- Fade-and-slide-up on every section as it scrolls into view.
- Hover lift + shadow on every card, including non-interactive ones.
- Scattered effects instead of one orchestrated moment.

### Copy tells
- "Submit", "Click here", "OK", "Learn more".
- "An error occurred. Please try again."
- "Loading…"
- Hype: "Supercharge your workflow", "Unlock the power of", "Seamless", "Revolutionary".
- Headlines that describe the product category instead of what the user gets.

### UX tells
- Empty states that are blank.
- Three equal-weight buttons on one screen.
- A 10-field form shown all at once.
- Only the happy path exists.

---

## 3. Color

### 3.1 Color models — use the right one for the job
- **RGB** (red, green, blue): *additive* mixing of light. What screens emit. Hex and `rgb()` live here.
- **CMYK** (cyan, magenta, yellow, black): *subtractive* mixing. Print only. Never design screen UI in CMYK.
- **HSB / HSV / HSL** (hue, saturation, brightness/value/lightness): the designer's model. Think in HSB, ship in hex or OKLCH. Prefer `oklch()` in CSS when building scales, since its lightness is perceptually even.

### 3.2 The six color categories
Every palette is built from these. Name the categories you're using in the design plan.

| Category | Character | Typical use |
|---|---|---|
| **Jewel tones** | Deep, saturated, rich (emerald, sapphire, amethyst, ruby, amber) | Premium, finance, luxury, confident brands |
| **Pastel tones** | High brightness, low saturation | Surfaces, tags, category fills, calm consumer products |
| **Earth tones** | Muted browns, clays, ochres, forest greens, slate blues | Wellness, sustainability, craft, education, trust |
| **Neutral tones** | Greys, taupes, off-whites, warm and cool | Backgrounds, text, borders: most of any UI |
| **Fluorescent tones** | Maximum saturation (magenta, cyan, lime, electric blue) | Accents only, in tiny doses; gaming, youth, alerts |
| **Shades** | Pure black and pure white | Maximum contrast anchors |

### 3.3 Proven UI combinations
- **Shade + Pastel:** black or near-black structure, soft pastel fills (blush, mint, powder blue, lavender) to categorize. Clean, modern, calm. Great for finance/invoicing tools.
- **Neutral + Earth:** sand/beige and white base, deep teal or forest primary, ochre and muted plum accents. Warm, human, trustworthy. Great for education, health, community.
- **Fluorescent + Shade:** white and very light grey base, one electric blue primary, orange and green as sharp semantic accents. Energetic, productive. Great for CRMs, task tools, dashboards.

### 3.4 Color harmony (on the wheel)
- **Monochromatic:** one hue, different saturation and brightness. Easiest to make elegant. An entire interface can be built from one hue.
- **Analogous:** neighbors on the wheel (red → red-orange → orange). Harmonious, low tension. Add a neutral so it doesn't get muddy.
- **Complementary:** opposite sides (violet ↔ yellow). High contrast and energy; let one dominate and use the other as the accent, often desaturated.
- **Split-complementary:** a base plus the two hues adjacent to its complement. Contrast with less clash than pure complementary.

### 3.5 Temperature carries emotion
- **Warm (active) colors** (reds, oranges, yellows, warm browns): urgency, energy, appetite, comfort. Use for calls to action, warnings, food, community.
- **Cool (passive) colors** (blues, cyans, teals, cool greys): trust, calm, focus, stability. Use for finance, health, productivity, security.
- Color choice is emotional architecture. Decide the feeling first, then the hues.

### 3.6 Building variations from one hue
- **Darker variation** (hover, pressed, dark text on tint): *increase saturation, decrease brightness.* Just lowering brightness alone produces muddy greys.
- **Lighter variation** (tints, backgrounds, selected rows): *lower saturation, increase brightness.*
- Near-greys for text and borders: take the brand hue, drag saturation toward the grey side. Tinted greys feel cohesive; pure `#888` feels unrelated.

### 3.7 The palette procedure
1. **Choose the base color.** The dominant brand color. Derive it from the subject, not from habit.
2. **Choose swatches near the base.** 2–3 steps lighter and darker for hover, active, focus, and selected states on buttons, links, and form elements.
3. **Choose the darkest color and greys.** Tinted with the base hue. Used for text, backgrounds, and visual weight in both light and dark themes.
4. **Add one accent** only if needed. One dominant + one sharp accent beats three equal colors.
5. **Add semantic colors:** success, warning, danger, info. Tune their saturation and brightness to sit in the same family as the palette.

### 3.8 Color rules
- Roughly 60% neutral surfaces, 30% supporting tones, 10% accent. The accent loses power every time it's used for decoration.
- **Semantics never change:** green = success, amber = caution, red = destructive, brand = primary action. A red "Save" button is a bug.
- **Color is never the only signal.** Errors get an icon + text. Charts get labels or patterns. ~1 in 12 men have color vision deficiency.
- **Design in grayscale first.** If hierarchy fails without color, color won't save it.
- Pure black text on pure white is harsh for long reading; a very dark tinted neutral is softer. But do not use a tinted near-black as a lazy "black" stand-in for brand marks where true black was intended.
- Dark mode is not inverted light mode: raise surface lightness to show elevation, desaturate bright accents slightly, and recheck every contrast pair.

---

## 4. Typography

Typography carries the personality of the page. It is the highest-leverage visual decision.

### 4.1 The font selection funnel
Work top to bottom; each layer narrows the field.

1. **Choose a source.** Google Fonts, Adobe Fonts, Fontshare, a foundry license, or the brand's own typeface. Check the license covers web and app embedding.
2. **Product, audience, and branding.** What does the subject's world already look like? Signage for transit, ledgers for accounting, labels for pharmaceuticals, children's book lettering. The face should feel native to that world.
3. **Scalability.** Does it hold up at 12px in a table *and* 72px in a hero? Check x-height, open apertures, distinguishable `Il1` and `0O`, tabular figures for numbers.
4. **Loading time.** Fonts cost performance. The **Doherty Threshold**: interactions under ~400ms keep users engaged; blocked text rendering eats that budget. Each weight and style is a separate file. Limit to what you actually use, prefer variable fonts, subset, `font-display: swap`, preload the critical file.
5. **Font attributes.**
   - *Format:* WOFF2 first (WOFF fallback). TTF/OTF are source formats; SVG fonts are obsolete.
   - *Style:* the personality of the letterforms: geometric, humanist, grotesque, slab, serif, rounded.
   - *Family size:* large families (many weights, widths, italics) give hierarchy without a second typeface.
   - *Combining:* pairing works through balanced contrast in letterform. Two similar sans-serifs look like a mistake.
6. **Font roles.** Assign explicitly: display, heading, body, UI/label, numeric/data, code. One family can fill several roles.
7. **Font fallback.** Always a full stack with metric-compatible fallbacks so layout doesn't jump: `font-family: "Chosen", "Close system match", sans-serif;` Consider `size-adjust` on the fallback `@font-face`.

→ **Font.** State the choice and the reason before writing code.

### 4.2 Scale and rhythm
- Use a ratio-based scale (e.g., 1.2 for dense apps, 1.25–1.333 for products, 1.5+ for editorial/marketing).
- Each level differs in **size AND weight**, not just one.
- Headings vs body need real weight contrast (e.g., 400 body vs 700+ heading). 400 vs 500 is invisible.
- Display text can use fluid sizing: `clamp(2.5rem, 6vw, 5rem)`, tight leading (1.0–1.15), slightly negative tracking.
- Body: 16px minimum (16px on mobile inputs prevents iOS zoom), line-height 1.5–1.7. Serif body gets a touch more line-height than sans.
- **Line length under ~75–80 characters** (`max-width: 65ch` is a good default).
- Small/caption text: slightly positive tracking, never below 12px, and never low-contrast grey on top of being small.
- Numbers in tables and dashboards: `font-variant-numeric: tabular-nums;`

### 4.3 Typographic restraint
- One family, or two clearly distinct ones. Three is almost always a mistake.
- When type is the visual, make the treatment itself part of the design: scale, width, cropping, alignment. Not a decorative accent on one word.
- Avoid: single-word color/italic accents, all-caps labels everywhere, unnecessary labels above content.
- Sentence case for UI. Title Case Everywhere Reads Like A Template.

---

## 5. Layout, hierarchy, and white space

### 5.1 Visual hierarchy: the eye's GPS
- Users form a visual impression in roughly 50 milliseconds. Hierarchy communicates before a word is read.
- Establish reading order with **size → weight → contrast → color → position**, in that priority.
- **One dominant action per screen.** One primary button; everything else secondary, tertiary, or a text link. Three equal buttons make the user guess.
- **Squint test:** blur your eyes. The first thing you see should be the most important thing.
- Contrast sets importance; white space amplifies it.

### 5.2 White space is a design element
- **Spacing scale on a 4/8px base:** 4, 8, 12, 16, 24, 32, 48, 64, 96. No arbitrary values like 13px or 27px.
- **Proximity signals relationship** (Gestalt). Related items sit close; sections breathe apart. Space *between* groups must be clearly larger than space *within* groups.
- Generous internal padding in buttons, inputs, and containers. Cramped padding reads as unfinished.
- Generous space signals confidence and quality; clutter reads as every element fighting for attention.

### 5.3 Structure is information
- Borders, dividers, numbering, labels, and containers must encode something true about the content, not decorate it.
- Not everything needs a card. Use cards when items are discrete, comparable, and actionable. Use plain lists, tables, or flowing sections otherwise.
- **Radius should vary with hierarchy:** small for inputs/chips, medium for containers, none or full depending on the product character. One radius on everything flattens hierarchy.
- **Shadows mean elevation.** Use 2–3 defined levels that reflect real stacking (resting, raised, overlay), not a shadow on every box.
- Asymmetry, full-bleed media, overlapping elements, and unusual grids are welcome when the content supports them. Default to left-aligned text for anything longer than a headline.

---

## 6. Consistency: a system, not a collection of screens

Consistency makes a product feel built by one thoughtful mind instead of ten people guessing. When patterns break unexpectedly, trust breaks with them.

- **Design tokens:** named variables for every color, space, radius, shadow, duration, and easing. `--color-brand`, never `#6C63FF` scattered through 200 files.
- **Component tiers:** Primary / Secondary / Danger / Text link. Every button in the product maps to one.
- **Icon language:** one icon set, one stroke weight, all outlined or all filled. Never mixed.
- **One motion language:** same easing curve family, similar durations.
- **Same action, same name everywhere:** a "Publish" button produces a "Published" toast, not "Success".
- When a new pattern is needed, add it to the system (and to `CLAUDE.md`), don't improvise it inline.

---

## 7. Familiarity vs novelty

- **Speak familiarly in structure; speak originally in voice.** Navigation, forms, tabs, breadcrumbs, bottom nav, and settings exist because users already know them. Don't reinvent what they do; reinvent how they feel.
- Personality lives in color, typography, motion, microcopy, illustration, and empty states, not in a restructured nav.
- **The "almost right" trap:** a UI that is 90% familiar but subtly wrong in one key pattern (a back button that doesn't go back, a checkbox that behaves like a radio) creates more friction than a completely new design.
- Benchmark the category. Know what users expect so you can choose exactly where to diverge for impact.
- Familiar enough to use instantly. Distinctive enough to remember.

---

## 8. Components: think in conditionals

Every component is a set of *if* statements. Designing only the default state is designing 1/8 of the component. Thinking in conditionals:
- ensures designs adjust to user input (long names, 0 items, 10,000 items, RTL text),
- prevents gaps in flows and use cases,
- adheres to established patterns,
- tells developers exactly how things look and behave,
- accounts for components that might appear (or not appear),
- considers every interaction that might take place.

### 8.1 Interactive element states (all required)
| State | What it communicates | Implementation guidance |
|---|---|---|
| Default | "I can be used" | Clear affordance |
| Hover | "I see you" | Subtle color shift or small lift; pointer devices only (`@media (hover: hover)`) |
| Active / pressed | "Got it" | Slight scale-down (~0.97) or deeper color; instant |
| Focus-visible | "You are here" (keyboard) | 2px brand-colored ring with offset; never `outline: none` without replacement |
| Disabled | "Not now, and why" | Muted, not-allowed cursor, explain why nearby; don't rely on opacity alone |
| Loading | "Working" | Keep width stable; inline spinner or progress inside the button; prevent double submit |
| Success | "Done" | Brief confirmation (check + label change), then return to rest |
| Error | "Here's what's wrong" | Color + icon + text; say how to fix |

### 8.2 Inputs
- Visible label always (placeholder is not a label).
- Focus: border/ring transition.
- Validate on blur, not on every keystroke; re-validate live once an error is shown.
- Error: red border + icon + message saying the exact problem and the correct format. A short shake is acceptable for wrong passwords, not for every field.
- Correct `type`, `inputmode`, and `autocomplete` attributes.

### 8.3 Data views
Every list, table, chart, and search result must have: **loading**, **empty**, **error**, **partial/slow**, **overflow** (very long text, huge counts), and **populated** states.

---

## 9. Motion: communication, not decoration

### 9.1 The test
Can you say in one sentence why this moves? "It tells the user what just happened" earns its place. "It looks cool" does not.

Motion answers four questions: *What just happened? What is happening now? Where did that come from / go? What will happen next?*

### 9.2 The 12 principles of UX in motion
1. **Easing:** objects accelerate and decelerate like physical things. Never linear for UI movement.
2. **Offset & delay:** staggered timing shows that items are related but distinct.
3. **Parenting:** child elements move in relation to their parent, showing hierarchy.
4. **Transformation:** an element morphs into its next state (button → progress → check), keeping continuity.
5. **Value change:** numbers count or tick to show that data changed.
6. **Masking:** revealing/hiding parts of an element changes its meaning without a jump cut.
7. **Overlay:** layers slide over each other to show what's on top and what's beneath.
8. **Cloning:** a new element emerges from an existing one, showing where it came from.
9. **Obscuration:** blurring/dimming the background focuses attention on a foreground layer.
10. **Parallax:** layers moving at different speeds convey depth. Use sparingly; it's frequently decorative.
11. **Dimensionality:** elements flip, fold, or have depth, implying where they live spatially.
12. **Dolly & zoom:** moving into or out of content conveys navigation into detail or back out.

### 9.3 Rules
- **Durations:** 100–150ms for micro feedback (hover, press, toggle), 200–300ms for component transitions, up to ~400ms for large panels/page transitions. Longer feels sluggish.
- **Easing:** one family across the product. Ease-out for entering (`cubic-bezier(0.16, 1, 0.3, 1)` is a good expressive ease-out), ease-in for exiting, ease-in-out for movement on screen.
- **Spatial logic:** a panel from the right slides from the right and exits to the right. Modals scale from ~0.96 + fade in.
- **One orchestrated moment beats twenty scattered ones.** If there is an entrance sequence, it happens once, on the hero or the primary content. No fade-up on every section.
- Motion that responds to user action (open, expand, confirm, reorder) is welcome. Unprompted ambient motion is rare and purposeful.
- Animate `transform` and `opacity` only, for performance.
- **Always** respect reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- Consistent motion becomes brand identity, as recognizable as a palette.

### 9.4 Tool choice (when going beyond CSS)
| Need | Tools |
|---|---|
| Non-real-time UI/web graphic animations | Lottie Creator, LottieLab, Jitter, After Effects (film/motion graphics) |
| Interactive, state-driven animations | Rive |
| Real-time 3D web graphics | Spline |
| UI interactions and transitions | Origami Studio, Flinto (mobile micro-interactions) |
| Multi-screen animated prototypes | Principle, Figma, ProtoPie (gestures, IoT) |
| Animated production web pages | Webflow, Framer |
| In code | CSS transitions/keyframes for HTML; a motion library (e.g., Motion for React) for layout and gesture animation; View Transitions API for page-level continuity |

---

## 10. Emotional design and microcopy

Structural design is logical and copyable. Emotional design is human, and it's what turns users into fans.

### 10.1 Writing rules
- Words exist to make the interface easier to understand and use. Each piece of copy does one job.
- Write from the user's perspective in plain language. "Manage notifications", not "Webhook config".
- Active voice, sentence case, plain verbs, no filler, no hype.
- **Buttons say exactly what happens:** "Save changes", "Send invoice", "Delete project". Never "Submit" or "OK".
- **Headlines state what the user gets**, specifically, not a vague aspiration.
- Tone matches brand and audience. Playful is fine for a habit tracker; not for a payroll error.

### 10.2 Replacements
| Generic | Better |
|---|---|
| Submit | Create account / Send message / Save changes |
| An error occurred | Couldn't save your changes. You're offline, but your work is kept on this device. |
| Please try again | Say what to try: "Check the card number and expiry date." |
| Loading… | A skeleton of the real content (no text needed) |
| Are you sure? | Delete "Q3 report"? This can't be undone. |
| Success! | Invoice sent to Priya. |
| No results | No projects match "brnad". Check the spelling or clear filters. |
| Invalid input | Enter a date like 14/08/2026. |

### 10.3 Errors and emptiness
- Errors explain what happened, don't blame the user, and give a clear path forward. They are specific, not apologetic or vague.
- An empty screen is an invitation to act: what goes here, why it's useful, and the one action to start.

### 10.4 Delight, with restraint
- **Completion ceremonies:** finishing something meaningful should feel rewarding (a brief animation, a warm confirmation). Reserve it for real milestones, not every save.
- **Signature moments:** one ownable detail (a mascot, a sound, an empty-state illustration style, a characteristic transition) becomes the brand.
- **Organic cues:** rounded forms, softer color, and human imagery signal approachability; sharp, cold geometry signals precision. Choose per subject.
- Micro-interactions should be almost invisible. If users consciously notice an animation every time, it's too much.

---

## 11. Invisible UI and cognitive load

Human working memory is strictly limited (Cognitive Load Theory, John Sweller). Every element spends a slice of it.

- **The removal test:** before adding any element, ask whether the user could complete their goal without it. If yes, it doesn't belong.
- **Hick's Law:** decision time grows with the number of choices. Fewer, better options → faster, more confident decisions.
- **Chunking:** break long forms and flows into labelled steps of 3–5 items. Show progress ("Step 2 of 3").
- **Smart defaults:** pre-fill what you can know (country from locale, name from account). Every field not filled is a decision saved.
- **Defaults over options:** decide for users; let power users override.
- **Progressive disclosure:** essentials visible, advanced behind a clearly labelled expander. Never hide what's needed for the primary task.
- **Eliminate extraneous load:** inconsistent patterns, visual noise, and ambiguous labels all cost attention.
- **Social sign-in** removes password creation for those who want it; keep email as an option.
- **Silence is a feature:** no badge, banner, modal, or toast unless it earns the interruption.
- Heuristics: flag any view with more than ~5 visible fields at once, more than 2 equal-weight actions, or more than ~7 top-level nav items.

---

## 12. Empathy: design every micro-moment

Good UI designs the happy path. Great UI designs the first visit, the fiftieth, the error, the empty state, and the slow load. These unnoticed moments are where trust is built or quietly destroyed.

- **Empty states:** welcoming, specific illustration or icon, one headline, one line of guidance, one primary action.
- **Loading:** skeleton screens that match the loaded layout exactly (same lines, widths, heights, item count) so nothing jumps. Reserve spinners for short, inline, unknown-shape waits. Show progress for long operations. Keep perceived response under the ~400ms Doherty threshold with optimistic UI where safe.
- **Errors:** inline, near the cause, with recovery. Preserve user input; never wipe a form on error.
- **Graceful degradation:** plan for offline, slow network, failed images (fixed aspect-ratio boxes + alt text), partial data, and timeouts.
- **Edge content:** 60-character names, zero items, 10,000 items, missing avatar, long translations.
- **The 404 page:** helpful, on-brand, with a way back.
- **The 50th interaction:** keyboard shortcuts, a command palette (⌘K), bulk actions, saved preferences, remembered state. Beginners never see this layer; power users are rewarded for growing into the product.

---

## 13. Onboarding: race to the aha moment

Onboarding ends at **activation**, the moment a user first experiences core value. Everything before that is a race to get there, ideally in under 60 seconds.

- **Persona-first, not feature-first:** ask one or two questions ("What brings you here?") and tailor the path.
- **Learn by doing:** drop users into a real or sample workspace with guided first actions instead of a slide carousel.
- **Defer account creation** until value is felt, where the product allows it.
- **Just-in-time guidance:** contextual hints when a user reaches a feature, not a tour upfront.
- **Progress indicators** for multi-step setup; always show the finish line; always allow skip.
- **Empty states double as onboarding:** the first empty workspace teaches what to do.

---

## 14. Accessibility and ethical design

Accessibility is a quality signal built in from the first wireframe, not a checkbox at the end. Ethical design is how products earn trust instead of being tolerated.

### 14.1 Accessibility requirements
- **Contrast:** WCAG AA minimum: 4.5:1 for normal text, 3:1 for large text (≥24px, or ≥18.7px bold) and for UI component boundaries/icons. Aim for AAA (7:1) on body text. Calculate, don't guess; fix by adjusting lightness, not hue.
- **Color is never the only signal.**
- **Keyboard:** everything operable by keyboard in a logical order; visible `:focus-visible` ring; no keyboard traps; focus moves into modals and returns on close; skip-to-content link.
- **Semantic HTML:** `<button>` for actions, `<a>` for navigation, `<nav>`, `<header>`, `<main>`, `<article>`; exactly one `<h1>`, no skipped heading levels; no `<div onclick>`.
- **Forms:** every input has an associated `<label>`; errors linked with `aria-describedby`; required fields marked in text, not just `*` color.
- **Images:** meaningful `alt` text; decorative images `alt=""`.
- **ARIA:** only where native semantics can't do the job; live regions for async status messages and toasts.
- **Touch targets:** at least 44×44px, with spacing between adjacent targets.
- **Motion:** respect `prefers-reduced-motion`; nothing flashes more than 3 times per second.
- **Zoom:** layout works at 200% zoom and 320px width without horizontal scroll; use `rem` for type.

### 14.2 Ethical design — no dark patterns
- No pre-ticked consent or marketing boxes.
- Cancelling is as easy as subscribing; no buried cancel flows or guilt-trip copy ("No, I don't like saving money").
- Clear consequences on cancellation and deletion (what's lost, when, whether it's reversible, how long data is kept).
- No fake urgency, fake scarcity, hidden costs, disguised ads, or confirmshaming.
- Consent choices presented with equal visual weight.
- Dark patterns increasingly carry regulatory risk (FTC enforcement, the EU Digital Services Act, GDPR). Treat them as liabilities, not growth tactics.

Build for the full range of human ability. Manipulate no one.

---

## 15. Responsive design

- Design at 375px first, then scale up. Test at 375, 390, 768, 1024, 1280, and 1440+.
- No horizontal page scroll. Wide tables, code, and charts scroll inside their own `overflow-x: auto` container or collapse into stacked rows.
- Inputs at 16px+ on mobile.
- Primary actions within thumb reach on phones; avoid hover-only interactions (provide tap equivalents).
- Fixed sidebars become drawers or bottom navigation on small screens.
- `max-width: 100%` on media; use `aspect-ratio` to prevent layout shift.
- Respect safe-area insets on mobile (`env(safe-area-inset-*)`).

---

## 16. Token template

Adapt values to the design plan. Every value below is a placeholder to replace with a *chosen* one. Never ship these defaults unchanged.

```css
:root {
  /* ── Color: semantic roles (document the reason for each) ── */
  --color-brand:            #______; /* primary action, key highlights */
  --color-brand-hover:      #______; /* +saturation, −brightness */
  --color-brand-active:     #______;
  --color-brand-subtle:     #______; /* −saturation, +brightness: tints, selected rows */
  --color-accent:           #______; /* one sharp accent, used sparingly */

  --color-bg:               #______; /* page */
  --color-surface:          #______; /* panels */
  --color-surface-raised:   #______; /* popovers, menus */
  --color-border:           #______; /* hue-tinted neutral */
  --color-border-strong:    #______; /* input boundaries: ≥3:1 vs background */

  --color-text:             #______; /* ≥7:1 on bg */
  --color-text-secondary:   #______; /* ≥4.5:1 on bg */
  --color-text-on-brand:    #______; /* ≥4.5:1 on brand */

  --color-success:          #______; /* always means success */
  --color-warning:          #______; /* always means caution */
  --color-danger:           #______; /* always means destructive */
  --color-info:             #______;

  /* ── Type ── */
  --font-display: "Chosen Display", "Metric-matched fallback", serif;
  --font-body:    "Chosen Body", "Metric-matched fallback", sans-serif;

  --text-xs:   0.75rem;
  --text-sm:   0.875rem;
  --text-base: 1rem;
  --text-lg:   1.25rem;
  --text-xl:   1.563rem;
  --text-2xl:  1.953rem;
  --text-3xl:  2.441rem;
  --text-display: clamp(2.5rem, 6vw, 4.768rem);

  --leading-tight: 1.1;
  --leading-snug: 1.3;
  --leading-body: 1.6;

  --weight-regular: 400;
  --weight-medium: 500;
  --weight-bold: 700;

  --measure: 65ch;

  /* ── Space (4/8 base) ── */
  --space-1: 4px;  --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
  --space-6: 24px; --space-8: 32px;  --space-12: 48px; --space-16: 64px;
  --space-24: 96px;

  /* ── Radius: varies by hierarchy ── */
  --radius-sm: 4px;   /* inputs, chips */
  --radius-md: 8px;   /* buttons, small containers */
  --radius-lg: 16px;  /* large containers, sheets */
  --radius-full: 9999px;

  /* ── Elevation: real stacking only ── */
  --shadow-raised:  0 1px 2px hsl(var(--shadow-hue) / 0.08), 0 2px 8px hsl(var(--shadow-hue) / 0.06);
  --shadow-overlay: 0 8px 32px hsl(var(--shadow-hue) / 0.16);

  /* ── Motion ── */
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in:     cubic-bezier(0.7, 0, 0.84, 0);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --duration-fast: 120ms;
  --duration-base: 220ms;
  --duration-slow: 360ms;
}

/* System dark theme unless user forced light */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { /* dark overrides; recheck every contrast pair */ }
}
/* Explicit dark theme */
:root[data-theme="dark"] { /* same dark overrides */ }

/* Focus */
:where(a, button, input, select, textarea, [tabindex]):focus-visible {
  outline: 2px solid var(--color-brand);
  outline-offset: 2px;
}
```

Every time a lasting design decision is made (font, color, pattern), record it in this file or `CLAUDE.md` so later work follows it.

---

## 17. Pre-ship checklist

Run on every feature, not just before launch. Report failures with file path and line, then fix them.

**Intent**
- [ ] Subject, audience, and primary job written down; design derives from them
- [ ] One memorable element; everything else restrained
- [ ] None of the §2 tells present unless the brief requested them
- [ ] Removed at least one unnecessary element in critique

**Visual system**
- [ ] Fonts deliberately chosen, with reasons; full fallback stacks; only used weights loaded
- [ ] All colors via tokens; no hardcoded hex in components
- [ ] Palette follows base → near swatches → darkest/greys → accent → semantics
- [ ] Type scale consistent; no rogue font sizes; line length ≤ ~80ch
- [ ] Spacing on the 4/8 scale; radius and shadows from tokens and tied to hierarchy
- [ ] Hierarchy passes squint and grayscale tests; one primary action per screen

**States**
- [ ] Every button: hover, active, focus-visible, disabled, loading, success
- [ ] Every input: label, focus, valid, invalid with specific message
- [ ] Every data view: loading skeleton, empty with CTA, error with recovery, overflow
- [ ] Offline/slow/failed-image behavior defined
- [ ] Destructive actions confirm with clear consequences

**Motion**
- [ ] Every animation has a one-sentence reason
- [ ] Consistent easing and durations (≤ ~400ms)
- [ ] At most one orchestrated unprompted motion moment
- [ ] `prefers-reduced-motion` respected

**Accessibility & ethics**
- [ ] Contrast AA everywhere (text 4.5:1, large text/UI 3:1), checked in both themes
- [ ] Color never the only signal
- [ ] Full keyboard operability, visible focus, focus management in dialogs
- [ ] Semantic HTML; one `<h1>`; no skipped headings; alt text; labelled inputs
- [ ] Touch targets ≥ 44×44px
- [ ] No dark patterns; cancel as easy as sign-up

**Responsive**
- [ ] No overflow at 375px; wide content scrolls in its own container
- [ ] Mobile inputs ≥ 16px; no hover-only interactions

**Copy**
- [ ] No "Submit", "Click here", "OK", "Learn more", "An error occurred", "Loading…"
- [ ] Buttons name the action; the same action keeps the same name throughout
- [ ] Errors say what happened and how to fix it
- [ ] Headlines state what the user gets, in plain language, no hype

**Cognitive load & onboarding**
- [ ] No view shows more than ~5 fields or 2 equal actions without chunking/disclosure
- [ ] Smart defaults applied
- [ ] First-run path reaches core value quickly; tours are skippable; empty states teach

---

## 18. Five laws to remember when everything else is forgotten

1. **Obsess over the moments no one notices.** Hover states, loading screens, error messages: that's where trust is built or broken.
2. **Earn trust through consistency.** Every pixel follows the system, and the system never breaks without a reason.
3. **Create emotion through restraint.** Knowing what to remove is as powerful as knowing what to add.
4. **Design for the 50th interaction, not just the first.** The product should feel smarter as the user grows into it.
5. **Make the interface disappear.** When users forget they're using software and just feel they're getting something done, the design has won.

> The best UI is the one nobody talks about. People just say it feels good, and can't quite explain why.
