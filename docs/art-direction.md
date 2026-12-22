# Art direction

Reference: `docs/reference/reel-cover.jpg`. Look at it before touching anything visual.

**One line:** a half-remembered snowboarding game from 2002, but it is surfing and the hardware is limitless.

## What the reference does

- Colour is almost all ultramarine and electric violet-blue, near full saturation. Darks are navy, never grey or black
- One hot accent (the orange jacket) owns the eye. Nothing else competes with it
- Very thin gold band exactly at the horizon. The sky above it is a clean, deep gradient
- A few big soft stars. Not a realistic star field
- The ground is covered in small star-shaped glints: white, pink, gold, mint. Sizes vary; most are tiny, a few are big with cross flares
- Forms are smooth and inflated. Fabric is puffy with soft rolls. No small realistic detail
- Everything has slight soft-focus glow, but edges of the main figure stay readable
- The figure is seen from behind, about a third of the frame tall, on a big open vista

## Rules

1. Saturated darks. Shadow colour is navy or violet
2. Orange belongs to the player. Other surfers wear cooler or paler colours
3. Glow comes from bright things (crests, stars, foam in light, glints), not from a blur over everything
4. Waves must read instantly: dark base, glowing translucent upper face, white lip
5. Big simple shapes first, sparkle second, noise last
6. UI is small and quiet; the world is the show

## Coordinates and units

Metres, Y up. The shoreline is z = 0. The sea is -z, the beach is +z. `s = -z` is distance offshore. X runs along the beach.
Facing out to sea, +X is on your right. A surfer riding in faces +z, so a wave that is a **right** peels towards **-X**, and a **left** peels towards **+X**.

## Three looks

`src/view/palettes.ts`: `night` (the reference), `sunrise` (pink-gold over violet water), `day` (turquoise, bright, same glossy saturation).
