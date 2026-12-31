export const plumbingToolSubcategories = [
  {
    id: "wrenches-gripping-tools",
    name: "Wrenches and gripping tools",
    products: [
      "pipe wrench",
      "offset pipe wrench",
      "end pipe wrench",
      "basin wrench",
      "faucet wrench",
      "strap wrench",
      "chain wrench",
      "adjustable wrench",
      "combination wrench",
      "socket wrench",
      "ratchet wrench",
      "torque wrench",
      "internal pipe wrench",
      "spud wrench",
      "valve key",
      "meter key",
      "tongue-and-groove pliers",
      "slip-joint pliers",
      "locking pliers",
      "needle-nose pliers",
    ],
  },
  {
    id: "measuring-marking-tools",
    name: "Measuring and marking tools",
    products: [
      "tape measure",
      "ruler",
      "caliper",
      "pipe wrap",
      "spirit level",
      "laser level",
      "torpedo level",
      "square",
      "plumb bob",
      "chalk line",
      "pipe marker",
      "inspection mirror",
    ],
  },
  {
    id: "cutting-pipe-preparation-tools",
    name: "Cutting and pipe-preparation tools",
    products: [
      "tubing cutter",
      "mini tubing cutter",
      "ratcheting tubing cutter",
      "pipe cutter",
      "PVC cutter",
      "PEX cutter",
      "soil-pipe cutter",
      "hacksaw",
      "reciprocating saw",
      "portable bandsaw",
      "pipe saw",
      "hole saw",
      "deburring tool",
      "pipe reamer",
      "chamfering tool",
      "pipe beveler",
      "end-preparation tool",
      "angle grinder",
    ],
  },
  {
    id: "threading-bending-forming-tools",
    name: "Threading, bending and forming tools",
    products: [
      "manual pipe threader",
      "ratcheting pipe threader",
      "electric pipe threader",
      "pipe threading machine",
      "threading dies",
      "pipe taps",
      "pipe-bending machine",
      "tubing bender",
      "spring pipe bender",
      "flare tool",
      "swaging tool",
      "tube expander",
      "pipe grooving machine",
    ],
  },
  {
    id: "joining-connection-tools",
    name: "Joining and connection tools",
    products: [
      "soldering torch",
      "plumbing soldering kit",
      "brazing torch",
      "pipe press tool",
      "press-tool jaws and rings",
      "PEX crimper",
      "PEX expander",
      "cinch-clamp tool",
      "PPR fusion machine",
      "plastic-pipe fusion machine",
      "electrofusion machine",
      "solvent-weld applicator",
    ],
  },
  {
    id: "drain-sewer-tools",
    name: "Drain and sewer tools",
    products: [
      "sink plunger",
      "toilet plunger",
      "hand drain auger",
      "drum auger",
      "closet auger",
      "power drain cleaner",
      "sewer-cleaning machine",
      "drain inspection camera",
      "sewer camera locator",
      "hydro jetter",
      "drain-cleaning nozzles",
    ],
  },
  {
    id: "testing-inspection-equipment",
    name: "Testing and inspection equipment",
    products: [
      "pressure test pump",
      "pressure gauge",
      "test plugs",
      "manometer",
      "water-flow meter",
      "leak detector",
      "ultrasonic leak detector",
      "gas leak detector",
      "pipe inspection camera",
      "borescope",
      "thermal camera",
      "pipe locator",
      "moisture meter",
      "water-quality meter",
    ],
  },
  {
    id: "fixture-repair-tools",
    name: "Fixture and repair tools",
    products: [
      "faucet installer tool",
      "faucet handle puller",
      "cartridge puller",
      "valve-seat wrench",
      "shower-valve socket",
      "sink-drain wrench",
      "tub-drain remover",
      "toilet auger",
      "toilet-flange tool",
      "radiator key",
      "valve wrench",
    ],
  },
  {
    id: "pipe-supports-job-site-equipment",
    name: "Pipe supports and job-site equipment",
    products: [
      "pipe vise",
      "bench vise",
      "tripod pipe stand",
      "pipe jack",
      "pipe alignment clamp",
      "pipe threading stand",
      "pipe freezing kit",
      "core drill",
      "rotary hammer",
      "cordless drill",
      "impact driver",
      "pipe-cleaning brush",
    ],
  },
  {
    id: "pumps-larger-equipment",
    name: "Pumps and larger equipment",
    products: [
      "sump pump",
      "submersible pump",
      "sewage pump",
      "water-transfer pump",
      "pressure washer",
      "drain jetter",
      "pipe-press machine",
      "pipe-fusion machine",
    ],
  },
  {
    id: "safety-gear",
    name: "Safety gear",
    products: [
      "safety glasses",
      "face shield",
      "work gloves",
      "heat-resistant gloves",
      "hearing protection",
      "respirator",
      "knee pads",
    ],
  },
];

const acronyms = new Set(["PEX", "PPR", "PVC"]);

function formatProductName(name) {
  return name
    .split(" ")
    .map((word) => {
      const uppercaseWord = word.toUpperCase();
      return acronyms.has(uppercaseWord)
        ? uppercaseWord
        : `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
    })
    .join(" ");
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

let productIndex = 0;

export const plumbingToolsProducts = plumbingToolSubcategories.flatMap((subcategory) =>
  subcategory.products.map((productName) => {
    const subcategoryBasePrices = {
      "wrenches-gripping-tools": 1450,
      "measuring-marking-tools": 950,
      "cutting-pipe-preparation-tools": 2200,
      "threading-bending-forming-tools": 4800,
      "joining-connection-tools": 3200,
      "drain-sewer-tools": 1800,
      "testing-inspection-equipment": 4200,
      "fixture-repair-tools": 1600,
      "pipe-supports-job-site-equipment": 3500,
      "pumps-larger-equipment": 12500,
      "safety-gear": 850,
    };
    const basePrice = subcategoryBasePrices[subcategory.id] || 1500;
    const price = basePrice + ((productIndex * 397 + 125) % 1800);
    const discount = 10 + (productIndex % 21);
    const oldPrice = Math.round(price / (1 - discount / 100));
    productIndex += 1;

    return {
      id: `plumbing-tool-${subcategory.id}-${slugify(productName)}`,
      name: formatProductName(productName),
      category: "plumbing-tools",
      subcategory: subcategory.id,
      price: `KSh ${price.toLocaleString("en-KE")}`,
      oldPrice: `KSh ${oldPrice.toLocaleString("en-KE")}`,
      discount,
      stockStatus: "In Stock",
    };
  }),
);
