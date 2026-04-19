# Agentic Engines — Shopify build plan

## Goal
Turn Dawn into a near-finished Shopify theme instance for Agentic Engines, so the remaining work left to Alex is mostly:
- Shopify merchant/account specifics
- payment setup
- domain setup
- product entry / pricing confirmation inside admin if not synced yet
- final visual QA in the live store

## Build principle
Use Shopify-native structure as much as possible.
Do not fake ecommerce behaviour if the theme can support the real pattern.

## Base
- Theme base: Dawn
- Location: `/Users/AlexClaw/Documents/agentic-engines-shopify`

## Homepage structure to implement
1. Hero
2. Three-category product section
   - Install Pack
   - Workflow Packs
   - Tuning Kit
3. Light reassurance strip
4. Final bundle CTA

## Product model expected in Shopify
Products to create in Shopify admin:
- Install Kit / Baseplate
- Chief of Staff Workflow Pack
- Thought Leadership Workflow Pack
- Solo Operator Workflow Pack
- Tuning Kit
- Starter Bundle

## Theme implementation target
Custom homepage sections to build:
- `ae-hero.liquid`
- `ae-product-categories.liquid`
- `ae-reassurance-strip.liquid`
- `ae-final-cta.liquid`

Optional snippets/components:
- `ae-price-badge.liquid`
- `ae-proof-chip.liquid`
- `ae-workflow-pack-card.liquid`
- `ae-button-paper.liquid`

## UX / art direction
- blueprint blue on chalk white
- simple paper-stack / cut-out states
- approachable, playful, product-led
- simple and fast to understand
- no dark SaaS dashboard feel

## Codex scope
Codex should do as much as possible locally:
- create custom sections and snippets
- wire section schemas for Shopify editor use
- use real product references where possible via settings / handles
- add lightweight JS only where needed for workflow-pack switching
- keep the theme Dawn-compatible
- keep merchant-specific values configurable

## Remaining merchant-specific work likely left to Alex
- log into Shopify store / dev store
- connect theme via Shopify CLI or upload
- assign homepage template and section content
- create or confirm actual products and handles in Shopify admin
- payment and checkout settings
- shipping/tax/money configuration
- domain and policy pages

## Success standard
A Dawn-based theme that is largely built, sectioned, and ready to drop into a Shopify store with minimal merchant-specific finishing work.