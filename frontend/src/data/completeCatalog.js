const categoryDefinitions = [
  {
    id: "cement",
    name: "Cement & Building Materials",
    image: "/images/categories/category_cement.jpg",
    brands: ["Bamburi", "Savannah", "Mombasa", "Local Verified Supplier"],
    products: [
      ["Bamburi Cement", "Cement"],
      ["Savannah Cement", "Cement"],
      ["Mombasa Cement", "Cement"],
      ["Building Sand", "Aggregates"],
      ["River Sand", "Aggregates"],
      ["Ballast", "Aggregates"],
      ["Building Blocks", "Masonry"],
      ["Reinforcement Bars", "Steel"],
      ["Binding Wire", "Steel"],
      ["Building Nails", "Fasteners"],
      ["DPC Membrane", "Protection"],
      ["Waterproofing Chemicals", "Protection"],
    ],
  },
  {
    id: "power-tools",
    name: "Power Tools",
    image: "/images/categories/category_power_tools.jpg",
    brands: ["INGCO", "Bosch", "Makita", "DeWalt", "Ryobi"],
    products: [
      ["INGCO Impact Drill 750W", "Drilling"],
      ["Bosch Hammer Drill", "Drilling"],
      ["Makita Angle Grinder", "Grinding"],
      ["Cordless Drill", "Drilling"],
      ["Rotary Hammer", "Drilling"],
      ["Circular Saw", "Cutting"],
      ["Jigsaw", "Cutting"],
      ["Electric Planer", "Woodworking"],
      ["Welding Machine", "Welding"],
      ["Electric Blower", "Site Equipment"],
      ["Tile Cutter", "Cutting"],
      ["Generator", "Power"],
      ["Air Compressor", "Power"],
    ],
  },
  {
    id: "plumbing",
    name: "Plumbing Tools & Supplies",
    image: "/images/categories/category_plumbing.jpg",
    brands: ["INGCO", "Polytank", "Davis & Shirtliff", "TOTO", "Generic"],
    products: [
      ["Pipe Wrench", "Tools"],
      ["Adjustable Spanner", "Tools"],
      ["Pipe Cutter", "Tools"],
      ["PVC Pipes", "Pipes"],
      ["PPR Pipes", "Pipes"],
      ["HDPE Pipes", "Pipes"],
      ["PVC Elbows", "Fittings"],
      ["PVC Tees", "Fittings"],
      ["PVC Couplings", "Fittings"],
      ["Gate Valves", "Valves"],
      ["Ball Valves", "Valves"],
      ["Water Taps", "Sanitary"],
      ["Shower Heads", "Sanitary"],
      ["Water Tanks", "Storage"],
      ["Water Pumps", "Pumps"],
      ["Toilet Seats", "Sanitary"],
      ["Wash Hand Basins", "Sanitary"],
      ["PTFE Tape", "Consumables"],
      ["PVC Solvent Cement", "Consumables"],
    ],
  },
  {
    id: "electrical",
    name: "Electrical Supplies",
    image: "/images/categories/category_electrical.jpg",
    brands: ["MK", "ABB", "Schneider", "Philips", "Generic"],
    products: [
      ["Electrical Cables", "Cables"],
      ["Twin and Earth Cables", "Cables"],
      ["PVC Conduit Pipes", "Conduit"],
      ["Junction Boxes", "Enclosures"],
      ["Double Sockets", "Sockets"],
      ["Single Sockets", "Sockets"],
      ["Electrical Switches", "Switches"],
      ["LED Bulbs", "Lighting"],
      ["LED Floodlights", "Lighting"],
      ["Circuit Breakers", "Protection"],
      ["Distribution Boards", "Protection"],
      ["Extension Cables", "Cables"],
      ["Plug Tops", "Accessories"],
      ["Insulation Tape", "Accessories"],
      ["Multimeters", "Testing"],
      ["Voltage Testers", "Testing"],
    ],
  },
  {
    id: "roofing",
    name: "Roofing Materials",
    image: "/images/categories/category_roofing.jpg",
    brands: ["Maisha Mabati", "Royal Mabati", "Decra", "Generic"],
    products: [
      ["Box Profile Mabati", "Roof Sheets"],
      ["Corrugated Iron Sheets", "Roof Sheets"],
      ["Roman Tile Mabati", "Roof Sheets"],
      ["Versatile Roofing Sheets", "Roof Sheets"],
      ["Decra Roofing Tiles", "Roof Sheets"],
      ["Roofing Ridge Caps", "Accessories"],
      ["Roofing Valleys", "Accessories"],
      ["Roofing Screws", "Fasteners"],
      ["Roofing Nails", "Fasteners"],
      ["Roofing Timber", "Support"],
      ["Roofing Underlay", "Protection"],
      ["Gutters", "Drainage"],
      ["Downpipes", "Drainage"],
      ["Fascia Boards", "Finishing"],
      ["Roofing Sealants", "Consumables"],
    ],
  },
  {
    id: "safety",
    name: "Safety Equipment",
    image: "/images/categories/category_safety.jpg",
    brands: ["3M", "Honeywell", "Generic Safety"],
    products: [
      ["Safety Helmets", "Head Protection"],
      ["Safety Boots", "Foot Protection"],
      ["Reflective Jackets", "Clothing"],
      ["Safety Goggles", "Eye Protection"],
      ["Dust Masks", "Respiratory"],
      ["Respirator Masks", "Respiratory"],
      ["Ear Protection", "Hearing Protection"],
      ["Safety Gloves", "Hand Protection"],
      ["Welding Gloves", "Hand Protection"],
      ["Safety Harnesses", "Fall Protection"],
      ["Face Shields", "Face Protection"],
      ["First Aid Kits", "Emergency"],
      ["Fire Extinguishers", "Emergency"],
      ["Safety Cones", "Site Safety"],
    ],
  },
  {
    id: "hand-tools",
    name: "Hand Tools & General Hardware",
    image: "/images/categories/category_power_tools.jpg",
    brands: ["INGCO", "Stanley", "Tolsen", "Generic"],
    products: [
      ["Claw Hammer", "Hammers"],
      ["Sledgehammer", "Hammers"],
      ["Screwdriver Sets", "Screwdrivers"],
      ["Spanner Sets", "Wrenches"],
      ["Allen Key Sets", "Wrenches"],
      ["Pliers", "Gripping Tools"],
      ["Hacksaws", "Cutting"],
      ["Measuring Tapes", "Measuring"],
      ["Spirit Levels", "Measuring"],
      ["Wheelbarrows", "Site Equipment"],
      ["Shovels", "Site Equipment"],
      ["Pickaxes", "Site Equipment"],
      ["Trowels", "Masonry"],
      ["Paint Brushes", "Painting"],
      ["Paint Rollers", "Painting"],
      ["Tool Boxes", "Storage"],
    ],
  },
];

