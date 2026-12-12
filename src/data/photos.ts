// =====================================================================
//  PHOTO DETAILS + CREDITS
//  ---------------------------------------------------------------------
//  One entry per photo, in the same order as the files:
//  the first entry describes public/plants/<slug>/1.jpg, and so on.
//
//  These are stock photos by other people. Every license here allows
//  commercial use. CC BY and CC BY-SA photos legally REQUIRE the credit
//  line that the gallery shows under the photo, so keep it.
//
//  Swapping in your own photo? Replace the .jpg, then change that entry
//  to just `{ alt: "..." }` so it stops crediting the old photographer.
// =====================================================================

export const licenseUrls = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;

export interface PhotoCredit {
  author: string;
  license: keyof typeof licenseUrls;
  /** Page the photo came from (shows the photographer and license). */
  source: string;
}

export interface PlantPhoto {
  alt: string;
  /** CSS object-position, for photos the portrait frame would crop badly. */
  position?: string;
  /** Leave out for your own photos. */
  credit?: PhotoCredit;
}

// All sources checked 2026-12-10. Files were resized for the web.
export const plantPhotos: Record<string, PlantPhoto[]> = {
  "golden-ragwort": [
    {
      alt: "A drift of golden ragwort in bloom, yellow daisies held above rounded green leaves",
      credit: {
        author: "Cbaile19",
        license: "CC0",
        source:
          "https://commons.wikimedia.org/wiki/File:Packera_aurea,_Bird_Park,_2026-04-21-2.jpg",
      },
    },
    {
      alt: "Close view of golden ragwort's bright yellow daisy-like flowers",
      credit: {
        author: "Cbaile19",
        license: "CC0",
        source:
          "https://commons.wikimedia.org/wiki/File:Packera_aurea,_2024-04-30,_Kane_Woods,_01.jpg",
      },
    },
    {
      alt: "Golden ragwort's low rosette of rounded, scalloped leaves among fallen leaves",
      credit: {
        author: "Tom Pollard",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/263164446",
      },
    },
  ],
  "golden-alexanders": [
    {
      alt: "Golden alexanders flower head, many small clusters of tiny yellow flowers",
      position: "35% 50%",
      credit: {
        author: "Cbaile19",
        license: "CC0",
        source:
          "https://commons.wikimedia.org/wiki/File:Zizia_aurea,_Bird_Park,_2026-04-21-3.jpg",
      },
    },
    {
      alt: "Golden alexanders in bloom above its divided, toothed leaves",
      credit: {
        author: "Andrew Conboy",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/126070850",
      },
    },
    {
      alt: "Yellow golden alexanders umbel seen from above against green foliage",
      credit: {
        author: "Seth Wollney",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/382594702",
      },
    },
  ],
  "indian-pink": [
    {
      alt: "Close view of Indian pink's red tubular flowers opening into pale yellow stars",
      credit: {
        author: "Laura Clark",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/16869711",
      },
    },
    {
      alt: "Indian pink plant with red and yellow flowers above a whorl of pointed green leaves",
      credit: {
        author: "Shelby Lyn Sanders",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/648625867",
      },
    },
    {
      alt: "Several Indian pink stems blooming on a woodland floor",
      credit: {
        author: "Courtney Alley",
        license: "CC0",
        source:
          "https://www.inaturalist.org/photos/279061205",
      },
    },
  ],
  "eastern-bluestar": [
    {
      alt: "Clusters of pale blue, star-shaped eastern bluestar flowers against dark green leaves",
      credit: {
        author: "Michael J. Papay",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/484510310",
      },
    },
    {
      alt: "Eastern bluestar flowering on a wooded bank, showing its broad pointed leaves",
      credit: {
        author: "jonathan hunsberger",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/488997663",
      },
    },
    {
      alt: "A mature eastern bluestar clump covered in pale blue flowers in a garden",
      credit: {
        author: "Sten Porse",
        license: "CC BY-SA 3.0",
        source:
          "https://commons.wikimedia.org/wiki/File:Amsonia-tabernaemontana-habitus.JPG",
      },
    },
  ],
  "mountain-mint": [
    {
      alt: "Mass of short-toothed mountain mint with silvery leaves and flower heads",
      credit: {
        author: "Mary Clock-Rust",
        license: "CC0",
        source:
          "https://www.inaturalist.org/photos/22035715",
      },
    },
    {
      alt: "Close view of mountain mint's small white flowers and silver-green bracts",
      credit: {
        author: "Alex Abair",
        license: "CC BY 4.0",
        source:
          "https://commons.wikimedia.org/wiki/File:Pycnanthemum_muticum_inflorescence.jpg",
      },
    },
    {
      alt: "Common buckeye butterfly feeding on mountain mint flowers",
      position: "42% 50%",
      credit: {
        author: "Judy Gallagher",
        license: "CC BY 2.0",
        source:
          "https://commons.wikimedia.org/wiki/File:Common_Buckeye_on_Mountain_Mint_-_Pycnanthemum_muticum,_Meadowood_Farm_SRMA,_Mason_Neck,_Virginia_(36395979341).jpg",
      },
    },
  ],
  "cardinal-flower": [
    {
      alt: "Spike of scarlet cardinal flower blooms against a soft green background",
      credit: {
        author: "Dan Vickers",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/562099504",
      },
    },
    {
      alt: "Whole cardinal flower plant, red flower spikes rising over green leaves",
      position: "50% 10%",
      credit: {
        author: "Hardyplants",
        license: "CC0",
        source:
          "https://commons.wikimedia.org/wiki/File:Lobelia_cardinalis_habit.jpg",
      },
    },
    {
      alt: "Hummingbird feeding at a cardinal flower spike",
      position: "45% 50%",
      credit: {
        author: "John Stockla",
        license: "CC BY 4.0",
        source:
          "https://commons.wikimedia.org/wiki/File:Scarlet_Throated_Hummingbird_Feeding_on_Cardinal_Flower.jpg",
      },
    },
  ],
  "swamp-milkweed": [
    {
      alt: "Rounded rose-pink swamp milkweed flower clusters with long green leaves",
      credit: {
        author: "Scott Ward",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/208079956",
      },
    },
    {
      alt: "Close view of swamp milkweed's pink flowers and buds",
      credit: {
        author: "Tom Scavo",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/212468713",
      },
    },
    {
      alt: "Tall swamp milkweed stem with narrow leaves and a pink flower cluster on top",
      position: "50% 10%",
      credit: {
        author: "Jasper Shide",
        license: "CC0",
        source:
          "https://commons.wikimedia.org/wiki/File:Asclepias_incarnata_-_Swamp_Milkweed_(7-15-24)_02.jpg",
      },
    },
  ],
  "sweet-joe-pye-weed": [
    {
      alt: "Tall sweet Joe Pye weed topped with large domes of mauve-pink flowers",
      credit: {
        author: "KatieLMiller",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/9308134",
      },
    },
    {
      alt: "Stand of sweet Joe Pye weed blooming along a woodland edge",
      credit: {
        author: "Liren Varghese",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/713413674",
      },
    },
    {
      alt: "Close view of sweet Joe Pye weed's pale pink flower cluster",
      credit: {
        author: "Chad Zirbel",
        license: "CC0",
        source:
          "https://www.inaturalist.org/photos/217886428",
      },
    },
  ],
  "pink-turtlehead": [
    {
      alt: "Pink turtlehead's hooded rose-pink flowers above narrow toothed leaves",
      credit: {
        author: "Michael Wolf",
        license: "CC BY-SA 3.0",
        source:
          "https://commons.wikimedia.org/wiki/File:Chelone_obliqua_02.jpg",
      },
    },
    {
      alt: "Pink turtlehead blooming beside a stream",
      credit: {
        author: "Anne Parker",
        license: "CC BY 4.0",
        source:
          "https://www.inaturalist.org/photos/567134355",
      },
    },
  ],
};
