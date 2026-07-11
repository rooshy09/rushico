# AGENTS.md

This repo is for the RushiCo website.

Read `PROJECT_PLAN.md` before making changes.

Rules:
- Do not build beyond the current requested phase.
- Do not add login, dashboards, payments, CMS, blog, AI chatbot, or extra backend unless explicitly asked.
- Keep the site focused on credibility, services, proof, and inquiry.
- Use honest wording only.
- Do not use fake testimonials, fake client logos, or fake “trusted by” claims.
- Project proof must be approved, safe, or hidden.
- If building the inquiry form, keep submissions private and do not expose secrets in frontend code.
- Prefer simple, clean, maintainable code over clever code.
- After changes, explain what changed, what was tested, and what still needs to be done.


## Design Reference Rules

Use `DESIGN_REFERENCES.md` as the visual source of truth.

Reference hierarchy:
1. Refokus = structure, interactions, project system, contact form
2. basement.studio = dark attitude, typography scale, proof grid, bold footer

Do not copy either site directly.

Build an original RushiCo design.

Avoid:
- sound
- fake awards
- fake testimonials
- fake client logos
- scroll-jacking
- overcomplicated 3D
- generic SaaS layout
- traditional boring navbar unless explicitly requested

Prioritise:
- minimal top controls
- premium dark hero
- selected builds proof strip
- scroll text reveal
- interactive project rows
- simple work filters
- global Start Project form
- strong final CTA

## Updated Design Decisions

The homepage proof strip should not use labels like "prototype", "product build", or "built for" under the main names. Show project/business names cleanly.

Refokus is the main interaction reference. basement.studio is only a secondary visual-attitude reference.

Use the Refokus-style bottom reveal CTA, not a regular boring footer.

Do not create a game-like homepage.
Do not add sound.
Do not overbuild 3D.



## Final Colour System

Use Charcoal + Bone + Ember as the RushiCo colour identity.

Do not default to purple/blue accents.

Core palette:

```css
--bg: #090A08;
--surface: #12130F;
--surface-soft: #1A1B16;
--text: #F1E8D2;
--muted: #9A927F;
--accent: #FF6A1A;
--accent-soft: #C86A2D;
--line: #2B2A22;