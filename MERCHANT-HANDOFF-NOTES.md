# Agentic Engines Shopify theme handoff

## Implemented locally
- Replaced Dawn's stock homepage with four custom Shopify-native sections in [templates/index.json](/Users/AlexClaw/Documents/agentic-engines-shopify/templates/index.json).
- Added reusable homepage components and real Dawn-compatible AJAX add-to-cart forms for assigned products.
- Built the hero, three-category product section with Workflow Pack switching, reassurance strip, and final bundle CTA.
- Added fallback handle and price settings so the theme can be wired quickly once products exist in Shopify.

## Merchant-specific steps still required
- Upload or connect this theme to the target Shopify store.
- Create or confirm these products and handles in Shopify admin:
  - `install-kit-baseplate`
  - `chief-of-staff-workflow-pack`
  - `thought-leadership-workflow-pack`
  - `solo-operator-workflow-pack`
  - `tuning-kit`
  - `starter-bundle`
- In the Theme Editor, assign the real products for:
  - Hero bundle
  - Install Pack
  - Each Workflow Pack block
  - Tuning Kit
  - Final CTA bundle
- Confirm live pricing, compare-at pricing, and product titles once products are created.
- Add any real product media if the merchant wants product imagery beyond the paper-stack UI treatment.
- Finish merchant-owned store setup: payments, shipping, taxes, policies, domain, and final launch QA.

## Files to review
- [sections/ae-hero.liquid](/Users/AlexClaw/Documents/agentic-engines-shopify/sections/ae-hero.liquid)
- [sections/ae-product-categories.liquid](/Users/AlexClaw/Documents/agentic-engines-shopify/sections/ae-product-categories.liquid)
- [sections/ae-reassurance-strip.liquid](/Users/AlexClaw/Documents/agentic-engines-shopify/sections/ae-reassurance-strip.liquid)
- [sections/ae-final-cta.liquid](/Users/AlexClaw/Documents/agentic-engines-shopify/sections/ae-final-cta.liquid)
- [snippets/ae-product-form.liquid](/Users/AlexClaw/Documents/agentic-engines-shopify/snippets/ae-product-form.liquid)
- [assets/ae-homepage.css](/Users/AlexClaw/Documents/agentic-engines-shopify/assets/ae-homepage.css)
