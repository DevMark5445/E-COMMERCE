import { housePaintBrands, housePaintTypes } from "./housePaints";

const listings = [
  {
    typeId: "interior-walls-ceilings",
    brands: {
      "crown-paints-kenya": [
        "Covermatt Emulsion",
        "Covermatt +2 Emulsion",
        "Vinyl Matt Luxury Emulsion",
        "Silk Vinyl Emulsion",
        "Economy Vesta Emulsion",
        "Jewel Vinyl Matt",
        "Jewel Silk",
      ],
      "kansai-plascon-kenya": ["Budget Emulsion", "Vinyl Matt", "Vinyl Silk"],
      "basco-duracoat": [
        "Ultima Vinyl Silk Sheen Emulsion",
        "Ultima Classic Matt Emulsion",
        "Vinyl Matt Deluxe",
        "Health Protect Emulsion (Matt, Silk and Soft Satin)",
        "Fungicidal Matt Emulsion",
        "Ceiling Paint",
        "Superfast",
        "Tosha Emulsion",
      ],
      "berger-robbialac": ["Cover Emulsion", "Vinyl Matt Emulsion", "Vinyl Silk Emulsion"],
    },
  },
  {
    typeId: "exterior-walls-masonry",
    brands: {
      "crown-paints-kenya": ["Permaplast Emulsion", "Ultraguard Silicone"],
      "kansai-plascon-kenya": ["WeatherGuard"],
      "basco-duracoat": [
        "Ultima 100% Pure Acrylic Outdoor Protector",
        "Silicone Exterior Emulsion",
        "Duraplast Weather-Coat",
      ],
      "berger-robbialac": ["Weather Guard", "Silicone"],
    },
  },
  {
    typeId: "textured-decorative-finishes",
    brands: {
      "crown-paints-kenya": ["Ruff N’ Tuff", "Rock Master Texture"],
      "kansai-plascon-kenya": ["WallTex", "Wall Cover", "Archi-texture Graffiato"],
      "basco-duracoat": ["Real Roc", "Sandtex"],
      "berger-robbialac": ["TexturZ Tartaruga"],
    },
  },
  {
    typeId: "primers-sealers-undercoats",
    brands: {
      "crown-paints-kenya": [
        "Emulsion Undercoat",
        "Universal Undercoat",
        "Acrylic Primer Sealer Undercoat",
        "Plus 3 Masonry Primer",
        "Penetrating Primer",
        "Universal Alkali-Resisting Primer",
        "Vesta Regal Grey Primer",
        "White Wood Primer",
        "Aluminium Wood Primer",
      ],
      "kansai-plascon-kenya": [
        "Acrylic Primer Sealer Undercoat",
        "Universal Undercoat",
        "Plasco Binder",
      ],
      "basco-duracoat": [
        "Emulsion Undercoat",
        "Universal Undercoat",
        "Alkali Resistant Primer",
        "Acrylic Sealer",
        "Pink and White Primer",
        "Aluminium Wood Primer",
        "Aqua Wood Primer",
        "Rustguard Metal Primer",
      ],
      "berger-robbialac": [
        "Acrylic Binder Clear",
        "Acrylic Anticorrosive Primer",
        "Transeal",
      ],
    },
  },
  {
    typeId: "wood-metal-finishes",
    brands: {
      "crown-paints-kenya": [
        "Super Gloss",
        "Eggshell Finish",
        "Economy Vesta Gloss",
        "Wood Master Timber Stain",
        "AquaVar Varnish",
        "Woodseal Polyurethane Varnish",
        "Polyurethane Varnish (High Gloss and Matt)",
        "Two-Pack Polyurethane",
        "Multi-Purpose Clear Varnish",
        "Varnish Stains",
        "NC Sanding Sealer",
        "NC Varnish",
        "An-Teak Oil",
        "Ronseal Hardglaze",
      ],
      "kansai-plascon-kenya": [
        "Super Gloss",
        "Budget Gloss",
        "Woodcare Interior",
        "Woodcare Exterior",
        "Anteak Oil",
      ],
      "basco-duracoat": [
        "Ultima Aqua Gloss Enamel",
        "Super Gloss Enamel",
        "High Gloss Enamel",
        "Eggshell Finish",
        "WoodTech Timberex",
        "Polyurethane Woodseal",
        "Varnish Stain",
        "Multi-Purpose Varnish",
        "Two-Pack Polyurethane Varnish",
        "Aqua Wood Finish",
        "NC Sanding Sealer",
      ],
      "berger-robbialac": [
        "Shield Gloss",
        "Super Gloss",
        "Woodcare Sanding Sealer",
        "Polyurethane Varnish",
        "Varnish",
        "Woodcare Interior & Exterior",
      ],
    },
  },
  {
    typeId: "roof-paints",
    brands: {
      "crown-paints-kenya": ["Roof Paint", "Roof Master", "Economy Roof Paint"],
      "kansai-plascon-kenya": ["Roof Paint"],
      "basco-duracoat": [
        "Ultima Sun Proof 100% Acrylic Emulsion Roof Paint",
        "Roof Paint",
        "Roof Paint One Coat",
        "RoofTec Self-Priming Acrylic Roof Paint",
      ],
      "berger-robbialac": [],
    },
  },
  {
    typeId: "floor-paints",
    brands: {
      "crown-paints-kenya": ["Floor Paint", "Two-Pack Epoxy Floor Paint"],
      "kansai-plascon-kenya": ["Budget Floor Paint"],
      "basco-duracoat": ["Floor Paint", "Two-Pack Epoxy Floor Paint"],
      "berger-robbialac": [],
    },
  },
  {
    typeId: "waterproofing-water-repellent",
    brands: {
      "crown-paints-kenya": [
        "Rain Protek",
        "Damp Protek",
        "Butyl Rubber Paint Type A",
        "Silicone Water Repellent Solution",
      ],
      "kansai-plascon-kenya": [],
      "basco-duracoat": ["AquaTech Rainshield", "Clearsil"],
      "berger-robbialac": [],
    },
  },
];

