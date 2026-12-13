# Design reference (read-only)

Exported 2026-12-13 from the claude.ai design canvas "mattsteele.dev redesign" (https://claude.ai/artifact/GAjUtksb9NQY8nFQ3jKWRu). The canvas is the design source of truth; this folder is a snapshot for building against. Don't edit these files; if the design changes, Matt re-exports.

## How to use
- Open any `.dc.html` file in a browser. Fonts (Geist, Geist Mono) load from Google Fonts; ignore the missing `support.js` (canvas-only runtime).
- Every page has a dark board and a `…Light` twin. Desktop boards are 1440 px wide; phone boards (`…Phone`, `Mobile`) are 390 px.
- Build from tokens, not from the hex values in these files: the token table is in `docs/design-foundations.md`. The boards inline raw hex because they're mockups.
- `assets/` holds the screenshots used on /system (earlier versions v5–v9).
- Copy in the boards is final unless `docs/launch-checklist.md` lists it as open.

## Site pages

| Board | File | Size |
|---|---|---|
| About + Career | `About.dc.html` | 1440×3980 |
| About + Career — light | `AboutLight.dc.html` | 1440×3980 |
| About — phone | `AboutPhone.dc.html` | 390×5060 |
| About — phone — light | `AboutPhoneLight.dc.html` | 390×5060 |
| Home | `Main.dc.html` | 1440×3150 |
| Home — light | `MainLight.dc.html` | 1440×3150 |
| Home — phone | `Mobile.dc.html` | 390×3740 |
| Home — phone — light | `MobileLight.dc.html` | 390×3740 |
| Work | `Work.dc.html` | 1440×3580 |
| Work — light | `WorkLight.dc.html` | 1440×3580 |
| Work — phone | `WorkPhone.dc.html` | 390×3450 |
| Work — phone — light | `WorkPhoneLight.dc.html` | 390×3450 |

## System

| Board | File | Size |
|---|---|---|
| System | `System.dc.html` | 1440×4830 |
| System / Steering files | `SystemAgents.dc.html` | 1440×3150 |
| System / Steering files — light | `SystemAgentsLight.dc.html` | 1440×3150 |
| System / Icons | `SystemIcons.dc.html` | 1440×3050 |
| System / Icons — light | `SystemIconsLight.dc.html` | 1440×3050 |
| System — light | `SystemLight.dc.html` | 1440×4830 |
| System — phone | `SystemPhone.dc.html` | 390×4680 |
| System — phone — light | `SystemPhoneLight.dc.html` | 390×4680 |

## Diagrams

| Board | File | Size |
|---|---|---|
| Method diagram | `Method.dc.html` | 1440×760 |
| Method diagram — light | `MethodLight.dc.html` | 1440×760 |
| Site map | `Sitemap.dc.html` | 1680×1432 |
| Site map — light | `SitemapLight.dc.html` | 1680×1432 |

## Foundations

| Board | File | Size |
|---|---|---|
| Font options | `Fonts.dc.html` | 1600×3100 |
| Stepped ladder options | `Ladder.dc.html` | 1600×3750 |
| Name lockup options | `NameType.dc.html` | 1600×3700 |
| Sticker sheet — foundations | `Stickers.dc.html` | 1600×7660 |
