
- Tavus video agent: `@tavus/embed` pinned to the "latest" tag, imported statically once in src/main.tsx; deployment id lives in src/lib/tavus.ts. Why: the vendor requires a static import (lazy import breaks Vite dev) and the latest tag.
