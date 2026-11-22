# Asset attribution

| Asset | Source and author | Rights and modifications |
|---|---|---|
| `public/studio/studio.webp` | OpenAI built-in image generation and image editing, made for this portfolio | Main studio artwork and social preview source, encoded to WebP. The selected version shows the character with wispy bangs, collarbone-length hair, and a terracotta sweater. |
| Open Graph image | Original project composite, using the studio artwork | Added the wordmark and editorial typography and exported to JPEG. |
| Project diagrams and AM monogram | Original project implementation | Diagrams are conceptual illustrations derived from the résumé and public repository descriptions. |
| `public/projects/*.webp` | Project screenshots supplied by Arunadevi M | Lossless WebP at source resolution. The Smart Resume capture was trimmed at the bottom to remove the desktop taskbar. The Sovereign AI Workbench capture received light sharpening. |
| Fraunces, Manrope, IBM Plex Mono | Fontsource packages, original upstream type designers | SIL Open Font License 1.1. See the license files included with each installed package. |
| Icons | Lucide contributors | ISC license, packaged via `lucide-react`. |
| Public résumé | Arunadevi M’s original PDF | Copied byte for byte at the owner’s request. |

The static artwork brief requested a tactile, warmly lit three-quarter clay diorama around a developer seated at an oak desk, a monitor, plant, lamp and an ivory-and-olive robot. The revision prompt requested an East Asian character with a smooth near-black bob, a muted terracotta knit sweater, and complete removal of the woven basket and blanket while preserving the composition.

## Change the studio artwork

Update `public/studio/studio.webp` and the matching social image in `src/app/opengraph-image.jpg`. If the composition changes, adjust the character and lamp hotspot rectangles and lamp shading in `src/app/globals.css`. Run the browser tests to verify the image controls.
