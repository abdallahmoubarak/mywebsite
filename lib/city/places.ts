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
    name: "Water Monster",
    place: "The roof",
    line: "The sensor. It sits on the water tank, reads the level live and sends it to Warshe.",
    about: "In Lebanon, water arrives when it arrives and sits in a tank on the roof. Most people learn it is empty when the shower stops. Water Monster is the hardware that sees it coming.",
    built: [
      "A wireless sensor that mounts on the tank and reports the water level in real time",
      "Setup by scanning a QR code",
      "A separate secure login for each device",
    ],
    url: "https://watermonster.io",
  },
  {
    slug: "street",
    name: "Warshe",
    place: "The street",
    line: "The platform. It turns the reading into action: an alert, a refill, or a trusted provider at the door.",
    about: "Warshe is the smart city platform, starting with water. It connects homes, trades and stores in one loop: detect the problem, tell the owner, match a provider, fix it, and confirm it is done.",
    built: [
      "An Arabic and English app that shows the tank level, sends alerts and orders the refill",
      "Job requests and bids for plumbers and other trades, with a PIN to confirm the work is done",
      "A marketplace for local stores and distributors, with point of sale, stock and accounting behind it",
      "The message broker and device registry that connect the sensors",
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
