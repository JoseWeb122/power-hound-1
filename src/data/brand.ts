// Brand copy sourced from the Powder Hound Apparel store welcome message and the
// reference storefront. Nothing here is invented: taglines, story copy, contact
// details and fulfilment notes all come from the live store.

export const brand = {
  name: "Powder Hound Apparel",
  short: "Powder Hound",
  tagline: "Ski Hard. Laugh Often. Chase Powder.",
  motto: "Life is Better on the Mountain!",
  intro: "For those who live for fresh powder, first tracks & good times.",
  story: [
    "At Powder Hound Apparel, skiing isn’t just a sport — it’s a lifestyle. We’re all about fresh powder, first chair, deep turns, great friends, cold beers, and the stories that come after an epic day on the mountain.",
    "Our collection of ski-inspired apparel is designed for those who spend their winters chasing snow and their summers dreaming about the next powder day.",
    "Whether you’re carving turns out West, hitting the slopes back East, or relaxing at après-ski, we’ve got something for every Powder Hound.",
  ],
  organization: "Brown Dog Marketing",
  contact: {
    email: "browndogmarketing@gmail.com",
    phone: "908-507-1678",
    phoneHref: "tel:+19085071678",
    person: "Jim",
  },
  storeUrl: "https://powderhound.checkoutstores.com/campaigns/powderhound",
  fulfilment: {
    madeToOrder: "All items are made to order.",
    shipWindow: "Allow 7 to 10 days for your items to ship.",
    shipping: "Standard shipping: 1–5 business days after production.",
    returns: "Because every item is made to order, there are no returns.",
  },
};

export type NavLink = { label: string; href: string; section: string; category?: "tees" | "long-sleeve" | "hoodies" | null };

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home", section: "home" },
  { label: "Shop All", href: "#shop", section: "shop", category: null },
  { label: "T-Shirts", href: "#shop", section: "shop", category: "tees" },
  { label: "Long-Sleeve", href: "#shop", section: "shop", category: "long-sleeve" },
  { label: "Hoodies", href: "#shop", section: "shop", category: "hoodies" },
  { label: "About", href: "#about", section: "about" },
];

// Lifestyle photography (Pexels), as used by the reference storefront.
const pexels = (id: number, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const photos = {
  freeride: { src: pexels(33413116, 1600, 1000), alt: "A freeride skier cutting through fresh powder in the Alps" },
  chairlift: { src: pexels(28239466, 1200, 1500), alt: "Two skiers riding a chairlift over snowy mountain peaks" },
  dog: { src: pexels(28593697, 1200, 1500), alt: "A dog springing through fresh snow on an alpine ridge" },
  matterhorn: { src: pexels(11249007, 1800, 1000), alt: "Sunset over the snow-covered Matterhorn" },
  hike: { src: pexels(8682039, 1200, 1500), alt: "A skier carrying skis uphill through a snow-covered landscape" },
};
