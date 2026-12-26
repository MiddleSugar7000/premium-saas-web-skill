# Principles: why a page feels premium, trustworthy and easy

The recipes in the other files say *how*. This file says *why*, so you can make good calls the recipes don't cover. Each entry has three parts: what research found, the rule it gives the page, and the source. Read it once per page, before you plan sections (workflow step 2), and use the rules as tie-breakers when two options both look fine.

Two warnings about the evidence. Most "landing page psychology" online is single-company A/B tests with no sample sizes. The entries here lean on peer-reviewed work or large studies, and say so when they don't. And every effect has conditions: a rule that helps a $9 utility can hurt an enterprise contract. Treat these as strong defaults, not laws.

## 1. The first 50 milliseconds

**Simple + familiar wins the first glance.** People rate a site's beauty in 17–50 ms, and two things drive it: low visual complexity and high *prototypicality* (it looks like what a site of this kind usually looks like). Unusual layouts grab attention but are rated less appealing. *(Tuch et al. 2012, Google Research; Univ. of Twente follow-up 2018)*
→ **Rule: familiar skeleton, distinctive skin.** Keep the expected structure (nav top, value prop + CTA above the fold, product visible, pricing where people look for it). Spend the originality on illustration, type, color and the product mockup, never on where things are. This is also the evidence for a calm first screen: when unsure, remove. If the hero needs a second look to find the CTA, it's too clever.

**Beauty is read as usability.** Users rate attractive interfaces as easier to use, even when they're identical in function, and forgive small faults in them. *(Kurosu & Kashimura 1995; Tractinsky 2000; NN/g "aesthetic-usability effect")*
→ **Rule:** polish is not decoration, it's a trust and usability signal. The flip side: a beautiful page hides usability problems from *your* review too. Run the polish pass (`shared/polish.md`) as a checklist, not by eye.

