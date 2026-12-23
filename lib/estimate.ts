type Size = { name: string; quantity: number; example: string };

export type Service = {
  id: string;
  title: string;
  text: string;
  hint?: string;
  /** Singular, "s" is added for more than one. */
  unit: string;
  /** Names for services sold by level instead of by quantity. */
  levels?: string[];
  /** Quantity when first chosen. */
  start: number;
  max: number;
  sizes?: Size[];
  /** Upper quantity of each tier, then the price per unit inside it, or of the whole level (USD). */
  tiers: [upTo: number, price: number][];
};

export const groups: { id: string; title: string; services: Service[] }[] = [
  {
    id: "build",
    title: "Build",
    services: [
      {
        id: "app",
        title: "App",
        text: "For phones or the web, built around your idea.",
        unit: "screen",
        start: 8,
        max: 50,
        sizes: [
          { name: "Small", quantity: 8, example: "Booking with a login" },
          { name: "Medium", quantity: 20, example: "A shop with orders and payments" },
          { name: "Large", quantity: 40, example: "A marketplace for buyers and sellers" },
        ],
        tiers: [[8, 220], [12, 340], [30, 360], [51, 380]],
      },
      {
        id: "system",
        title: "Business system",
        text: "Your sales, stock, staff or clients in one place.",
        hint: "A record type is one kind of thing you keep track of, such as customers or invoices.",
        unit: "record type",
        start: 5,
        max: 50,
        sizes: [
          { name: "Small", quantity: 5, example: "Customers, orders and invoices" },
          { name: "Medium", quantity: 12, example: "Sales, stock and staff together" },
          { name: "Large", quantity: 25, example: "Several departments or branches" },
        ],
        tiers: [[8, 320], [12, 440], [20, 460], [51, 480]],
      },
      {
        id: "website",
        title: "Website",
        text: "Show who you are and bring people to you.",
        unit: "page",
        start: 5,
        max: 30,
        sizes: [
          { name: "Small", quantity: 5, example: "Home, about, services and contact" },
          { name: "Medium", quantity: 10, example: "A page for each service" },
          { name: "Large", quantity: 20, example: "Many services, a team and articles" },
        ],
        tiers: [[8, 260], [12, 320], [31, 440]],
      },
      { id: "landing", title: "Landing page", text: "One page that sells one offer.", unit: "page", start: 1, max: 1, tiers: [[1, 1200]] },
      { id: "feature", title: "Special features", text: "Payments, maps, chat and similar.", unit: "feature", start: 1, max: 12, tiers: [[3, 620], [13, 900]] },
    ],
  },
  {
    id: "ai",
    title: "AI",
    services: [
      { id: "assistant", title: "AI chat assistant", text: "Answers your customers on your website or WhatsApp.", unit: "channel", start: 1, max: 5, tiers: [[5, 900]] },
      { id: "automation", title: "AI automation", text: "Takes over a repeated task, such as sorting emails or writing reports.", unit: "task", start: 1, max: 10, tiers: [[10, 620]] },
      { id: "documents", title: "AI document reader", text: "Turns invoices, forms and scans into ready data.", unit: "document type", start: 1, max: 10, tiers: [[10, 620]] },
      { id: "knowledge", title: "AI company search", text: "Your team asks a question and gets the answer from your own files.", unit: "setup", start: 1, max: 1, tiers: [[1, 1200]] },
    ],
  },
  {
    id: "design",
    title: "Design",
    services: [
      { id: "uiux", title: "Interface design", text: "See every screen before it is built.", unit: "screen", start: 8, max: 50, tiers: [[8, 120], [12, 110], [51, 100]] },
      {
        id: "brand",
        title: "Branding",
        text: "A look people recognise everywhere.",
        unit: "level",
        levels: ["Small business", "Medium business", "Pro"],
        start: 1,
        max: 3,
        sizes: [
          { name: "Small business", quantity: 1, example: "Just starting out" },
          { name: "Medium business", quantity: 2, example: "Growing, with a team" },
          { name: "Pro", quantity: 3, example: "Established, with high demands" },
        ],
        tiers: [[1, 400], [2, 1200], [3, 2600]],
      },
      { id: "post", title: "Post design", text: "Ready to publish on social media.", unit: "post", start: 8, max: 50, tiers: [[8, 30], [12, 28], [51, 26]] },
    ],
  },
];

export const services = groups.flatMap((g) => g.services);

export const currencies = [
  { code: "USD", rate: 1 },
  { code: "AED", rate: 3.67 },
  { code: "OMR", rate: 0.3845 },
];

export function describe({ unit, levels }: Service, quantity: number) {
  return levels ? levels[quantity - 1] : `${quantity} ${unit}${quantity === 1 ? "" : "s"}`;
}

export function cost(service: Service, quantity: number) {
  const tier = service.tiers.find(([upTo]) => quantity <= upTo);
  if (!tier || !quantity) return 0;
  return service.levels ? tier[1] : tier[1] * quantity;
}

/** The range shown to visitors: ten percent below the list price, up to the list price. */
export function estimate(quantities: Record<string, number>, rate = 1) {
  const high = Math.round(rate * services.reduce((sum, s) => sum + cost(s, quantities[s.id] ?? 0), 0));
  return { low: Math.round(high * 0.9), high };
}
