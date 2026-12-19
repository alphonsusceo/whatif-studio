# 03 — Ink-Outlined Vinyl Toy PBR Visual Spec

The signature visual appeal of high-retention 3D YouTube cinema is **NOT** photorealism and **NOT** flat 2D cel shading — it is **Ink-Outlined Vinyl Toy PBR inside a painted miniature diorama**.

---

## 1. The Selective Outline Law (Instant Figure-Ground Pop)
- **APPLY crisp dark-charcoal inverted-hull ink outlines (`#1A1822` / `#221F2A`, `~1.5–2.5 px` visual weight):**
  - All character heads, bodies, limbs, hair caps, collars, and pockets.
  - Interactive hero props (mugs, smartphones, laptops, suitcases, faucets, mop handles, chairs, couch piping).
- **OMIT dark ink outlines:**
  - Architectural room walls, ceilings, floors, roads, sky domes, and distant background buildings.
  - Let architecture read through soft global illumination, subtle ambient-occlusion crevices, wainscoting trim, and warm/cool light falloff.

## 2. Character Silhouette & Rig Proportions
- **Head-to-Body Ratio:** `1 : 2.3` to `1 : 2.5` (smooth sphere head = `~40%` of total character height).
- **Dowel Stick Neck:** Thin cylindrical peg neck cleanly separating sphere head from torso collar for unmistakable silhouette readability.
- **Zero Ears / Zero Permanent Noses:** Keeps faces hyper-readable from Wide Shots to Extreme Close-Ups.
- **Clothing Craft:** Smooth beveled capsule torsos with dome shoulder caps (never raw sharp cylinder rims!), modeled collars, vertical zippers, twin drawstrings with metallic aglets, front pockets, cuffs, and chunky rounded sneakers.

## 3. Two-Tier Material Roughness System
| Material Tier | Roughness | Metalness | Used On |
|---|---|---|---|
| **Tier 1 — Satin-Matte Vinyl/Clay** | `0.55 – 0.78` | `0.02` | Heads, skin, hoodies, sweaters, hair, walls, wood furniture (zero gritty noise!) |
| **Tier 2 — Selective Glossy Specular** | `0.08 – 0.22` | `0.1 – 0.8` | Eyeglasses, smartphone glass, brass rails/faucets, coffee liquid, cake glass dome, floodwater, water droplets, red sick nose |

## 4. Exposure, Saturation & Hero-Color Separation
- **Active Exposure (`YAVG`):** Mean **`115 – 140`** (`0–255`), `< 5%` frames `< 60` or `> 170`.
- **Storybook Pastel Saturation (`SATAVG`):** Mean **`12.5 – 17.5`**. Keep environments muted pastel (dusty lavender, sage mint, butter cream, warm oak, soft slate) so the **Protagonist's iconic high-contrast palette** (e.g., matte warm-white `#F2F0EC` head + saturated coral `#EC6C3B` or cobalt `#3B82F6` hoodie) acts as a magnetic focal anchor in every crowded frame.

## 5. Diorama Prop Density Law (Zero Bare Walls)
Every interior set MUST layer at least 5 visual strata so no background ever looks like an empty 3D box:
1. **Two-tone walls** (upper pastel + lower wainscoting + white chair rail).
2. **Patterned/textured floors** (lavender/cream or pink/cream checkerboard tiles, warm honey-oak planks, striped area rugs).
3. **Wall dressing** (framed geometric posters, corkboards with pastel notes, readable chalkboard `MENU` or `DEPARTURES` signage, clocks).
4. **Warm overhead/practical dressing** (draped glowing fairy string lights, conical pendant lamps, desk lamps, ceiling rafters).
5. **Story-specific clutter** (labeled drawers `MUGS / SOCKS / SPOONS`, mugs, plants, cake domes, stacked boxes, snack aisles, coffee cups, shoes by doors).
