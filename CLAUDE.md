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
