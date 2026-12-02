export const BAKERY_INFO = {
  name: "Burney’s Sweets & More",
  locationTag: "Clayton, NC",
  fullName: "Burney’s Sweets & More of Clayton",
  address: "312 E Main St, Clayton, NC 27520",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=312+E+Main+St,+Clayton,+NC+27520",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=312%20E%20Main%20St,%20Clayton,%20NC%2027520&t=&z=16&ie=UTF8&iwloc=&output=embed",
  phoneDisplay: "(919) 243-2546",
  phoneHref: "tel:+19192432546",
  hours: [
    { days: "Tuesday – Friday", time: "7:00 AM – 5:00 PM" },
    { days: "Saturday", time: "7:00 AM – 4:00 PM" },
    { days: "Sunday – Monday", time: "Closed" },
  ],
  hoursSummary:
    "Tuesday – Friday: 7:00 AM – 5:00 PM | Saturday: 7:00 AM – 4:00 PM | Sunday – Monday: Closed",
};

export const HERO_CONTENT = {
  eyebrow: "Handcrafted Daily in Downtown Clayton, NC",
  headline: "Clayton’s Famous Stuffed Croissants – Fresh Daily.",
  subheadline:
    "Skip the scroll. Welcome to the official digital storefront of Burney’s Sweets & More of Clayton. We bake handcrafted custom pastries, legendary stuffed croissants, and sweet treats right here in the heart of Clayton, NC.",
  primaryCta: "View Today's Flavors",
  secondaryCta: "Pre-Order Catering Boxes",
};

export const COUNTDOWN_CONTENT = {
  badge: "Seasonal Reservation Window",
  copy: "The Holiday Baking Rush is On! Our festive pastry reservation schedule closes soon. Secure your platters before slots vanish.",
  cta: "Secure Your Holiday Platter Now",
};

export const FLAVORS_INTRO = {
  eyebrow: "Digital Daily Showcase",
  title: "Signature Stuffed Croissant Flavors",
  description:
    "Handcrafted, perfectly flaky, and packed with premium fillings. Stop by our case or call ahead to claim yours before they sell out!",
};

export const CROISSANT_FLAVORS = [
  {
    id: "chocolate",
    name: "Chocolate Stuffed Croissant",
    badge: "House Favorite",
    accent: "#5C3322",
    image: "/images/croissant-chocolate.jpg",
    imageAlt:
      "Golden flaky Chocolate Stuffed Croissant broken open showing melted milk chocolate filling",
    description:
      "Rich, silky premium milk chocolate core wrapped in golden-baked buttery layers.",
    notes: ["Velvety Milk Chocolate Core", "27-Layer Buttery Pastry", "Best Paired with Espresso"],
  },
  {
    id: "strawberry-cream-cheese",
    name: "Strawberry Cream Cheese Stuffed Croissant",
    badge: "Fan Favorite",
    accent: "#A23845",
    image: "/images/croissant-strawberry.jpg",
    imageAlt:
      "Strawberry Cream Cheese Stuffed Croissant with vibrant fruit glaze and powdered sugar",
    description:
      "The perfect balance of sweet, ripe fruit glaze paired with a tangy, velvety cream cheese center.",
    notes: ["Ripe Strawberry Glaze", "Whipped Tangy Cream Cheese", "Light Sugar Dusting"],
  },
  {
    id: "bavarian-cream",
    name: "Bavarian Cream Stuffed Croissant",
    badge: "Classic Choice",
    accent: "#B87A2B",
    image: "/images/croissant-bavarian.jpg",
    imageAlt:
      "Bavarian Cream Stuffed Croissant filled with smooth vanilla bean custard",
    description:
      "Classic, smooth, old-world vanilla bean custard dusting with an elegant powdered finish.",
    notes: ["Madagascar Vanilla Bean", "Silky Pastry Custard", "Powdered Sugar Finish"],
  },
  {
    id: "apple",
    name: "Apple Stuffed Croissant",
    badge: "Warm Spiced",
    accent: "#9C5525",
    image: "/images/croissant-apple.jpg",
    imageAlt:
      "Apple Stuffed Croissant glazed golden brown with crisp crumble topping",
    description:
      "Warm orchard spiced apples simmered to sweet perfection inside a crisp shell.",
    notes: ["Cinnamon Orchard Apples", "Golden Crisp Shell", "Warm Spiced Streusel"],
  },
];

export const CATERING_CONTENT = {
  eyebrow: "Catering Boxes & Custom Pre-Orders",
  title: "Effortless Large-Format Pastries for Every Occasion",
  intro:
    "Feed the entire crew effortlessly. Whether you're upgrading an early morning corporate boardroom meeting or setting up a stunning dessert display for a wedding party, we automate your large-format breakfast and event ordering.",
  formSubheading:
    "Tell us about your upcoming event, and our bakery staff will reach out to finalize packaging details and deposit invoicing.",
};

export const CATERING_PACKAGES = [
  {
    id: "office-dozen",
    optionValue: "Office Dozen",
    tag: "Corporate & Team Mornings",
    name: "The Morning Routine Office Dozen",
    serves: "Serves 12 guests",
    leadTime: "24-hour advance notice recommended",
    description:
      "A curated mix of 12 signature daily stuffed croissants. Built to spark energy across any corporate workspace.",
    highlights: [
      "12 full-size stuffed croissants (custom or baker's choice mix)",
      "Includes Chocolate, Strawberry Cream Cheese, Bavarian Cream & Apple",
      "Individually sleeved & boxed for effortless boardroom serving",
      "Napkins and serving tongs included on request",
    ],
  },
  {
    id: "elite-platter",
    optionValue: "Elite Pastry Platter",
    tag: "Weddings, Showers & Celebrations",
    name: "The Elite Celebration Pastry Platter",
    serves: "Serves 20–30 guests",
    leadTime: "48–72 hours advance notice recommended",
    description:
      "An elegant, multi-tier assortment of bite-sized sweet pastries, custom turn-overs, and custom glaze selections designed for wedding showers and family gatherings.",
    highlights: [
      "Curated multi-tier display of mini stuffed croissants & custom turnovers",
      "Bespoke glaze & color accents matched to your celebration theme",
      "Ready-to-display presentation trays for dessert tables",
      "Dedicated staff coordination for custom flavor ratios & allergens",
    ],
  },
];

export const EVENT_FORMAT_OPTIONS = [
  "Office Dozen",
  "Elite Pastry Platter",
  "Custom Pastry Order",
];
