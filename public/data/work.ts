export type Work = {
  title: string;
  img: string;
  date?: string;
  body?: string;
  list?: string[];
  /** Larger image, shown when the card is opened. */
  dImg?: string;
  link?: string;
};

export const workList: Work[] = [
  {
    title: "Instructor",
    img: "process",
    body: "I taught physics, math, Arabic, programming and English at every school level, always looking for more effective ways to teach.",
    list: [
      "Interest and explanation",
      "Concern and respect for students and student learning",
      "Appropriate assessment and feedback",
      "Clear goals and intellectual challenge",
      "Independence, control and active engagement",
      "Learning from students",
    ],
  },
  {
    title: "Advertisement Supervisor",
    img: "Mobily",
    body: "I managed the advertising room for Mobily SIM cards at Tehran airport during the month before Hajj.",
  },
  {
    title: "Nuclear Imaging Technician",
    img: "NuclearM",
    body: "I worked at the NOOR Nuclear Medical Institute in Qom, Iran. My university project came out of this work, Dr. Olamaei certified it, and I introduced new ways to run parts of the center.",
    dImg: "Scan10001",
  },
  {
    title: "Business Developer",
    img: "Bman",
    body: "Passion and perseverance took me through many fields. Business challenges are the ones I enjoy most.",
  },
  {
    title: "Network Scientist",
    img: "Topological",
  },
  {
    title: "Project Manager",
    img: "process",
  },
];

export const websites: Work[] = [
  {
    title: "Mobarak perfumes",
    date: "2010 - 2015",
    img: "Mobarak",
    body: "A perfume company built around testing at home. Contact us and the tester stand comes to you, so you choose the right perfume with confidence.",
  },
  {
    title: "Baqyatollah Medical Center",
    date: "2016",
    img: "Baqyatollah",
    body: "A website for a medical center in Qom, Iran.",
  },
  {
    title: "Emam Hadi (as) Institute",
    date: "2017",
    img: "Emam",
    body: "An educational institute in Tehran, Iran. I worked on integrating its educational system and its management processes.",
  },
  {
    title: "A+ Tutoring",
    date: "2017",
    img: "APlusTutor",
    body: "A page that promoted my tutoring and helped students reach me online.",
  },

  {
    title: "Empower Academy",
    date: "2017",
    img: "Empower",
    body: "The admission page that launched Empower Academy, my project for teaching front-end basics.",
  },
  {
    title: "Beirut Restaurant",
    date: "2018",
    img: "Beirut",
    body: "React, Sass, Express and Node.js. My big start with this stack.",
  },
  {
    title: "Za-apps",
    date: "2018 - 2020",
    img: "Za-apps",
    body: "The home of my Za products.",
    link: "https://za-apps.vercel.app",
  },
  {
    title: "Za-Market",
    date: "2020 - 2022",
    img: "Za-Market",
    body: "An online market built with Next.js.",
    link: "https://za-market.vercel.app",
  },
  {
    title: "Drop Cafe",
    date: "2019",
    img: "Drop-Cafe",
    body: "A digital menu for a cafe.",
    link: "https://drop-cafe.vercel.app",
  },
  {
    title: "Za Menu",
    date: "2020 - 2022",
    img: "Za-Menu",
    link: "https://za-menu.vercel.app",
  },
  {
    title: "Moge Tee",
    date: "2020",
    img: "MogeTee",
    body: "A digital menu for a tea shop.",
    link: "https://mogetee.vercel.app",
  },
  {
    title: "EMR",
    date: "2021",
    img: "EMR",
    link: "https://emr.vercel.app",
  },
  {
    title: "Al Tanoor",
    date: "2021",
    img: "Altanoor",
    link: "https://altanoor.vercel.app",
  },
  {
    title: "Smart Crystal",
    date: "2019 - 2022",
    img: "sc",
    link: "https://smart-crystal.vercel.app",
  },
  {
    title: "HAQQ",
    date: "2023 - 2024",
    img: "Haqq",
    link: "https://haqq.me",
  },
  {
    title: "Epoxy Resin Center",
    date: "2023",
    img: "Epoxy",
    body: "A mobile app, published on the App Store and Google Play.",
    link: "https://epoxyresincenter.com",
  },
  {
    title: "Water Monster",
    img: "watermonster",
    body: "The sensor. It mounts on the water tank and reports the level in real time.",
    link: "https://watermonster.io",
  },
  {
    title: "Warshe",
    img: "warshe",
    body: "The smart city platform. It takes the sensor's reading, alerts the owner, finds a trusted provider and runs the local stores.",
    link: "https://warshe.online",
  },
];

export const publications: Work[] = [
  {
    title: "Improving the Robustness of Multiplex Network",
    img: "Network",
    body: "My master's project.",
  },

  {
    title: "Image Processing in Nuclear Medicine DTPA Renal-scan",
    img: "Kidney",
    body: "Image processing for renal scans, to help doctors diagnose. It also opens this kind of work, usually kept inside large companies, to engineers who want to build similar projects.",
    link: "https://drive.google.com/file/d/1id9QMBTolRWRx6H-07mdnCFBDaLGrNLQ/view?usp=drivesdk",
  },
  {
    title: "The Complete English Grammar book",
    img: "Eng",
    body: "You cannot learn a language without its grammar, so I wrote this book to make English easy for beginners.",
    link: "https://drive.google.com/file/d/1iiA71ySO3gwQ6l_nP6_xDBJlU4p-tPSI/view?usp=drivesdk",
  },
  {
    title: "Network data transfer between doctor and patient",
    img: "C",
    body: "A computer networks course project that sends serial data, such as vital signs, from the patient to the doctor.",
  },
  {
    title: "Electrical wheelchair project",
    img: "ele",
  },
];
