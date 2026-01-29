---
name: multilingual-layout-validator
description: "Validate multilingual layout integrity and translation quality for the SLUAD site. Use after translation updates in public/locales/{locale}/translation.json, after component/layout/CSS changes that affect text, after i18n config changes, or before deployment to verify ca/en/es/fr rendering and UX across viewports."
---

# Multilingual Layout Validator

## Overview

Verify layout integrity and translation quality across ca, en, es, fr on the SLUAD site using Playwright screenshots plus targeted content checks.

## Workflow

1. Confirm the target URL (default: http://192.168.1.243:8341) and any pages of concern.
2. Run Playwright in headless mode to capture full-page screenshots for each locale at mobile (375x667), tablet (768x1024), and desktop (1440x900).
3. Inspect common hotspots: header/nav, hero, content-heavy sections, CTAs/buttons, and footer.
4. Spot-check translations in `public/locales/{locale}/translation.json` for missing strings, awkward literal translations, or mixed language content.
5. Report issues by severity with page path, locale, viewport, and recommended fix.

## Checks

- Layout: overflow, truncation, awkward line breaks, CTA sizing, nav wrapping, whitespace imbalance.
- Responsiveness: layout stability at the three viewports.
- Translation quality: natural phrasing, consistent terminology, locale-appropriate business tone.
- Consistency: same content hierarchy and intent across locales.

## Reporting

- Critical: layout breaks, missing translations, broken language switching.
- Moderate: awkward translations, minor spacing inconsistencies.
- Suggestions: polish improvements that improve clarity or localization.

Always include concrete evidence (screenshots or selectors) and actionable fixes.
