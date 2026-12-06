export interface Author {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  email: string;
  instagram: string;
}

export type PetCategory = "dogs" | "cats" | "both";

export interface ArticleSpecRow {
  attribute: string;
  detail: string;
  note: string;
}

export type ArticleSection =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; quote: string; author?: string; source?: string }
  | { type: "image"; src: string; alt: string; caption: string; size?: "default" | "wide" }
  | { type: "specs"; title: string; rows: ArticleSpecRow[] };

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  date: string;
  readTime: string;
  category: "Dog Gear" | "Cat Objects" | "Materials & Care";
  species: PetCategory;
  author: Author;
  tags: string[];
  sections: ArticleSection[];
}

export const defaultAuthor: Author = {
  name: "Clara Vance",
  role: "Editor & Saddlery Researcher",
  avatar: "/src/assets/images/editor_workshop_portrait_1796578739181.jpg",
  bio: "Former industrial textile designer writing field notes on durable collars, ergonomic harnesses, ceramic feeders, and calm domestic objects for cats and dogs.",
  email: "clara@houndandwhisker.journal",
  instagram: "@houndandwhisker"
};

export const articles: Article[] = [
  {
    id: "1",
    slug: "bridle-leather-collars-and-solid-brass",
    title: "The Bridle Leather Collar: Why Vegetable-Tanned Hardware Outlasts Nylon",
    excerpt: "After eighteen months of salt spray, mud, and daily walks with a whippet, full-grain English bridle leather and cast brass still outperform synthetic webbing.",
    coverImage: "/src/assets/images/hero_bridle_collar_1796578736157.jpg",
    coverAlt: "Fawn whippet resting beside a chestnut bridle leather collar and solid brass snap leash on oak floorboards",
    date: "November 18, 2026",
    readTime: "7 min read",
    category: "Dog Gear",
    species: "dogs",
    author: defaultAuthor,
    tags: ["Leathercraft", "Brass Hardware", "Sighthounds"],
    sections: [
      {
        type: "paragraph",
        text: "Most dog collars fail at one of two points: the edge fraying of heat-sealed nylon webbing, or the snapped spring inside a plated zinc trigger clasp. When we began testing everyday walking gear across damp autumn trails and coastal beaches, the contrast between disposable pet-aisle nylon and traditional saddlery became impossible to ignore."
      },
      {
        type: "paragraph",
        text: "Vegetable-tanned bridle leather begins with full-grain hides steeped in oak bark and mimosa tannins over several months. Unlike chrome-tanned hides that stretch unpredictably or crack once their plasticized topcoat wears through, bridle leather is hot-stuffed with tallow and beeswax. Every walk warms the fibers against the dog's coat, molding the strap gently around the neck without losing tensile strength."
      },
      {
        type: "quote",
        quote: "A collar should soften around the throat while remaining uncompromising at the buckle. Hardware is never the place to save ten grams.",
        author: "Thomas Greaves",
        source: "Walsall Saddlery Notes"
      },
      {
        type: "heading",
        text: "Width, Neck Anatomy, and Sighthound Profiles"
      },
      {
        type: "paragraph",
        text: "Choosing the right collar width is as much about cervical anatomy as aesthetics. Slender-necked breeds such as whippets and greyhounds carry minimal muscle mass over the trachea, meaning narrow 15mm straps concentrate pressure during sudden lunges toward a squirrel. Widening the profile to 25mm—or opting for a tapered martingale cut—distributes force across three vertebrae instead of one."
      },
      {
        type: "specs",
        title: "Collar Material & Hardware Benchmark",
        rows: [
          { attribute: "Hide Weight", detail: "4.0–4.5 mm full-grain bridle", note: "Single-layer cut, hand-burnished edges" },
          { attribute: "Buckle & D-Ring", detail: "Sand-cast solid brass (320 kg load)", note: "Zero welded seams; salt-corrosion resistant" },
          { attribute: "Stitching", detail: "1.0 mm waxed linen thread", note: "Saddle-stitched; one broken stitch won't unravel" },
          { attribute: "Break-in Period", detail: "14–21 days of daily wear", note: "Condition twice yearly with beeswax balm" }
        ]
      },
      {
        type: "heading",
        text: "Caring for Rain-Soaked Saddlery"
      },
      {
        type: "paragraph",
        text: "Never dry a soaked leather collar beside a radiator. Rapid heat draws out natural waxes and leaves the grain brittle. Wipe mud off with a damp cloth, hang the strap at room temperature overnight, and rub a pea-sized drop of neutral balm into the flesh side once a season. Done right, one collar often outlives the leash clips attached to it."
      }
    ]
  },
  {
    id: "2",
    slug: "elevated-stoneware-and-merino-caves",
    title: "Elevated Stoneware & Merino Caves: Designing a Calm Feline Corner",
    excerpt: "How whisker-friendly shallow bowls and breathable felted wool pods respect a cat's posture, scent memory, and need for visual retreat.",
    coverImage: "/src/assets/images/cat_merino_ceramic_1796578736877.jpg",
    coverAlt: "Tortoiseshell cat sleeping inside a heather-grey merino wool felt cave bed next to an elevated stoneware bowl",
    date: "November 04, 2026",
    readTime: "6 min read",
    category: "Cat Objects",
    species: "cats",
    author: defaultAuthor,
    tags: ["Feline Ergonomics", "Ceramics", "Merino Felt"],
    sections: [
      {
        type: "paragraph",
        text: "Cats experience domestic interiors from thirty centimeters off the floor, where drafts linger and acoustic echoes bounce off hard tiles. Much of what passes for feline furniture treats cats as an afterthought—polyester fleece boxes that trap static electricity and deep plastic bowls that irritate sensitive facial vibrissae."
      },
      {
        type: "paragraph",
        text: "When we rebuilt our living-room feeding and rest station around two natural materials—unbleached New Zealand merino felt and kiln-fired stoneware—the behavioral shift was immediate. Within forty-eight hours, our tortoiseshell Fig abandoned the cardboard shipping box she had guarded for months."
      },
      {
        type: "image",
        src: "/src/assets/images/cat_merino_ceramic_1796578736877.jpg",
        alt: "Cat curled in merino felt pod beside stoneware dish",
        caption: "Fig. 1 — A 15 cm diameter stoneware dish set on a solid oak cross-stand keeps cervical posture neutral during meals.",
        size: "wide"
      },
      {
        type: "heading",
        text: "Whisker Fatigue and Bowl Geometry"
      },
      {
        type: "paragraph",
        text: "A cat's whiskers are finely tuned proprioceptive sensors lined with nerve endings. Eating from a narrow, high-walled bowl forces those whiskers against cold rims with every bite, triggering sensory overload that often causes cats to scoop kibble onto the rug before eating. A wide, shallow stoneware platter—14 to 16 cm across with a gentle 2.5 cm lip—keeps whiskers clear while preventing food from sliding over the edge."
      },
      {
        type: "specs",
        title: "Feline Dining & Rest Specifications",
        rows: [
          { attribute: "Bowl Elevation", detail: "8.5–10.0 cm rim height", note: "Aligns esophagus horizontally for adult cats" },
          { attribute: "Glaze Safety", detail: "Lead-free vitrified stoneware", note: "Non-porous; prevents feline chin acne" },
          { attribute: "Cave Shell", detail: "6 mm wet-felted merino wool", note: "Naturally thermoregulating and odor-resistant" },
          { attribute: "Opening Ratio", detail: "19 cm arched aperture", note: "Allows clear sightline without feeling exposed" }
        ]
      },
      {
        type: "quote",
        quote: "Good feline objects work quietly with instinct: warmth from lanolin-rich wool, weight that never slides on limestone, and a doorway wide enough to watch the room.",
        author: "Clara Vance"
      }
    ]
  },
  {
    id: "3",
    slug: "y-front-harnesses-and-shoulder-mechanics",
    title: "Why Y-Front Harnesses Matter: Shoulder Mechanics and Trail Textiles",
    excerpt: "Comparing straight-across chest straps against anatomical Y-front harnesses—and why waxed canvas and braided cotton beat stiff webbing on muddy trails.",
    coverImage: "/src/assets/images/dog_waxed_harness_1796578737353.jpg",
    coverAlt: "Golden retriever on a misty forest path wearing an olive waxed-canvas Y-front harness and braided cotton rope lead",
    date: "October 22, 2026",
    readTime: "8 min read",
    category: "Dog Gear",
    species: "dogs",
    author: defaultAuthor,
    tags: ["Biomechanics", "Waxed Canvas", "Trail Gear"],
    sections: [
      {
        type: "paragraph",
        text: "Watch a dog trot in slow motion and the first thing you notice is how far forward the scapula glides with each stride. Unlike humans, dogs have no rigid collarbone; their front legs attach to the ribcage entirely through muscle and fascia. Any harness strap cutting horizontally across the point of the shoulder restricts that forward reach."
      },
      {
        type: "heading",
        text: "Tracing the Sternum Instead of the Joint"
      },
      {
        type: "paragraph",
        text: "An anatomical Y-front harness meets directly over the manubrium—the bony tip of the breastbone—before branching cleanly downward between the forelegs. This leaves the entire shoulder blade free to rotate through a natural gait while routing leash tension onto the ribcage rather than the throat."
      },
      {
        type: "image",
        src: "/src/assets/images/dog_waxed_harness_1796578737353.jpg",
        alt: "Golden retriever wearing olive Y-front harness in woodland",
        caption: "Fig. 2 — Notice how the front chest ring sits squarely below the neck base, leaving full clearance ahead of the humerus.",
        size: "wide"
      },
      {
        type: "specs",
        title: "Fit Checkpoints Before Every Walk",
        rows: [
          { attribute: "Neck Clearance", detail: "2 flat fingers under strap", note: "Must sit below the soft trachea hollow" },
          { attribute: "Axilla Gap", detail: "3–4 cm behind elbow", note: "Prevents underarm chafing on long hikes" },
          { attribute: "Outer Shell", detail: "10 oz dry-waxed cotton", note: "Sheds mist without stiff synthetic crinkle" },
          { attribute: "Lining", detail: "Brushed organic flannel", note: "Gentle against double coats and short fur" }
        ]
      },
      {
        type: "paragraph",
        text: "Paired with a 12 mm braided cotton rope lead, the waxed-canvas harness absorbs sudden directional shifts quietly. Rope leads with spliced leather stops offer comfortable grip even in wet gloves, avoiding the rope burn common with flat polypropylene tape."
      }
    ]
  },
  {
    id: "4",
    slug: "tactile-enrichment-walnut-sisal-hemp",
    title: "Tactile Enrichment: Trading Plastic Feathers for Sisal, Wool, and Walnut",
    excerpt: "Why natural fibers, untreated hardwoods, and quiet mechanical movement satisfy a cat's hunting sequence far longer than battery-powered novelties.",
    coverImage: "/src/assets/images/cat_walnut_sisal_toys_1796578737137.jpg",
    coverAlt: "Hand-turned walnut wand toy with natural feathers, braided hemp mouse, and woven sisal mat on travertine",
    date: "October 09, 2026",
    readTime: "5 min read",
    category: "Cat Objects",
    species: "cats",
    author: defaultAuthor,
    tags: ["Enrichment", "Natural Fibers", "Woodcraft"],
    sections: [
      {
        type: "paragraph",
        text: "A cat's play session is rarely random; it mirrors a compressed predatory sequence—stalk, chase, pounce, catch, and groom. Neon plastic wands with crinkly cellophane strips often trigger a thirty-second burst of curiosity before ending up chewed in half or ignored beneath a sofa."
      },
      {
        type: "paragraph",
        text: "Natural materials engage paws and teeth differently. Untreated raw sisal fibers catch claws cleanly during horizontal stretching, allowing a cat to shed old claw sheaths without tearing upholstery. Meanwhile, braided hemp and boiled wool hold subtle dried valerian or silvervine scent without synthetic dyes."
      },
      {
        type: "quote",
        quote: "Weight distribution in a wand toy determines how convincing the prey feels. A turned walnut handle gives you fingertip control over a slow stalk.",
        author: "Maren Lindqvist",
        source: "Feline Behavior & Design Studio"
      },
      {
        type: "specs",
        title: "Safe Enrichment Material Matrix",
        rows: [
          { attribute: "Wand Shaft", detail: "Oiled American walnut & birch", note: "Beeswax finish; zero polyurethane varnish" },
          { attribute: "Tether Cord", detail: "2.5 mm braided hemp twine", note: "Store out of reach between supervised play" },
          { attribute: "Scratch Mat", detail: "Unbleached woven agave sisal", note: "Flat floor weave suits horizontal scratchers" },
          { attribute: "Fillers", detail: "Carded sheep wool & silvervine", note: "Quiet rustle; safe for vigorous bunny-kicks" }
        ]
      }
    ]
  },
  {
    id: "5",
    slug: "mudroom-edit-field-coats-and-linen",
    title: "The Mudroom Edit: Field Coats, Brass Tags, and Fast-Drying Linen",
    excerpt: "Streamlining wet-weather returns with breathable waxed-cotton coats, silent stamped brass ID tags, and high-absorbency waffle-weave towels.",
    coverImage: "/src/assets/images/dog_field_coat_linen_1796578738120.jpg",
    coverAlt: "Folded sage waxed-cotton dog field coat with corduroy collar, stamped brass ID tag, and waffle linen towel on a slate bench",
    date: "September 26, 2026",
    readTime: "6 min read",
    category: "Materials & Care",
    species: "both",
    author: defaultAuthor,
    tags: ["Outerwear", "Linen", "Mudroom Care"],
    sections: [
      {
        type: "paragraph",
        text: "Autumn walks are won or lost in the first three minutes inside the front door. A heavy microfiber towel stays clammy on its hook for hours, and an overly insulated synthetic coat leaves short-coated dogs damp with condensation underneath."
      },
      {
        type: "heading",
        text: "Breathable Rain Protection Without Plastic Backing"
      },
      {
        type: "paragraph",
        text: "Dry-waxed cotton sheds steady rain while letting body heat escape along the ribcage. A soft corduroy collar flips forward to shield sensitive ears against sleet, and wide belly tabs keep road grit off the chest without trapping moisture."
      },
      {
        type: "image",
        src: "/src/assets/images/dog_field_coat_linen_1796578738120.jpg",
        alt: "Sage waxed field coat, stamped brass ID tag, and waffle linen towel",
        caption: "Fig. 3 — Three doorway essentials: 8 oz waxed cotton, 2 mm deep-stamped brass identification, and unbleached Belgian waffle linen.",
        size: "default"
      },
      {
        type: "specs",
        title: "Doorway Textile Care Guide",
        rows: [
          { attribute: "Field Coat", detail: "Brush dry mud, sponge cold water", note: "Never machine-wash or tumble dry waxed cotton" },
          { attribute: "ID Tag", detail: "2 mm solid brass, deep-stamped", note: "Won't wear smooth like shallow laser etching" },
          { attribute: "Drying Towel", detail: "450 gsm waffle-weave linen", note: "Dries 2x faster than terry cotton; zero odor" }
        ]
      }
    ]
  }
];
