# Design System

Luxury design system for Vijay Vilas — tokens, primitives, and motion.

## Import

```tsx
import { LuxuryButton, RoomCard, SectionHeader, fadeUp } from "@/components/ui";
import { formatCurrency, motionPresets } from "@/lib";
import { useParallax, useRevealVariants } from "@/hooks";
```

## Tokens

CSS variables in `styles/globals.css` — semantic colors, typography scale (`clamp`), 8px spacing, shadows, radius, glass, and prepared `.dark` tokens (inactive).

## Components

All reusable UI lives in `components/ui/`. Layout chrome stays in `components/layout/`. Common layout primitives (`Container`, `Section`, `AnimationWrapper`) remain in `components/common/`.

No homepage sections or hotel content are included in this layer.
