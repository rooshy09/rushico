# DESIGN_REFERENCES.md

## Main Direction

RushiCo should use Refokus as the primary structure and interaction reference, with basement.studio used as the secondary visual attitude reference.

The goal is not to copy either site directly.

The goal is to build an original RushiCo website that feels premium, dark, bold, interactive, credible, and easy to use.

RushiCo should feel like:

Refokus interaction system + basement dark boldness + RushiCo honest independent studio positioning.

---

## Final Colour Direction

RushiCo should not use purple/blue as the main brand accent.

Black and purple is overused in premium studio websites, and blue can make the site feel like a generic SaaS product.

The final RushiCo colour direction is:

> Charcoal + Bone + Ember

This should feel like a matte black digital studio with warm off-white typography and rare burnt-orange/ember accents.

The palette should feel:

- premium
- warm
- sharp
- serious
- crafted
- slightly intense
- not generic SaaS
- not a Refokus purple clone
- not pure black and white

### Core Palette

```css
--bg: #090A08;
--surface: #12130F;
--surface-soft: #1A1B16;
--text: #F1E8D2;
--muted: #9A927F;
--accent: #FF6A1A;
--accent-soft: #C86A2D;
--line: #2B2A22;

## Reference Priority

### Primary: Refokus

Use Refokus for:
- minimal top controls
- left slide menu
- premium hero structure
- scroll text reveal
- interactive project rows
- project hover expansion
- project filters
- clean contact/project inquiry form
- bottom CTA cards
- polished studio feeling

### Secondary: basement.studio

Use basement for:
- dark bold visual attitude
- huge typography
- logo/proof grid style
- strong capabilities section
- bold project visuals
- big footer/closing section
- memorable visual energy

---

## What Not To Copy

Do not copy:
- Refokus 3D logo exactly
- Refokus sound button
- basement video-game homepage
- basement scroll-jacking
- basement swearing
- fake awards
- fake testimonials
- fake client logos
- giant “Trusted by” claims before proof is approved
- overly complex 3D interactions
- anything that makes the site hard to use

---

## Core RushiCo Site Structure

Homepage:
1. Minimal top controls
2. Hero
3. Selected builds / proof strip
4. Scroll narrative statement
5. What we build
6. Featured work interactive list
7. Process
8. Testimonials if approved
9. Final CTA
10. Footer

Pages:
- `/`
- `/services`
- `/work`
- `/work/[slug]`

Global:
- Start Project modal/form
- Menu panel
- Reusable project data
- Reusable service data
- Reusable testimonial/proof data

---

## Navigation Direction

Use a Refokus-inspired top control layout instead of a normal navbar.

Desktop:
- Left: Menu pill
- Center: RushiCo mark/text
- Right: Start Project pill

Menu:
- opens as a left-side panel
- contains Home, Work, Services, About, Start Project
- may show service links underneath Services

Do not make the top feel like a boring SaaS navbar.

---

## Hero Direction

Use a dark premium hero inspired by Refokus, with some basement-style bold typography.

Hero should include:
- small label
- huge headline
- short subtext
- Start Project CTA
- View Work CTA
- optional abstract RushiCo visual

Do not add sound.
Do not build a full 3D toy yet.

Possible hero direction:
"Digital builds for brands that need to look sharper and move faster."

---

## Proof Strip Direction

Place social proof / selected builds near the top of the homepage.

Early wording:
- Selected builds
- Proof of work
- Built with

Initial items:
- EMBODY
- TutorCruise
- TCG Platform

Later, when approved:
- approved logos
- approved testimonials
- client/project names

Do not use "Trusted by" unless the proof is real and approved.

Use basement’s logo grid idea, but make it honest for RushiCo.

---

## Scroll Narrative Direction

Use a Refokus-style scroll word reveal section.

Behavior:
- words start around 25–35% opacity
- as the user scrolls, words reveal to 100%
- respect reduced-motion settings
- if reduced motion is enabled, show full text

Possible copy:
"A website should do more than exist online. It should make people trust you faster, understand what you offer, and feel confident taking the next step."

---

## Services Direction

Use basement’s capabilities section as inspiration.

RushiCo services:
1. Premium Websites
2. E-commerce / Shopify
3. Custom Digital Systems
4. AI Workflows / Product Prototypes

Each service should include:
- title
- short description
- example tags
- CTA

Keep it bold, scannable, and clear.

---

## Work / Project Direction

Use Refokus as the main reference for work/project interactions.

Default project row:
- project name on left
- short description in center
- tags/status on right

Expanded state:
- row expands vertically
- project-specific colour appears
- preview images appear
- View Project CTA appears
- tags and status remain visible

Desktop:
- hover and click supported

Mobile:
- tap/click expansion only

Basement can influence the visual size and boldness of the project previews.

---

## Project Filters

Add simple data-driven filters on the Work page.

Initial filters:
- All
- Websites
- E-commerce
- Custom Systems
- AI / Automation
- Product Builds
- Brand / Creative

Do not build complex search yet.

---

## Project Detail Pages

Each project page should include:
- project hero
- type
- status
- tags
- overview
- problem/opportunity
- what RushiCo built
- key features
- screenshot gallery
- CTA

Project pages should be honest.
If a project is in development or a prototype, label it clearly.

---

## Testimonials Direction

Use Refokus testimonial structure only when testimonials are real and approved.

Each testimonial can include:
- quote
- person name
- role/title
- company/project
- optional image/logo
- approval status

Only render approved testimonials.

If no testimonials exist, hide the section or show Selected Builds instead.

---

## Start Project Form Direction

Use the Refokus contact form as the main inspiration.

Form should include:
- name
- email
- business/project name
- project type
- budget range
- timeline
- project details
- submit button

Style:
- clean layout
- underlined inputs
- simple labels
- success state
- error state

The form should open globally from Start Project buttons.

Do not require login.

---

## Footer / Final CTA Direction

Use Refokus bottom CTA cards and basement’s giant footer energy.

Final CTA:
- View Work
- Start a Project

Footer:
- large RushiCo wordmark
- Work
- Services
- Start Project
- Email/contact
- copyright

Do not add a newsletter unless specifically needed.