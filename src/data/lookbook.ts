export interface LookbookItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  species: "dogs" | "cats" | "both";
  material: string;
  dimensions: string;
  caption: string;
  affiliateUrl?: string;
  {
export const lookbookItems: LookbookItem[] = [
  {
    id: "lb-1",
    src: "/src/assets/images/hero_bridle_collar_1796578736157.jpg",
    alt: "Fawn whippet beside chestnut vegetable-tanned bridle leather collar and brass snap leash",
    title: "Chestnut Bridle Collar & Lead",
    species: "dogs",
    material: "English Bridle Leather · Cast Brass",
    dimensions: "25 mm width · 34–42 cm neck",
    caption: "Hand-stitched chestnut bridle leather with sand-cast solid brass buckle after 18 months of daily walks.",
      articleSlug: "bridle-leather-collars-and-solid-brass",
    affiliateUrl: "https://link.amazon/B07vNgcup",
  },
  {
    id: "lb-2",
    src: "/src/assets/images/cat_merino_ceramic_1796578736877.jpg",
    alt: "Tortoiseshell cat sleeping in felted merino wool pod next to elevated stoneware dish",
    title: "Merino Felt Cave & Oak-Stand Dish",
    species: "cats",
    material: "Felted Merino Wool · Vitrified Stoneware",
    dimensions: "44 cm pod · 15 cm elevated bowl",
    caption: "Breathable wet-felted merino cave paired with a shallow, whisker-safe ceramic dining station.",
    articleSlug: "elevated-stoneware-and-merino-caves"
  },
  {
    id: "lb-3",
    src: "/src/assets/images/dog_waxed_harness_1796578737353.jpg",
    alt: "Golden retriever wearing olive waxed-canvas Y-front harness and braided rope lead",
    title: "Woodland Y-Front Harness",
    species: "dogs",
    material: "10 oz Waxed Cotton · Organic Cotton Rope",
    dimensions: "58–82 cm girth · 180 cm lead",
    caption: "Ergonomic sternum-centered harness allowing full scapula extension on steep forest paths.",
    articleSlug: "y-front-harnesses-and-shoulder-mechanics"
  },
  {
    id: "lb-4",
    src: "/src/assets/images/cat_walnut_sisal_toys_1796578737137.jpg",
    alt: "Turned walnut feather wand, braided hemp mouse, and woven sisal mat on travertine",
    title: "Walnut Wand & Raw Sisal Trio",
    species: "cats",
    material: "American Walnut · Hemp · Agave Sisal",
    dimensions: "48 cm wand · 32 × 32 cm scratch mat",
    caption: "Zero-plastic enrichment tools built from oiled hardwood, raw braided hemp, and tight-weave sisal.",
    articleSlug: "tactile-enrichment-walnut-sisal-hemp"
  },
  {
    id: "lb-5",
    src: "/src/assets/images/dog_field_coat_linen_1796578738120.jpg",
    alt: "Sage waxed-cotton dog field coat, stamped brass ID tag, and waffle linen towel",
    title: "Mudroom Field Coat & Waffle Linen",
    species: "both",
    material: "8 oz Dry-Waxed Cotton · Belgian Linen · Brass",
    dimensions: "Back lengths 35–65 cm · 70 × 120 cm towel",
    caption: "Weatherproof doorway kit designed for rapid drying and silent, long-wearing identification.",
    articleSlug: "mudroom-edit-field-coats-and-linen"
  },
  {
    id: "lb-6",
    src: "/src/assets/images/editor_workshop_portrait_1796578739181.jpg",
    alt: "Editor Clara Vance measuring leather collar hardware with brass calipers beside studio tabby cat",
    title: "Workshop Bench & Hardware Calibration",
    species: "both",
    material: "Vegetable-Tanned Offcuts · Brass Calipers",
    dimensions: "Studio Trial #04",
    caption: "Measuring strap thickness and D-ring tolerances at the Hound & Whisker studio bench.",
    articleSlug: "bridle-leather-collars-and-solid-brass"
  }
];
