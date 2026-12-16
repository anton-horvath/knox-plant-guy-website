// -------------------------------------------------------------------
// Central site configuration. Edit these values to update contact
// details, tagline, and social links everywhere on the site.
// -------------------------------------------------------------------

export const site = {
  name: "Knox Plant Guy",
  shortName: "Knox Plant Guy",
  tagline: "Shade & rain-garden natives, grown in Knoxville.",
  description:
    "Small-batch native perennials for East Tennessee shade gardens and rain gardens. Grown with care by a solo grower in Knoxville.",
  location: "Knoxville, Tennessee · USDA Zone 7b",

  // --- Contact + social (edit these) ---
  email: "hello@knoxplantguy.com",
  instagram: "https://instagram.com/officialknoxplantguy",
  facebook: "https://www.facebook.com/profile.php?id=61597570924968",
  youtube: "https://www.youtube.com/channel/UC48NM96aYVVL01lDbifRwWQ",

  // Where you sell — shown on the home + about pages.
  market: "Farmers market & local pickup",
  seasonNote: "Find us March through November.",
} as const;

export type Site = typeof site;