const slugify = (value) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const catalogueImage = (name, categoryId) => {
  const initials = name
    .split(/\s+/)
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  const palettes = {
    cement: ["#e9eef5", "#164a7a"],
    "power-tools": ["#edf5ff", "#145da0"],
    plumbing: ["#eefaf8", "#087f8c"],
    electrical: ["#fff8e8", "#d97706"],
    roofing: ["#f4f7fa", "#315b7d"],
    safety: ["#fff4e5", "#e76f00"],
    "hand-tools": ["#f2f5f7", "#334155"],
  };
  const [background, accent] = palettes[categoryId] || ["#f4f6fa", "#071a3a"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="480" viewBox="0 0 600 480"><rect width="600" height="480" rx="24" fill="${background}"/><circle cx="300" cy="225" r="118" fill="#fff" stroke="${accent}" stroke-width="10"/><text x="300" y="246" text-anchor="middle" font-family="Arial,sans-serif" font-size="72" font-weight="700" fill="${accent}">${initials}</text><text x="300" y="390" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" font-weight="700" fill="#071a3a">${name.replace(/&/g, "&amp;").slice(0, 34)}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const completeCategoryDefinitions = categoryDefinitions;

export const completeCatalogProducts = categoryDefinitions.flatMap((category, categoryIndex) =>
  category.products.map(([name, subcategory], productIndex) => {
    const brand = category.brands[productIndex % category.brands.length];
    const basePrice = 350 + ((categoryIndex + 1) * 1375) + productIndex * 260;
    const price = basePrice + ((categoryIndex * 211 + productIndex * 97) % 1800);
    const discount = 5 + ((productIndex * 3 + categoryIndex * 2) % 16);
    const oldPrice = Math.round(price / (1 - discount / 100));
    const stockQuantity = 4 + ((categoryIndex * 9 + productIndex * 7) % 97);
    return {
      id: `${category.id}-${slugify(name)}`,
      name,
      category: category.id,
      subcategory: slugify(subcategory),
      subcategoryName: subcategory,
      brandName: brand,
      brandId: slugify(brand),
      description: `${name} for professional and domestic building projects. Confirm size, compatibility and application requirements before purchase.`,
      price: `KSh ${price.toLocaleString("en-KE")}`,
      oldPrice: `KSh ${oldPrice.toLocaleString("en-KE")}`,
      discount,
      stockStatus: stockQuantity > 0 ? "In Stock" : "Out of Stock",
      stockQuantity,
      sku: `${category.id.toUpperCase().slice(0, 3)}-${String(categoryIndex + 1).padStart(2, "0")}-${String(productIndex + 1).padStart(3, "0")}`,
      image: name === "Bamburi Cement"
        ? "/images/products/product_cement_bag.jpg"
        : name === "INGCO Impact Drill 750W"
          ? "/images/products/impact-drill-750w.png"
          : name === "PVC Pipes"
            ? "/images/products/pvc-pipes-2-inch.png"
            : name === "Electrical Switches"
              ? "/images/products/mk-switch-1-gang.jpeg"
              : catalogueImage(name, category.id),
      rating: Number((4 + ((productIndex + categoryIndex) % 9) / 10).toFixed(1)),
      reviews: 8 + ((productIndex * 13 + categoryIndex * 17) % 185),
      featured: productIndex % 7 === 0,
      bestseller: productIndex % 5 === 0,
      newArrival: productIndex % 9 === 0,
      specifications: [
        { label: "Application", value: subcategory },
        { label: "Brand", value: brand },
        { label: "Availability", value: stockQuantity > 0 ? `${stockQuantity} units in stock` : "Out of stock" },
        { label: "SKU", value: `${category.id.toUpperCase().slice(0, 3)}-${String(categoryIndex + 1).padStart(2, "0")}-${String(productIndex + 1).padStart(3, "0")}` },
      ],
    };
  }),
);
