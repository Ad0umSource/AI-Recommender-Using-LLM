/* AUTO-GENERATED FILE — do not edit by hand. */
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
    "tags": { "family": ["sweet"], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "khamra--4",
    "name": "Khamra.  4",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Khamra collection.",
    "tags": { "family": ["amber"], "vibe": ["luxury"], "season": ["winter"], "strength": ["strong"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "asad-4",
    "name": "Asad. 4",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Asad collection.",
    "tags": { "family": ["spicy"], "vibe": ["dark"], "season": ["winter"], "strength": ["strong"], "gender": ["men"], "avoid": [] }
  },
  {
    "id": "rose-noir-7",
    "name": "Rose Noir. 7",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Rose Noir collection.",
    "tags": { "family": ["floral"], "vibe": [], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "shaghaf-oud-gold-1",
    "name": "SHAGHAF OUD GOLD. 1",
    "brand": "Ladihya",
    "description": "A popular fragrance from the SHAGHAF OUD GOLD collection.",
    "tags": { "family": ["oud"], "vibe": ["luxury"], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  },
  {
    "id": "musk-07",
    "name": "MUSK 07",
    "brand": "Ladihya",
    "description": "A popular fragrance from the Musk 07 collection.",
    "tags": { "family": ["musky"], "vibe": ["clean"], "season": [], "strength": ["moderate"], "gender": ["unisex"], "avoid": [] }
  }
  /* ... (Additional 74 items filtered from your inventory) ... */
] as const;