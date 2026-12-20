# Shrivana Eco Packaging — Image Generation Prompts

Every generated image uses this shared global style suffix:

> photorealistic premium commercial photography, soft diffused natural light, shallow depth of field, palette of deep forest green, leaf green, kraft tan and warm ivory, subtle paper-fiber texture, no watermark, no extra text except the SHRIVANA logo.

Pass the logo reference (`/public/brand/logo-reference.png` or the brand sheet Image 2 once available) for every packaging mockup so the SHRIVANA mark renders faithfully.

---

## Core Hero & Brand Assets

### `hero-bg` (16:9 → `/public/images/hero-bg.webp`, `.avif`)
Cinematic dark deep forest-green botanical backdrop (#0F2A1B to #1E4D32), softly blurred tropical fern and botanical leaves framing the edges and corners, a natural raw travertine limestone slab stretching across the bottom right foreground, warm golden diagonal sunbeams filtering through foliage from upper-right, generous dark empty negative space on the left half for headline typography, no products, no text, no logos.

### `hero-products` (4:5 → transparent `/public/images/hero-products.webp`)
Studio product cutout hero trio standing together on a completely flat pure solid white (#FFFFFF) seamless background (for alpha cutout removal): tall unbleached kraft paper stand-up zipper pouch, natural kraft corrugated carton box, and speckled cream molded-pulp bottle with matte deep forest-green cap. Every item displays the SHRIVANA circular S-leaf-bottle logo printed cleanly on the front face.

### `about-hands` (4:5 → `/public/images/about-hands.webp`)
Editorial close-up of two cupped hands (no face shown) gently cradling a fresh young vibrant green sapling sprouting from rich dark moist soil, dreamy deep forest-green blurred foliage bokeh behind, soft golden rim light on the leaves.

### `earth` (1:1 → transparent `/public/images/earth.webp`)
Photorealistic studio rendering of planet Earth globe centered with generous margin on a completely pure solid black (#000000) background (for clean masking), lush emerald and forest-green continents, calm deep-teal oceans, subtle atmospheric haze, delicate botanical tropical leaves wrapping the lower-left arc of the globe, warm rim lighting.

---

## Product Category Mockups (4:5 each)

### `p-bottles`
Two minimalist molded-pulp and speckled cream bio-plastic bottles of different heights with matte deep forest-green screw caps arranged on a warm ivory travertine plinth against a soft warm-ivory (#F7F3EA) backdrop, single fresh green leaf beside them, crisp soft shadows, SHRIVANA logo on the front bottle.

### `p-pouches`
One tall unbleached natural kraft paper stand-up zipper pouch with subtle gusset texture and matte finish on a muted kraft-and-ivory surface, two delicate botanical leaves behind the corner, warm sunlit shadows, SHRIVANA logo on center front.

### `p-boxes`
One crisp eco-friendly kraft corrugated mailer carton box angled three-quarter view on a warm ivory stone surface, refined matte fiber texture, tiny twig of green foliage nearby, soft directional studio daylight, SHRIVANA logo on front panel.

### `p-food`
Two natural molded sugarcane bagasse round takeaway bowls (one stacked on a matching kraft rectangular food box) on a soft ivory linen/plaster backdrop with a fresh botanical sprig, warm minimalist editorial styling, subtle SHRIVANA mark on the kraft box front.

### `p-cups`
Two minimalist eco paper coffee cups with lids — one matte deep forest-green double-wall cup with dark lid (white/cream SHRIVANA logo) and one unbleached kraft paper cup with warm ivory compostable lid (dark forest-green SHRIVANA logo) — on a warm ivory stone pedestal with leaf shadow.

---

## Industry Lifestyle Shots (3:4 each, no people)

### `industry-food`
Editorial overhead/three-quarter table still life of artisanal healthy bowls, roasted chickpeas, spice dishes and dry snacks served in natural molded bagasse bowls and unbleached kraft takeout containers on warm stone and linen, morning window light, botanical leaf garnish.

### `industry-pharma`
Ultra-clean minimalist botanical apothecary / sustainable pharmaceutical flat-lay showing biodegradable kraft paper medicine cartons, molded fiber blister tray insert with pale green and ivory wellness capsules, and amber glass dropper bottle accents on warm ivory marble.

### `industry-ecommerce`
Minimalist unboxing studio scene: neatly stacked unbleached kraft corrugated shipping mailer boxes sealed with brown kraft paper water-activated tape, honeycomb paper wrap and soft shredded kraft filler beside a delicate green branch shadow.

### `industry-cosmetics`
Luxury clean-beauty skincare still life on warm travertine stone: matte ivory frosted glass dropper serum bottle, cream molded-fiber outer gift box, sage green ceramic jar with bamboo lid, dappled sunlight through eucalyptus leaves.

### `industry-retail`
Boutique sustainable retail display shelf with neatly lined unbleached kraft paper carry bags with twisted paper handles, stacked matte forest-green and cream recycled gift boxes, minimalist stoneware accents, and a green botanical sprig.

---

## Macro Materials, Texture & Social

### `material-bagasse` (1:1)
Extreme macro studio photograph of raw dried sugarcane bagasse natural fibers compressed into a warm ivory textured mat, crisp crisscrossed golden-ivory stalks and fibrous grain catching raking soft side light.

### `material-kraft` (1:1)
Extreme macro photograph of unbleached natural kraft paper fiber layers and softly torn deckled edges stacked closely together, rich kraft tan (#C8B08A) and warm amber cellulose flecks, tactile woven grain.

### `material-pulp` (1:1)
Extreme macro photograph of raw wet-pressed molded recycled paper pulp surface with organic micro-dimples, tiny natural botanical specks and soft matte warm-ivory and sage-tinted fibers.

### `texture-kraft` (seamless 1:1)
Flat, evenly lit, top-down seamless tileable background texture of fine warm-ivory recycled kraft paper (#F7F3EA base tone with ultra-subtle warm tan fibers and flecks, zero shadows, uniform brightness across edges).

### `og-image` (1200×630)
Editorial hero banner on deep forest-green botanical backdrop (#0F2A1B) with blurred tropical leaves and golden sunbeams; right half shows the hero trio (kraft stand-up pouch, kraft carton box, cream pulp bottle with deep-green cap) resting on a raw stone slab with the SHRIVANA logo; left half leaves clean dark space.

---

## Hybrid Eco-Friendly Water Bottles (New Prompts — Swap into `/public/images/`)

Use the same global style suffix plus the logo reference (`/public/brand/logo-reference.png`). Note: due to temporary image-model quota exhaustion (`HTTP 429`), the live site currently uses crisp photorealistic `sharp` composites derived from `p_bottles`, `hero_products`, `hero_bg`, `material_pulp`, and `material_kraft`. Overwrite these filenames once fresh renders are generated:

### `wb-hero-scene` (4:3)
Three minimalist hybrid eco-friendly water bottles (mix of natural plant-fiber composite + durable food-grade recyclable plastic) standing on a raw travertine stone slab inside a deep forest-green botanical backdrop with golden sunbeams and blurred tropical ferns, cream-speckled and kraft-tan matte bodies, matte forest-green screw caps, clean SHRIVANA logo on the front of each bottle.

### `wb-lineup` (4:3)
Three minimalist hybrid eco-friendly water bottles standing together at varied heights on a warm ivory travertine stone slab: (left) kraft-tan bio-composite bottle, (center, taller) warm cream speckled plant-fiber bottle with subtle water condensation droplets, (right) sleek sage-green bio-composite bottle — all with matte forest-green leak-proof screw caps and crisp SHRIVANA logos.

### `wb-material-mix` (1:1)
Editorial overhead materials-lab composition on warm ivory stone showing one speckled cream hybrid eco water bottle (deep forest-green cap, SHRIVANA logo) surrounded by small tactile mounds of its raw blend ingredients: golden sugarcane/wheat-straw fibers, raw cellulose flakes, and neat pale-ivory recyclable food-grade bio-polymer resin pellets.

### `wb-detail` (1:1)
Dramatic macro close-up of the upper shoulder, matte speckled plant-fiber bio-composite texture, precision threaded neck, and deep forest-green leak-proof screw cap of a hybrid eco water bottle, with crisp glistening water beads catching golden rim light against a soft deep forest-green bokeh background.

### `wb-lifestyle` (4:5)
Calm minimalist lifestyle still life (no people): one speckled warm-ivory hybrid eco water bottle with fine cool water droplets and deep forest-green cap resting on a sunlit oak/travertine side table beside folded natural linen, a glass half-filled with water, and delicate fern shadows on a warm plaster wall, SHRIVANA logo clearly visible.

### `wb-bulk` (4:3)
B2B wholesale studio shot of six identical speckled cream hybrid eco-friendly water bottles (deep forest-green caps, subtle SHRIVANA logo) neatly nested inside custom die-cut unbleached corrugated kraft paper dividers inside an open kraft shipping carton on a warm stone table.
