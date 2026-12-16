# Third-Party Notices & Licensing

## Paper Shaders (Apache License, Version 2.0)

Parts of the WGSL shader functions used in `src/lib/shaders/paper-wgsl.ts` (`paperWarp` and `paperSheet`) are adapted from the Apache-2.0 licensed WGSL ports in `codrops-paper/app/shaders/paper.ts`, originally ported from [`@paper-design/shaders`](https://github.com/paper-design/shaders) (v0.0.80) by Paper under the **Apache License, Version 2.0**.

Modifications made for Logic Break Solutions:
- Isolated into a standalone React/WebGPU module (`src/lib/shaders/paper-wgsl.ts`).
- Combined with an independently written WebGPU fullscreen-quad vertex/fragment wrapper mapped to Logic Break Solutions' brand palette (`#592CFF`, `#7C3AED`, `#EDE7FF`, `#C9DCE8`, `#F5EBDD`).
- Bound to an independently implemented React/WebGPU lifecycle (`src/components/effects/PaperShaderSurface.tsx`) with automatic CSS fallback (`src/components/effects/ShaderFallback.tsx`).

Original Paper Shaders NOTICE:

```
Powered by Paper Shaders:
https://shaders.paper.design
```

## Proprietary Components Excluded

The following proprietary components present inside the isolated reference clone (`codrops-paper/vendor/`) are **NOT** copied, imported, modified, or bundled in the Logic Break Solutions application:
- `domgl` (`@lama/domgl`) — Proprietary, Copyright (c) 2026 Jesper Landberg.
- `@domgl/motion` — Proprietary, Copyright (c) 2026 Jesper Landberg.
- `codrops-paper/vendor/domgl/assets/basis/worker.js` — Proprietary.

All DOM-to-canvas orchestration, pointer interaction, and animation choreography in `src/` are written independently using native WebGPU APIs, React, TypeScript, Tailwind CSS, and `motion/react`.
