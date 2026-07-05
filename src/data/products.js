import catHampers from "../assets/cat-hampers-BRfWt3jW.jpg";
import catChocolateBouquet from "../assets/cat-chocolate-bouquet-CCizlIjO.jpg";
import catFlowers from "../assets/cat-flowers-Bghpt7Bg.jpg";
import catLed from "../assets/cat-led-ChwmCWjo.jpg";
import catBaby from "../assets/cat-baby-BfKFNXCv.jpg";
import catCorporate from "../assets/cat-corporate-2r_ZFWZr.jpg";
import catWedding from "../assets/cat-wedding-D10D4Uv4.jpg";
import catMoney from "../assets/cat-money-Bc68KfdB.jpg";
import catPersonalized from "../assets/cat-personalized-6Jm9GyvL.jpg";

// The full product catalog shown on the Shop page (and reused for
// bestsellers / occasion / personalized picks on other pages).
export const products = [
  {
    id: "emerald-signature-hamper",
    title: "The Emerald Signature Hamper",
    image: catHampers,
    badge: "Best Seller",
    description:
      "Artisan chocolates, dried florals and a hand-written note in our signature emerald box.",
    price: "2,499",
    category: "Gift Hampers",
    occasions: ["Birthday", "Corporate"],
  },
  {
    id: "cocoa-bloom-bouquet",
    title: "Cocoa Bloom Bouquet",
    image: catChocolateBouquet,
    badge: "Best Seller",
    description:
      "Twenty premium Belgian chocolates arranged as a bouquet, wrapped in cream and gold.",
    price: "1,799",
    category: "Chocolate Bouquets",
    occasions: ["Birthday", "Anniversary"],
  },
  {
    id: "ivory-rose-bouquet",
    title: "Ivory Rose Bouquet",
    image: catFlowers,
    badge: null,
    description:
      "Twelve fresh white roses with eucalyptus, wrapped in kraft cream paper.",
    price: "1,299",
    category: "Fresh Flowers",
    occasions: ["Anniversary", "Flowers"],
  },
  {
    id: "warm-glow-name-lamp",
    title: "Warm Glow Name Lamp",
    image: catLed,
    badge: "New Arrival",
    description:
      "Hand-carved wooden name lamp with soft LED lighting. Personalized in any name.",
    price: "999",
    category: "LED Name Lamps",
    occasions: ["Personalized"],
  },
  {
    id: "little-one-welcome-crate",
    title: "Little One Welcome Crate",
    image: catBaby,
    badge: "Premium",
    description:
      "Plush teddies, cotton booties and a soft knit blanket in a wooden crate.",
    price: "2,299",
    category: "Baby Hampers",
    occasions: ["Baby"],
  },
  {
    id: "corporate-noir-set",
    title: "Corporate Noir Set",
    image: catCorporate,
    badge: "Premium",
    description:
      "Elegant emerald boxes with gourmet treats and branded foil, curated for gifting at scale.",
    price: "1,499",
    category: "Corporate Hampers",
    occasions: ["Corporate"],
  },
  {
    id: "gilded-vows-wedding-box",
    title: "Gilded Vows Wedding Box",
    image: catWedding,
    badge: "Premium",
    description:
      "Silk-lined box with fragrance, dried roses, and a personalized couple keepsake.",
    price: "3,499",
    category: "Wedding Hampers",
    occasions: ["Wedding"],
  },
  {
    id: "rose-currency-bouquet",
    title: "Rose Currency Bouquet",
    image: catMoney,
    badge: null,
    description:
      "A memorable way to gift cash — folded as roses and wrapped in cream paper.",
    price: "899",
    category: "Money Bouquets",
    occasions: ["Festival"],
  },
  {
    id: "memory-photo-frame-set",
    title: "Memory Photo Frame Set",
    image: catPersonalized,
    badge: "Best Seller",
    description:
      "Warm walnut frames and an engraved ceramic mug — printed with your favourite memory.",
    price: "799",
    category: "Personalized Gifts",
    occasions: ["Personalized"],
  },
];

export const shopCategories = [
  "Gift Hampers",
  "Chocolate Bouquets",
  "Fresh Flowers",
  "Personalized Gifts",
  "Corporate Hampers",
  "Baby Hampers",
  "Money Bouquets",
  "LED Name Lamps",
  "Wedding Hampers",
];

export const shopOccasions = [
  "Birthday",
  "Anniversary",
  "Wedding",
  "Baby",
  "Corporate",
  "Festival",
  "Flowers",
  "Personalized",
];
