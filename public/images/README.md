# Images for the OrbitLake site

Drop these files in exactly these folders, with exactly these names.
Until a file is added, the site shows a tidy orbit placeholder in its place, so nothing looks broken.
After adding images, commit and push: the site rebuilds and picks them up.

| File | What it should be | Size and shape |
|---|---|---|
| `founder/portrait.jpg` | **You.** Head and shoulders, looking at the camera, plain light or softly blurred background, natural daylight, smart-casual shirt. Smiling slightly. No sunglasses, no car selfies, no busy backgrounds. | 1200 × 1500 px (portrait, 4:5) |
| `founder/ankit.jpg` | Ankit's photo, same style as yours: head and shoulders, plain background, face centred | 1200 × 1500 px (portrait, 4:5) |
| `work/textile-pipeline.jpg` | A screenshot of the garment manufacturer's invoice pipeline: the Power BI report page or the lakehouse/pipeline view. **Blur customer names and amounts, and ask the client before publishing.** | 1600 × 1100 px (landscape) |
| `work/medtech-market-share.jpg` | Added: the MedTech market share Power BI report (Investigation page). Replace it with another page if you prefer. | 1600 × 1100 px (landscape) |
| `certs/dp-600.png` | Your DP-600 badge image, downloaded from Credly or Microsoft Learn | 300 × 300 px, transparent PNG |
| `certs/dp-700.png` | Your DP-700 badge image | 300 × 300 px, transparent PNG |
| `certs/dp-800.png` | Your DP-800 badge image | 300 × 300 px, transparent PNG |
| `certs/pl-300.png` | The PL-300 badge (shown on Ankit's card) | 300 × 300 px, transparent PNG |
| `logos/mycondy.png` | MyCondy logo | Landscape, transparent background, about 400 × 120 px. SVG also works (`mycondy.svg`) |
| `logos/ecomcircles.png` | EcomCircles logo | same as above |
| `logos/inde-technology.png` | Inde Technology logo | same as above |
| `logos/systems.png` | Systems logo | same as above |
| `logos/abn-amro.png` | ABN AMRO logo | same as above |
| `logos/primark.png` | Primark logo | same as above |
| `logos/kimura.png` | Kimura logo | same as above |

Tips
- Keep each JPG under about 400 KB. Squoosh (squoosh.app) shrinks images without visible loss.
- Logos are turned into one dark grey automatically, so any colour is fine. A transparent background is best, but a plain white background also works now. Avoid logos on a coloured or dark background (white text on a coloured box), since that box would show up grey. Until a logo is added, the company name shows as grey text.
- File names are case-sensitive: `portrait.jpg`, not `Portrait.JPG`.
- The picture shown when the site is shared on LinkedIn or WhatsApp is generated automatically, so you don't need to add one.
- A logo isn't needed yet. When it's ready, it replaces the text "OrbitLake" in the top bar and `src/app/icon.svg` (the browser tab icon).
