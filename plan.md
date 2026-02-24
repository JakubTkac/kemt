# Plan: Gallery Block + Collapsible Block + File Link Block

## Overview
Create 3 new composable blocks matching TUKE's patterns. The Collapsible and FileLink blocks are designed to be used inside richText (via Lexical BlocksFeature), so they can be embedded inside the Section block's content or any other richText field.

## 1. Gallery Block (standalone page block)

**Files:**
- `src/blocks/Gallery/config.ts` — Block config
- `src/blocks/Gallery/Component.tsx` — Client component

**Config fields:**
- `images`: array of upload fields (relation to `media` collection)
- `visibleRows`: number (default 1) — how many rows of 3 to show before "Show More"

**Component (client-side for toggle):**
- Grid: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0`
- Images: square aspect ratio, `object-cover`
- "Show More" / "Show Less" button: white bg, border, text #111111, padding 12px 20px
- Initially shows `visibleRows × 3` images, toggle expands to show all

**Register in:** `RenderBlocks.tsx`, `Pages/index.ts`

## 2. Collapsible Block (richText embedded block)

**Files:**
- `src/blocks/Collapsible/config.ts` — Block config
- `src/blocks/Collapsible/Component.tsx` — Client component

**Config fields:**
- `title`: text, required, localized — the accordion header text (e.g. "2024")
- `content`: richText — the expandable content (can contain file links, text, etc.)

**Component (client-side for expand/collapse):**
- Header: bg `#F3F3F3`, padding `16px 20px`, chevron down/up icon
- Body: bg `#F3F3F3`, padding `24px 32px`
- Animated open/close

**Register in:** Lexical BlocksFeature in Section's editor + RichText JSX converters. Also as standalone page block.

## 3. FileLink Block (richText embedded block)

**Files:**
- `src/blocks/FileLink/config.ts` — Block config
- `src/blocks/FileLink/Component.tsx` — Server component

**Config fields:**
- `file`: upload field (relation to `media` collection)
- `label`: text (override display name, defaults to file name)
- `fileSize`: text (optional, e.g. "pdf, 786kB")

**Component:**
- Arrow icon (→) + link text + file size in parentheses
- Padding-left 32px, text #111111, 16px font
- Links to the uploaded file URL

**Register in:** Lexical BlocksFeature in editors + RichText JSX converters. Also as standalone page block.

## 4. Registration Changes

**`src/fields/defaultLexical.ts`** — Add `BlocksFeature` with `collapsible` and `fileLink` blocks so they're available in ALL richText editors by default.

**`src/blocks/Section/config.ts`** — The Section's richText editor inherits from rootFeatures which will include the new blocks.

**`src/components/RichText/index.tsx`** — Add JSX converters for `collapsible` and `fileLink` blocks.

**`src/blocks/RenderBlocks.tsx`** — Add Gallery component mapping.

**`src/collections/Pages/index.ts`** — Add Gallery, Collapsible, FileLink to layout blocks array.

## Execution Order
1. Create FileLink block (smallest, no dependencies)
2. Create Collapsible block (uses richText which can contain FileLink)
3. Create Gallery block (independent)
4. Register all in defaultLexical, RichText converters, RenderBlocks, Pages collection
5. Run dev server to verify types generate correctly
