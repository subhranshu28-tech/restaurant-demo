export type Diet = "gf" | "df" | "n" | "v";

export type Dish = {
  name: string;
  description: string;
  price: string;
  tags?: string[];
  diet?: Diet[];
  signature?: boolean;
};

export type MenuSection = {
  id: string;
  title: string;
  note: string;
  items: Dish[];
};

export const dietLabels: Record<Diet, string> = {
  gf: "Gluten free",
  df: "Dairy free",
  n: "Contains nuts",
  v: "Vegetarian",
};

export const menu: MenuSection[] = [
  {
    id: "starters",
    title: "To Begin",
    note: "Cooked over the coals before the meat ever lands",
    items: [
      {
        name: "Empanadas de Carne",
        description:
          "Hand-crimped pastry, twelve-hour beef cheek, smoked paprika, burnt onion.",
        price: "9",
        diet: ["df"],
      },
      {
        name: "Grilled King Prawns",
        description:
          "Split and grilled over charcoal, aji molido butter, charred lemon.",
        price: "14",
        diet: ["gf"],
      },
      {
        name: "Provoleta",
        description:
          "Aged provolone seared in the pan, oregano, chilli honey, sourdough.",
        price: "11",
        diet: ["v"],
      },
      {
        name: "Beef Tartare",
        description:
          "Hand-cut fillet, smoked egg yolk, capers, bone marrow toast.",
        price: "16",
        diet: ["df"],
      },
      {
        name: "Charred Greens",
        description:
          "Hispi cabbage over embers, hazelnut, aged sherry vinegar.",
        price: "8",
        diet: ["gf", "n", "v"],
      },
    ],
  },
  {
    id: "parrilla",
    title: "From the Parrilla",
    note: "All steaks rested ten minutes, served with bone marrow butter",
    items: [
      {
        name: "Bife de Chorizo",
        description:
          "Sirloin, 35-day dry-aged, 300g. Deep crust, butter-soft centre.",
        price: "38",
        diet: ["gf"],
        signature: true,
      },
      {
        name: "Ojo de Bife",
        description:
          "Ribeye, 40-day dry-aged, 350g. The most marbled cut on the board.",
        price: "44",
        diet: ["gf"],
        signature: true,
      },
      {
        name: "Bife de Lomo",
        description: "Fillet, 250g. Lean, precise, quietly rich.",
        price: "42",
        diet: ["gf"],
      },
      {
        name: "Entraña",
        description:
          "Skirt, 250g. Coarse grain, fierce char, chimichurri on the side.",
        price: "29",
        diet: ["gf"],
      },
      {
        name: "Presa Ibérica",
        description:
          "Acorn-fed pork shoulder, 300g. Cooked slow then blasted over flame.",
        price: "32",
        diet: ["gf", "df"],
      },
      {
        name: "Whole Sea Bream",
        description:
          "Grilled in the basket, fennel, lemon, salsa verde.",
        price: "34",
        diet: ["gf", "df"],
      },
    ],
  },
  {
    id: "bone-in",
    title: "Bone-In Cuts",
    note: "Sold by weight, carved at the table — allow 25 minutes",
    items: [
      {
        name: "Tomahawk",
        description:
          "For two. Rib on the bone, French trimmed, 1.1kg. Peppercorn, garlic butter, chimichurri.",
        price: "£7.50 / 100g",
        diet: ["gf"],
        signature: true,
      },
      {
        name: "Chuleta de Lomo",
        description:
          "For one. Bone-in sirloin, 600g. Salt, fire, nothing else.",
        price: "£7.00 / 100g",
        diet: ["gf"],
      },
      {
        name: "T-Bone",
        description:
          "For two. Sirloin one side, fillet the other, 900g.",
        price: "£6.80 / 100g",
        diet: ["gf"],
      },
      {
        name: "Costilla de Ternera",
        description:
          "For two. Short rib braised then finished over coals, 800g.",
        price: "£5.90 / 100g",
        diet: ["gf", "df"],
      },
    ],
  },
  {
    id: "sides",
    title: "Alongside",
    note: "Built to share, priced to add two",
    items: [
      {
        name: "Papas Fritas",
        description: "Triple-cooked, rosemary salt, aioli.",
        price: "7",
        diet: ["v"],
      },
      {
        name: "Chimichurri",
        description: "Parsley, oregano, garlic, red wine vinegar.",
        price: "4",
        diet: ["gf", "df", "v"],
      },
      {
        name: "Grilled Hispi",
        description: "Ember-charred, bone marrow crumb.",
        price: "9",
        diet: ["n"],
      },
      {
        name: "Mashed Potato",
        description: "Butter, cream, black pepper. Absurdly rich.",
        price: "8",
        diet: ["gf", "v"],
      },
      {
        name: "House Salad",
        description: "Little gem, radish, herbs, sherry dressing.",
        price: "7",
        diet: ["gf", "df", "v"],
      },
    ],
  },
  {
    id: "sweet",
    title: "To Finish",
    note: "One last reason to stay",
    items: [
      {
        name: "Dulce de Leche Waffles",
        description: "Warm waffle, salted caramel, crème fraîche ice cream.",
        price: "9",
        diet: ["v"],
      },
      {
        name: "Dark Chocolate Fondant",
        description: "Molten centre, olive oil, sea salt.",
        price: "10",
        diet: ["v"],
      },
      {
        name: "Raspberry Panna Cotta",
        description: "Set cream, raspberry coulis, shortbread.",
        price: "8",
        diet: ["gf"],
      },
      {
        name: "Cheese & Quince",
        description: "Three British cheeses, membrillo, oat crackers.",
        price: "12",
        diet: ["v"],
      },
    ],
  },
  {
    id: "cellar",
    title: "The Cellar",
    note: "Malbec-led, with a few Burgundies for the brave",
    items: [
      {
        name: "El Vaquero Malbec",
        description: "Mendoza, Argentina. Blueberry, pepper, a long finish.",
        price: "34",
        diet: ["gf", "df", "v"],
      },
      {
        name: "Punto Final Cabernet",
        description: "Uco Valley. Dark fruit, six months in French oak.",
        price: "39",
        diet: ["gf", "df", "v"],
      },
      {
        name: "RePasso Malbec",
        description: "Partially dried grapes. Plum, violet, velvet.",
        price: "52",
        diet: ["gf", "df", "v"],
      },
      {
        name: "House Vermouth",
        description: "Served over one cube, orange peel.",
        price: "9",
        diet: ["gf", "df", "v"],
      },
      {
        name: "Smoked Old Fashioned",
        description: "Bourbon, bitters, oak smoke.",
        price: "13",
        diet: ["gf", "df", "v"],
      },
    ],
  },
];

export const totalDishes = menu.reduce((sum, s) => sum + s.items.length, 0);
