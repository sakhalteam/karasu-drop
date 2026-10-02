# Karasu Drop

A crow drops walnuts on city targets. Projectile physics game with wind, power meter, and angle control.

## Stack
- Vite 8 + React 19 + TypeScript 6
- React Three Fiber + drei (3D scene, no Tailwind)
- Deploy: GitHub Actions (Node 22) → GitHub Pages, `base: '/karasu-drop/'`

## Architecture
- `src/game/` — pure game logic (types, physics, levels, useGame hook)
- `src/components/` — React/R3F components (scene, crow, walnut, HUD)
- Physics: gravity + wind + power/angle projectile simulation
- 10 rounds per game, score persisted to localStorage

## Design
- Dark theme, low-poly procedural city (no GLB models yet)
- Crow perched on power line, top-down-ish camera
- Frosted glass HUD panels

## Conventions
- Part of sakhalteam org (sakhalteam.github.io/karasu-drop)
- Follow sakhalteam patterns: HomeBtn, dark-first, deploy.yaml with workflow_dispatch


## How to end your messages — the "For Nic" block (org-wide rule)

Nic has severe ADHD and loses mid-run asides ("by the way...", "one thing to check
before you...") and anything buried in closing prose. **This is not a request to be
less detailed** — keep the full explanation, reasoning and tradeoffs. Just always end
the turn with a landing pad, as the LAST thing in the message:

```
---
**For Nic:**
1. <verb-first action> — <why, one short clause>
2. ❓ <decision only Nic can make> — <option A vs option B>
3. ⏸️ <parked / needs its own session>
```

- Every "by the way" you had this turn lands here, or assume he never read it.
- Numbered not bulleted; verb first; max 5, most important first.
- No recap of what you already did — that's the body's job. This is Nic's list.
- **Don't force it.** Only what Nic actually needs to notice or act on. It's a TL;DR + call to action, not a test of how many todos you can come up with — one real item (or "Nothing — all clear") beats five padded ones.
- Nothing for him? Still write it: `**For Nic:** Nothing — all clear.`

Full spec lives in the universal `~/.claude/CLAUDE.md` (and `Code/CLAUDE.md`).