**Curves feel safe, sharp corners feel like a warning.** People prefer objects with curved contours over the same object with sharp angles; sharp angles are processed as mild threat. *(Bar & Neta 2006, Psychological Science)*
→ **Rule:** round everything a hand would touch (buttons, cards, inputs, chips). Keep sharp edges only where you *want* tension (Editorial Mono's hairline grid). Use a smooth, continuous corner where supported (`corner-shape: squircle`, recipe in `shared/polish.md`): a circular-arc corner has a visible "kink" where the straight edge meets the curve, and the continuous (G2) one reads as more expensive without anyone knowing why.

## 2. Reading: fluency, fatigue and scanning

**Easy to read = believed, liked and seen as low-effort.** The same statement in higher contrast is judged *more likely true*. The same recipe in a hard-to-read font is judged to take more time and skill, and people are less willing to try it. *(Reber & Schwarz 1999; Song & Schwarz 2008)*
→ **Rules:**
- Body text contrast ≥ 4.5:1, ideally 7:1. Dimmed text is for *secondary* lines, never for the claim you need believed.
- Onboarding, setup steps, "how it works", pricing details: the easiest type on the page. Hard-to-read type makes your product feel hard.
- The reverse is a tool too: a display face with friction (a high-contrast serif, a handwritten note) signals craft. Use it only where you *want* "this took skill", at headline size, never in instructions.

**Line length and leading set the reading fatigue.** Body text reads best at 50–75 characters per line; in testing, users bounced back from pages with long lines. Line-height around 1.5 for body. *(Baymard Institute)*
→ **Rule:** `max-width: 65ch` on every paragraph block, `line-height: 1.5–1.65` for body, `1.0–1.15` for display. Center-aligned text only up to ~3 lines; anything longer is left-aligned.

**People read headings, not pages.** The most efficient scanning pattern is the "layer cake": eyes jump from heading to heading and dip into the body only when a heading earns it. Without strong headings, people fall back to the F-pattern and miss the right side and the bottom. *(NN/g eyetracking, 2006–2020)*
→ **Rule: the headings alone must tell the story.** Read only the H1 and H2s top to bottom: they should make the full pitch. "Features" or "Why us" fails; "Answers every call in under a second" passes. Put the information-carrying words first in each heading and label.

**Banner blindness.** Anything that *looks* like an ad (boxed, saturated, off to the side, animated) gets skipped, even when it's your own important content. *(NN/g)*
→ **Rule:** don't style real content like a promo banner. A discount or notice reads better as plain text in the flow than as a bright box.

## 3. Trust

**Polish is the trust signal.** A typo, a misaligned element or an inconsistent icon looks suspicious, especially near payment. *(Stripe checkout guidance; Fogg et al., Stanford web credibility studies)*
→ **Rule:** alignment and consistency come before effects. A page with one grid, one icon set and one radius scale beats a page with more motion.

**Specific beats impressive.** Pages that convert use a specific number instead of a claim, runnable code or the real UI instead of a screenshot, and a CTA that doesn't talk down to the reader. *(Evil Martians, study of 100+ dev-tool landing pages, 2025)*
→ **Rule:** "Saves 6 hours a week for a 10-person team" beats "Boost productivity". If you don't have the number, ask the user or list it as an assumption, never invent it.

**A small honest flaw can raise trust.** When minor negative information comes *after* positive information, it can increase preference, because it makes the positives credible (the "blemishing effect"). *(Ein-Gar, Shiv & Tormala 2012, Journal of Consumer Research)*
→ **Rule:** a short "who it's not for" or "what it doesn't do yet" line near the end (FAQ, pricing) helps. Keep it small and after the strengths; leading with it backfires.

**Social proof can backfire.** "Many visitors steal petrified wood" *increased* theft about fourfold versus "please don't take the wood". Describing a common bad behavior normalizes it. *(Cialdini et al. 2006, Petrified Forest)*
→ **Rules:** never write "Most teams waste 40% of their time in meetings" as a hook if you want people to stop doing it; describe the good norm ("Teams on X spend …"). Small numbers are anti-proof: "Join 37 users" reads as "nobody uses this". If the real number is small, show a named quote instead of a count.

**Badges only work when recognized.** Users don't distinguish badge types; trust comes from brands they already know (Norton, payment-network logos), and the effect matters most for security-anxious users and near payment. One test saw a form convert *better without* a seal. *(Baymard; CXL trust-seal study)*
→ **Rule:** security cues go next to the action they reassure (payment, sign-up, data upload), not in the hero. Prefer plain statements of fact ("Your keys are encrypted at rest. We never see them.") over generic badges.

## 4. Decisions and pricing

**Choice overload is real only under conditions.** Meta-analyses disagree: the average effect across studies is near zero, but it appears reliably when options are complex, hard to compare, the user has no prior preference, or they want to pick fast. *(Scheibehenne et al. 2010; Chernev et al. 2015)*
→ **Rule:** the number of plans matters less than how *comparable* they are. Three tiers that differ on one or two named axes (seats, usage) beat three tiers with 20-row feature tables. Mark one "most chosen" only if it's true.

**The middle option attracts.** People favor the option in the center of a row ("center-stage"), and a compromise between extremes ("compromise effect"). *(Valenzuela & Raghubir 2009; Simonson 1989)*
→ **Rule:** put the plan you'd recommend in the middle. An extra "decoy" tier designed only to push people is manipulation; don't build one.

**Show the full price early.** In a field experiment with millions of StubHub users, hiding fees until checkout raised spending by roughly a fifth, and the practice has since drawn bans and lawsuits. It works by misleading people. *(Blake, Moshary, Sweeney & Tadelis 2021, Marketing Science)*
→ **Rule: no drip pricing, ever.** Total on the button ("Subscribe · €24/mo", "Add to cart · €18.40"), taxes and fees stated up front. The honest version also removes the last-second doubt that kills checkouts.

**Visible effort raises perceived value.** People preferred a slower search that *showed* the work ("checking 132 airlines…") over an instant one with the same results. *(Buell & Norton 2011, Management Science, "the labor illusion")*
→ **Rule:** for anything that takes > 1 s (AI generation, imports, analysis), show real steps with progress, not a spinner. Never fake a delay: show work that is actually happening.

**Started progress gets finished.** A loyalty card with 2 of 10 stamps pre-filled was completed by 34% of customers vs 19% for an empty 8-stamp card (same 8 purchases needed). People also speed up as they near a goal. *(Nunes & Drèze 2006; Kivetz, Urminsky & Zheng 2006, goal-gradient)*
→ **Rule:** onboarding checklists start with step 1 already done (account created ✓). Progress bars should count real steps.

**People remember the peak and the end.** Experiences are judged mostly by their most intense moment and their final moment, not their average. *(Kahneman et al. 1993, peak-end rule)*
→ **Rule:** the page needs one deliberate peak (the strongest product moment) and a strong close (final CTA section with the best visual). A great hero with a limp footer feels worse than a good hero with a great finish.

**Speed perception.** Below ~400 ms response, people stay in flow; above it they notice the wait. Skeleton screens and immediate feedback make waits feel shorter than spinners. *(Doherty & Thadani 1982, IBM; NN/g on response times)*
→ **Rule:** every click answers within 100 ms visually (pressed state, optimistic UI), even if the data takes longer.

## 5. Measuring: what tests actually teach

- **Novelty effect.** A redesign often wins its first week because it's new; the lift can vanish within weeks. Run tests across at least two full weekly cycles and compare the first and second halves.
- **CTR lies.** In one B2B SaaS test, a light page got ~17% more clicks but ~42% fewer conversions than the dark one. Measure the outcome you care about (sign-ups that activate, paid accounts), not clicks. *(Search Engine Land, 2025)*
- **"Best practices" lose sometimes.** Removing a hero image, the nav, or a trust seal has each *won* in published tests. The lesson isn't "remove images", it's that every element must have a job; an element without one costs attention.

## 6. The line we don't cross

These work in the short term and erode trust: fake urgency (countdowns that reset), fake scarcity, invented social proof, hidden fees, pre-checked add-ons, "No thanks, I don't like saving money" decline links, cancellation harder than sign-up. Many are now illegal in the EU (DSA, Omnibus Directive) and under FTC rules. The skill never builds them, even on request; say why and offer the honest version.

## Sources

- Tuch et al. 2012, visual complexity & prototypicality: https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- Baymard, line length: https://baymard.com/blog/line-length-readability
- NN/g layer-cake: https://www.nngroup.com/articles/layer-cake-pattern-scanning/ · F-pattern: https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
- Schwarz, fluency, beauty & truth: https://dornsife.usc.edu/norbert-schwarz/wp-content/uploads/sites/231/2023/12/18_ch_Schwarz_Fluency_beauty_truth.pdf · Song & Schwarz: https://dornsife.usc.edu/norbert-schwarz/wp-content/uploads/sites/231/2023/12/10_TP_Song__Schwarz_Easy.pdf
- Stripe checkout best practices: https://stripe.com/resources/more/checkout-screen-best-practices
- Evil Martians, 100 dev-tool landing pages: https://evilmartians.com/chronicles/we-studied-100-devtool-landing-pages-here-is-what-actually-works-in-2025
- Cialdini et al. 2006: https://research.fs.usda.gov/treesearch/45277
- Baymard site seals: https://baymard.com/blog/site-seal-trust · CXL trust seals: https://cxl.com/research-study/trust-seals/
- Scheibehenne et al. 2010: https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf · Chernev et al. 2015: https://www.kellogg.northwestern.edu/faculty/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual
- Blake et al. 2021, StubHub drip pricing: https://faculty.haas.berkeley.edu/stadelis/AIP.pdf
- Buell & Norton 2011: https://pubsonline.informs.org/doi/10.1287/mnsc.1110.1376
- Nunes & Drèze 2006: https://ideas.repec.org/a/oup/jconrs/v32y2006i4p504-512.html
- Light vs dark landing test: https://searchengineland.com/landing-page-best-practices-wrong-465988
- Not re-checked online when this file was written (well-established, cite from the papers): Bar & Neta 2006; Ein-Gar, Shiv & Tormala 2012; Kurosu & Kashimura 1995; Valenzuela & Raghubir 2009; Simonson 1989; Kahneman et al. 1993; Kivetz et al. 2006; Doherty & Thadani 1982.
