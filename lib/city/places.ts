export type Place = {
  slug: string;
  name: string;
  /** Short label for the control at the bottom of the city. */
  place: string;
  line: string;
  about: string;
  built: string[];
  url?: string;
};

/** From the bottom up, in the order the camera visits them. `stops.ts` has one view per entry. */
export const places: Place[] = [
  {
    slug: "roof",
    name: "Warshe on the roof",
    place: "The roof",
    line: "It starts with one water tank. A sensor reads the level and warns you before it runs dry.",
    about: "In Lebanon, water arrives when it arrives and sits in a tank on the roof. Most people learn it is empty when the shower stops.",
    built: [
      "Tank sensors that report the water level live, set up by scanning a QR code",
      "The message broker and device registry behind them, with a separate login for each device",
      "An Arabic and English app that shows the level and orders the refill",
    ],
    url: "https://warshe.online",
  },
  {
    slug: "street",
    name: "Warshe on the street",
    place: "The street",
    line: "When something breaks, the platform finds a trusted provider nearby. The stores on the street run on it too.",
    about: "A sensor that only raises an alarm is half a product. The street is where the problem gets fixed: detect it, match a provider, repair it, confirm it is done.",
    built: [
      "Job requests and bids for plumbers and other trades, with a PIN to confirm the work is done",
      "A marketplace where local stores and distributors sell",
      "Point of sale, stock and accounting for the stores themselves",
    ],
    url: "https://warshe.online",
  },
  {
    slug: "road",
    name: "Water delivery",
    place: "The road",
    line: "Customers order, the office plans, and the driver follows one route, even with no signal.",
    about: "Water delivery runs on phone calls and paper. Orders get lost between the customer, the office and the truck. I built this system for a client.",
    built: [
      "A customer app to order water, manage addresses and follow the wallet",
      "An office console for accounts, vehicles, regions, products and dispatch",
      "A driver app that goes stop by stop with photo proof, and syncs when the signal returns",
    ],
  },
  {
    slug: "restaurant",
    name: "Za Menu",
    place: "The restaurant",
    line: "Guests scan the table, order from their phone and watch the plate get closer.",
    about: "A busy restaurant loses orders between the table and the kitchen, and never learns who its regulars are.",
    built: [
      "A QR code for each table that opens the right menu",
      "Ordering from the table, with live status from placed to served",
      "A dashboard for the menu, tables, live orders and customers",
    ],
    url: "https://za-menu.vercel.app",
  },
  {
    slug: "coast",
    name: "The Club",
    place: "The coast",
    line: "Where to fish, hike and camp in Lebanon, ranked each day from live sea and weather data.",
    about: "A good fishing day depends on wind, waves, rain, pressure and the moon. Checking all of them for every spot takes longer than the drive.",
    built: [
      "Fishing spots on the Lebanese coast, scored daily from live forecasts",
      "The best hours to go, for the area you choose",
      "Trails, places to visit and campsites on the same map",
    ],
    url: "https://club.warshe.app",
  },
];
