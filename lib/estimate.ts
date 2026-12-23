export type Tab = "development" | "marketing";

export type Service = {
  id: string;
  title: string;
  unit: string;
  tab: Tab;
  max: number;
  /** Upper quantity of each tier, then the price per unit inside it (USD). */
  tiers: [upTo: number, price: number][];
};

export const services: Service[] = [
  { id: "uiux", title: "Interface design", unit: "screens", tab: "development", max: 50, tiers: [[8, 120], [12, 110], [51, 100]] },
  { id: "app", title: "Application", unit: "screens", tab: "development", max: 50, tiers: [[8, 220], [12, 340], [30, 360], [51, 380]] },
  { id: "system", title: "Sub-systems", unit: "data models", tab: "development", max: 50, tiers: [[8, 320], [12, 440], [20, 460], [51, 480]] },
  { id: "feature", title: "Special features", unit: "features", tab: "development", max: 12, tiers: [[3, 620], [13, 900]] },
  { id: "brand", title: "Branding", unit: "level", tab: "marketing", max: 3, tiers: [[1, 400], [2, 1200], [3, 2600]] },
  { id: "post", title: "Post design", unit: "posts", tab: "marketing", max: 50, tiers: [[8, 30], [12, 28], [51, 26]] },
  { id: "website", title: "Website", unit: "pages", tab: "marketing", max: 30, tiers: [[8, 260], [12, 320], [31, 440]] },
  { id: "landing", title: "Landing page", unit: "page", tab: "marketing", max: 1, tiers: [[1, 1200]] },
];

export const currencies = [
  { code: "USD", rate: 1 },
  { code: "AED", rate: 3.67 },
  // Kept from the old site. The official peg is 0.3845, so OMR quotes come out about 22% low.
  { code: "OMR", rate: 0.3 },
];

export function cost(service: Service, quantity: number) {
  const tier = service.tiers.find(([upTo]) => quantity <= upTo);
  return tier ? tier[1] * quantity : 0;
}

/** The range shown to visitors: ten percent below the list price, up to the list price. */
export function estimate(quantities: Record<string, number>, rate = 1) {
  const high = Math.round(rate * services.reduce((sum, s) => sum + cost(s, quantities[s.id] ?? 0), 0));
  return { low: Math.round(high * 0.9), high };
}
