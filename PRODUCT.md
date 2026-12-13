# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Existing codebase: Next.js 16 (App Router), React 19, Tailwind CSS 4, Geist fonts via next/font. See AGENTS.md: this Next.js version has breaking changes; read `node_modules/next/dist/docs/` before writing code.

## Users
Primary visitor: business owners and SMB (PyMEs) decision-makers who need software built or digitized and want to judge whether HuajeApps is trustworthy before engaging.

## Product Purpose
HuajeApps is a software studio/agency. This landing page presents the studio to prospective business clients. Success is the visitor taking the primary action below.

## Positioning
Undecided. What makes HuajeApps different from other software studios (specialty, process, region, pricing model) has not been confirmed.

## Operating Context
Public marketing site, visited on desktop and mobile. No backend, forms or analytics exist yet (the repo is still the create-next-app template).

## Capabilities and Constraints
- Primary action (user-confirmed): **register or download**.
- Open decision: for a services studio this CTA is unusual. It is unclear what the visitor registers for or downloads (a client portal, an app the studio ships, a brochure or deck). Resolve before designing the CTA flow; do not invent the destination.
- Open decision: page language. The user works in Spanish, but `app/layout.tsx` is still `lang="en"` and all copy is template placeholder.
- Open decision: services offered, pricing, and domain/deploy target.

## Brand Commitments
Name: HuajeApps. No logo, voice, colors or other identity assets exist in the repo yet; none confirmed as binding.

## Evidence on Hand
None. No testimonials, client names, case studies, metrics or portfolio assets exist in the repo. Future work must not fabricate any of these; use clearly marked placeholders or ask.

## Product Principles
1. Earn the trust of a non-technical business owner quickly: plain language over jargon.
2. One primary action, stated once and repeated consistently.
3. Never present invented proof (clients, numbers, quotes) as real.
4. Mobile is a first-class reading context, since SMB owners often browse on phones.

## Accessibility & Inclusion
No product-specific requirement established. Default to WCAG AA.
