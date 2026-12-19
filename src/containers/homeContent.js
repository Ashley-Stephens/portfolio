// All the words and lists on the homepage. Edit here, not in Main.js.

export const typedTitles = ["UX / UI Designer", "Front-End Developer", "Cross-Stitch Pattern Maker"];

export const about = {
  heading: "I figure out why things frustrate people, then fix them.",
  paragraphs: [
    "I'm a CS student at Santa Clara University with a focus in UX/UI design. I kept caring more about how something felt to use than how it was built under the hood, and that curiosity led me to research, prototyping, and shipping real interfaces.",
    "Outside of design work, I run my own shop selling original cross-stitch patterns, which has taught me more about iterating on a product than any class has.",
  ],
  stats: [
    { value: 400, suffix: "+", label: "Pattern sales in my own shop" },
    { value: 75, suffix: "%", label: "Of my UI fixes adopted at Mocaa" },
  ],
};

export const tools = [
  "Figma", "Adobe Illustrator", "Canva", "HTML", "CSS", "JavaScript", "TypeScript",
  "React", "Next.js", "Cloudflare", "Git", "Claude Code",
];

export const design = [
  { icon: "search", title: "User research" },
  { icon: "layout", title: "Wireframing" },
  { icon: "pointer", title: "Prototyping" },
  { icon: "check", title: "Usability testing" },
];

// `logo` is an image in /public. Without one, the card shows the `initials`.
export const experience = [
  {
    title: "Founder & Independent Designer",
    org: "VioletCraftworks",
    type: "Self-employed",
    dates: "2025 - Now",
    logo: "/home/icon-vc.webp",
    points: [
      "Grew an independent digital design brand to 400+ sales.",
      "Designed and built a custom Next.js storefront with Stripe checkout and automated PDF delivery.",
      "Created the full brand: color, type, logo, product photography, and pattern layouts.",
    ],
  },
  {
    title: "Software Intern",
    org: "Data Physics Corporation",
    type: "Internship",
    dates: "Summer 2024",
    initials: "DP",
    points: [
      "Sole designer and developer of a Flutter mobile app, from Figma mockups to data pipeline.",
      "Shipped a real-time signal visualization tool used by on-site engineers.",
      "Ran 8+ design iterations with engineering and product stakeholders.",
    ],
  },
  {
    title: "UX & Marketing Intern",
    org: "Mocaa",
    type: "Internship",
    dates: "Summer 2023",
    initials: "M",
    points: [
      "Ran undercover customer interviews to audit the homepage and booking flow.",
      "Identified 8 friction points; 75% of proposed UI fixes went into production.",
      "Made social content, blog posts, and campaign assets.",
    ],
  },
  {
    title: "B.S. Computer Science",
    org: "Santa Clara University",
    type: "Education",
    dates: "Dec 2026",
    initials: "SCU",
    icon: "school",
    points: [
      "Coursework in Web Usability, Computer Graphics, and the Design and Management of Software.",
      "Google UX Design Professional Certificate, August 2025.",
    ],
  },
];

export const projects = [
  {
    slug: "violetcraftworks",
    name: "VioletCraftworks",
    icon: "/home/icon-vc.webp",
    text: "Solo-built storefront for a real PDF-pattern shop, designed and coded in Next.js from product strategy to the deployed site.",
  },
  {
    slug: "mixflow",
    name: "Mixflow",
    icon: "/home/icon-mf.webp",
    text: "Redesigned shuffle so the whole library gets heard, not just the same ten songs. Prototyped in Figma, tested with real users.",
  },
  {
    slug: "shelfsaver",
    name: "LeftoverChef",
    icon: "/home/icon-lc.webp",
    text: "An AI meal planner that turns a half-empty fridge into dinner, without the guilt trip.",
  },
];

export const gallery = [
  { img: "vc-store", title: "Storefront", project: "VioletCraftworks", slug: "violetcraftworks" },
  { img: "mf-dash", title: "Listening dashboard", project: "Mixflow", slug: "mixflow" },
  { img: "lc-recipes", title: "Recipe finder", project: "LeftoverChef", slug: "shelfsaver" },
  { img: "vc-mobile", title: "Mobile storefront", project: "VioletCraftworks", slug: "violetcraftworks" },
  { img: "mf-modes", title: "Shuffle modes", project: "Mixflow", slug: "mixflow" },
  { img: "lc-impact", title: "Impact score", project: "LeftoverChef", slug: "shelfsaver" },
  { img: "vc-wire", title: "Homepage wireframe", project: "VioletCraftworks", slug: "violetcraftworks" },
  { img: "mf-wire", title: "Dashboard wireframe", project: "Mixflow", slug: "mixflow" },
  { img: "lc-wire", title: "Recipe wireframe", project: "LeftoverChef", slug: "shelfsaver" },
  { img: "vc-shop", title: "Shop and filters", project: "VioletCraftworks", slug: "violetcraftworks" },
  { img: "mf-player", title: "Playlist player", project: "Mixflow", slug: "mixflow" },
  { img: "lc-mobile", title: "Mobile concept", project: "LeftoverChef", slug: "shelfsaver" },
];

export const location = "San Jose, California";
export const shopUrl = "https://violetcraftworks.com";