const brandNames = new Map(housePaintBrands.map(({ id, name }) => [id, name]));
const paintTypeNames = new Map(housePaintTypes.map(({ id, name }) => [id, name]));

const paintPrices = {
  "interior-walls-ceilings": 3499,
  "exterior-walls-masonry": 4299,
  "textured-decorative-finishes": 4999,
  "primers-sealers-undercoats": 2799,
  "wood-metal-finishes": 3799,
  "roof-paints": 4599,
  "floor-paints": 4799,
  "waterproofing-water-repellent": 3899,
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const crownPaintAssets = {
  "Covermatt Emulsion": {
    image: "/images/house-paints/crown-covermatt.png",
    packSize: "20L",
  },
  "Covermatt +2 Emulsion": {
    image: "/images/house-paints/crown-covermatt-plus-2.png",
    packSize: "4L",
  },
  "Vinyl Matt Luxury Emulsion": {
    image: "/images/house-paints/luxury-vinylmatt.png",
    packSize: "4L",
  },
  "Economy Vesta Emulsion": {
    image: "/images/house-paints/crown-vesta-emulsion.jpeg",
    packSize: "20L",
  },
  "Jewel Vinyl Matt": {
    image: "/images/house-paints/crown-jewel-vinyl-matt.jpeg",
    packSize: "20L",
  },
  "Jewel Silk": {
    image: "/images/house-paints/crown-jewel-silk.png",
    packSize: "20L",
  },
  "Silk Vinyl Emulsion": {
    image: "/images/house-paints/silk-vinyl-emulsion.png",
    packSize: "4L",
  },
  "Permaplast Emulsion": {
    image: "/images/house-paints/crown-jewel-permaplast.jpeg",
    packSize: "20L",
  },
  "Woodseal Polyurethane Varnish": {
    image: "/images/house-paints/polyurethane-woodseal-clear-varnish.png",
    packSize: "4L",
  },
  "An-Teak Oil": {
    image: "/images/house-paints/woodmaster-anteak-oil-updated.png",
    packSize: "5L",
  },
  "Ultraguard Silicone": {
    image: "/images/house-paints/ultra-guard-silicone.png",
    packSize: "4L",
  },
};

const plasconPaintAssets = {
  "Budget Emulsion": {
    image: "/images/house-paints/plascon-budget-emulsion.jpeg",
    packSize: "4L",
  },
  "Budget Gloss": {
    image: "/images/house-paints/plascon-budget-gloss.jpeg",
    packSize: "4L",
  },
  "Woodcare Exterior": {
    image: "/images/house-paints/plascon-woodcare-exterior.jpeg",
    packSize: "5L",
  },
  "Archi-texture Graffiato": {
    image: "/images/house-paints/plascon-graffianite.jpeg",
    packSize: "20L",
  },
  "Super Gloss": {
    image: "/images/house-paints/plascon-super-gloss-enamel.jpeg",
    packSize: "20L",
  },
  "Roof Paint": {
    image: "/images/house-paints/plascon-roof-paint.jpeg",
    packSize: "20L",
  },
  "Vinyl Matt": {
    image: "/images/house-paints/plascon-vinyl-matt.jpeg",
    packSize: "4L",
  },
  "Vinyl Silk": {
    image: "/images/house-paints/plascon-vinyl-silk.jpeg",
    packSize: "4L",
  },
  "Wall Cover": {
    image: "/images/house-paints/plascon-wall-cover.jpeg",
    packSize: "20L",
  },
  "Woodcare Interior": {
    image: "/images/house-paints/plascon-woodcare-interior.jpeg",
    packSize: "5L",
  },
  "WallTex": {
    image: "/images/house-paints/plascon-walltex.jpeg",
    packSize: "20L",
  },
  "WeatherGuard": {
    image: "/images/house-paints/plascon-weatherguard.jpeg",
    packSize: "4L",
  },
  "Universal Undercoat": {
    image: "/images/house-paints/plascon-universal-undercoat.jpeg",
    packSize: "4L",
  },
  "Acrylic Primer Sealer Undercoat": {
    image: "/images/house-paints/plascon-primer-sealer-undercoat.jpeg",
    packSize: "4L",
  },
};

export const housePaintProducts = listings
  .flatMap(({ typeId, brands }) =>
    Object.entries(brands).flatMap(([brandId, productNames]) =>
      productNames.map((name, index) => {
        const asset =
          brandId === "crown-paints-kenya"
            ? crownPaintAssets[name]
            : brandId === "kansai-plascon-kenya"
              ? plasconPaintAssets[name]
              : undefined;
        const basePrice = paintPrices[typeId] || 3500;
        const price = basePrice + ((index * 230 + brandId.length * 17) % 800);
        const discount = 10 + ((index * 7 + brandId.length) % 21);
        const oldPrice = Math.round(price / (1 - discount / 100));

        return {
          id: `house-paint-${brandId}-${typeId}-${slugify(name)}`,
          name,
          category: "paints",
          brandId,
          brandName: brandNames.get(brandId),
          paintType: typeId,
          paintTypeName: paintTypeNames.get(typeId),
          packSize: asset?.packSize || "20L",
          price: `KSh ${price.toLocaleString("en-KE")}`,
          oldPrice: `KSh ${oldPrice.toLocaleString("en-KE")}`,
          discount,
          stockStatus: "In Stock",
          colors: [],
          ...(asset ? { image: asset.image } : {}),
        };
      }),
    ),
  );
