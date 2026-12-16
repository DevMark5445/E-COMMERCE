export const housePaintTypes = [
  { id: "interior-walls-ceilings", name: "Interior wall and ceiling paints" },
  { id: "exterior-walls-masonry", name: "Exterior wall and masonry paints" },
  { id: "textured-decorative-finishes", name: "Textured and decorative wall finishes" },
  { id: "primers-sealers-undercoats", name: "Primers, sealers, and undercoats" },
  { id: "wood-metal-finishes", name: "Wood and metal paints and finishes" },
  { id: "roof-paints", name: "Roof paints" },
  { id: "floor-paints", name: "Floor paints" },
  {
    id: "waterproofing-water-repellent",
    name: "Waterproofing and water-repellent coatings",
  },
];

export const housePaintBrands = [
  {
    id: "crown-paints-kenya",
    name: "Crown Paints Kenya",
    subcategories: housePaintTypes,
  },
  {
    id: "kansai-plascon-kenya",
    name: "Kansai Plascon Kenya",
    subcategories: housePaintTypes,
  },
  {
    id: "basco-duracoat",
    name: "Basco Products / DuraCoat",
    subcategories: housePaintTypes,
  },
  {
    id: "berger-robbialac",
    name: "Berger Paints Kenya / Robbialac",
    subcategories: housePaintTypes,
  },
  {
    id: "brand-not-specified",
    name: "Brand not specified",
    subcategories: [],
  },
];
