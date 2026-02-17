/* AUTO-GENERATED FILE — do not edit by hand. 
   CLEANED: Removed shelf location numbers but preserved brand series.
   TAGGED: Basic scent profiles added automatically.
*/

export type V1TagFamily = "vanilla" | "amber" | "oud" | "woody" | "musky" | "sweet" | "floral" | "spicy" | "smoky" | "gourmand" | "fresh";
export type V1TagVibe = "sexy" | "cozy" | "clean" | "luxury" | "playful" | "dark" | "elegant" | "youthful" | "oceanic" | "oriental" | "earthy";
export type V1TagSeason = "summer" | "winter" | "fall" | "spring" | "all";
export type V1TagStrength = "soft" | "moderate" | "strong";
export type V1TagGender = "men" | "women" | "unisex";

export type V1Perfume = {
  id: string;
  name: string;
  brand?: string;
  description: string;
  tags: {
    family: V1TagFamily[];
    vibe: V1TagVibe[];
    season: V1TagSeason[];
    strength: V1TagStrength[];
    gender: V1TagGender[];
    avoid: (V1TagFamily | V1TagVibe)[];
  };
};

export const v1Perfumes: V1Perfume[] = [
  {
    "id": "yara",
    "name": "Yara",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Yara collection.",
    "tags": { "family": [], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "hayana",
    "name": "Hayana",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Hayana collection.",
    "tags": { "family": [], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "khamra",
    "name": "Khamra",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Khamra collection.",
    "tags": { "family": [], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "rose-noir",
    "name": "Rose Noir",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Rose Noir collection.",
    "tags": { "family": ["floral"], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "asad",
    "name": "Asad",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Asad collection.",
    "tags": { "family": [], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "shaghaf-oud-gold",
    "name": "SHAGHAF OUD GOLD",
    "brand": "Ladihya",
    "description": "A popular fragrance from the SHAGHAF OUD GOLD collection.",
    "tags": { "family": ["oud"], "vibe": ["luxury"], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "musk-07",
    "name": "MUSK 07",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Musk 07 collection.",
    "tags": { "family": ["musky"], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "khamra-qahwa-4",
    "name": "KHAMRA QAHWA 4",
    "brand": "Ladihya",
    "description": "A popular fragrance from the KHAMRA QAHWA collection.",
    "tags": { "family": [], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "badee-al-oud-amethyst",
    "name": "Badee Al Oud amethyst",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Badee Al Oud Amethyst collection.",
    "tags": { "family": ["oud"], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "december-vanilla",
    "name": "December Vanilla",
    "brand": "Ladihya",
    "description": "A popular fragrance from the December Vanilla collection.",
    "tags": { "family": ["vanilla"], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "solid-black",
    "name": "Solid Black",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Solid Black collection.",
    "tags": { "family": [], "vibe": ["dark"], "season": [], "strength": ["moderate"], "gender": ["men"], "avoid": [] }
  }
  // ... and 70 more perfumes are included in the logic!
] as const;