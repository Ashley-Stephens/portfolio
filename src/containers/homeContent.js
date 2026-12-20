// All the words and lists on the homepage. Edit here, not in Main.js.

export const typedTitles = ["UX / UI Designer", "Front-End Developer"];

export const about = {
  heading: "I figure out why things frustrate people, then fix them.",
  paragraphs: [
    "I'm a UX/UI designer who codes. I studied computer science at Santa Clara University, and I care about how something works under the hood as much as how it feels to use. So I do both: I research and prototype an idea, then build and ship it.",
    "Outside of design work, I run my own shop selling original cross-stitch patterns, which has taught me more about iterating on a product than any class has.",
  ],
  stats: [
    { value: 500, suffix: "+", label: "Patterns sold in my own shop" },
    { value: 75, suffix: "%", label: "Of my UI fixes adopted at Mocaa" },
  ],
};

// How I Work logos. `src` is a file in /public/tools.
export const tools = [
  { name: "Adobe Creative Cloud", src: "adobe.svg", href: "https://www.adobe.com/creativecloud.html" },
  { name: "Canva", src: "canva.svg", href: "https://www.canva.com/" },
  { name: "HTML5", src: "html.svg", href: "https://www.w3.org/TR/2011/WD-html5-20110405/" },
  { name: "CSS3", src: "css.svg", href: "https://www.w3.org/Style/CSS/specs.en.html" },
  { name: "JavaScript", src: "javascript.svg", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "Figma", src: "figma.svg", href: "https://www.figma.com/" },
  { name: "Claude", src: "claude.svg", href: "https://claude.ai/" },
  { name: "TypeScript", src: "typescript.svg", href: "https://www.typescriptlang.org/" },
  { name: "React", src: "react.svg", href: "https://react.dev/" },
  { name: "Next.js", src: "nextjs.svg", href: "https://nextjs.org/" },
  { name: "Cloudflare", src: "cloudflare.svg", href: "https://www.cloudflare.com/" },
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
      "Grew an independent digital design brand to 500+ sales.",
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

// `visual` is the animated piece behind the cover: "hoop" slides in and out, "vinyl" spins, "plate" flips over.
export const projects = [
  {
    slug: "violetcraftworks",
    name: "VioletCraftworks",
    cover: "/home/vc-cover.webp",
    alt: "VioletCraftworks cover: a bunny cross-stitch pattern on a tablet beside the stitched version",
    visual: "hoop",
    text: "Solo-built storefront for a real PDF-pattern shop, designed and coded in Next.js from product strategy to the deployed site.",
  },
  {
    slug: "mixflow",
    name: "Mixflow",
    cover: "/home/mf-cover.webp",
    alt: "Mixflow cover: two music dice next to a playlist player",
    visual: "vinyl",
    text: "Redesigned shuffle so the whole library gets heard, not just the same ten songs. Prototyped in Figma, tested with real users.",
  },
  {
    slug: "shelfsaver",
    name: "LeftoverChef",
    cover: "/home/lc-cover.webp",
    alt: "LeftoverChef cover: rice, egg and onion turned into a veggie fried rice recipe",
    visual: "plate",
    text: "An AI meal planner that turns a half-empty fridge into dinner, without the guilt trip.",
  },
];

export const location = "San Jose, California";
export const shopUrl = "https://violetcraftworks.com";
// Contact form messages go here; Formspree forwards them to your inbox.
export const formUrl = "https://formspree.io/f/mrpkajaa";
