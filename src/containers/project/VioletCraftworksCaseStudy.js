import React from "react";
import DuoScene from "../../components/duoScene/DuoScene";
import CaseStudy, { Shot, Features, Stack, tool, cdn } from "./CaseStudy";

const img = (name) => process.env.PUBLIC_URL + "/VioletCraftworks/" + name;

const PHONE_SLIDES = [img("phone-slide-1.webp"), img("phone-slide-2.webp"), img("phone-slide-3.webp")];

const FEATURES = [
  ["Stitching filters", "Difficulty, project type, size, theme"],
  ["Pattern specs", "Stitch count, fabric size, colors, supplies on every product"],
  ["Learn hub", "Beginner guides, linked from product pages"],
  ["Two checkouts", "Stripe direct or Etsy, buyer's choice"],
  ["Instant delivery", "Pattern PDF emailed right after payment"],
  ["Search-ready", "Product, Article and FAQ structured data"],
];

const STACK = [
  ["Design & Research", [["Figma", tool("figma.svg")], ["Claude", tool("claude.svg")], ["PostHog", cdn("posthog")]]],
  ["Front-End", [["Next.js", tool("nextjs.svg")], ["React", tool("react.svg")], ["TypeScript", tool("typescript.svg")]]],
  ["Payments & Data", [["Stripe", cdn("stripe")], ["Cloudflare D1", tool("cloudflare.svg")], ["Cloudflare R2", tool("cloudflare.svg")]]],
  ["Production", [["Cloudflare Workers", tool("cloudflare.svg")], ["Resend", cdn("resend")]]],
];

const SWATCHES = [
  ["Violet", "#8D68B8"],
  ["Cream", "#F8F2E8"],
  ["Blush", "#FBF3F8"],
  ["Butter", "#FFF1BF"],
  ["Plum", "#4E3B63"],
];

const SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        VioletCraftworks sells digital PDF cross-stitch patterns: ducks, seals, plague doctors, Halloween sets.
        Small projects you can finish in a weekend. Etsy brought buyers in, but the shop had no home of its own. I
        did the whole thing solo, from reading old customer messages to writing product copy to shipping the
        Next.js build on Cloudflare.
      </p>
    ),
  },
  {
    id: "problem",
    title: "The problem",
    body: (
      <>
        <p>
          Etsy shrank the shop down to a search result. Buyers picked patterns from thumbnails without knowing the
          difficulty, the stitch count, or how big the finished piece would be. Beginners had no idea where to
          start.
        </p>
        <p>
          I went back through about 30 Etsy conversations with customers going back to October 2024. The same
          questions came up again and again: <i>How hard is it? What do I need? How big will it be?</i> Etsy's
          listing layout had no good place to answer them before someone bought.
        </p>
        <Shot
          src={img("violetcraftworks-etsy-view.png")}
          alt="The VioletCraftworks Etsy storefront"
          caption="The Etsy storefront. Good at bringing in traffic, but every pattern reads the same from the grid."
        />
      </>
    ),
  },
  {
    id: "solution",
    title: "Solution",
    body: (
      <>
        <p>
          I organized the site around two kinds of visitors. People who already know what they want go to{" "}
          <b>Shop</b>, the catalog and its filters. People who need help choosing go to <b>Learn</b>, a beginner hub
          with guides and beginner-friendly patterns. Product pages link the two together.
        </p>
        <p>
          The split came from PostHog session recordings after launch: some visitors went straight to the catalog,
          others read guides first. It's a small sample, so I treat it as a direction rather than a finding.
        </p>
        <Shot
          src={img("low-fidelity-prototype.png")}
          alt="Low-fidelity wireframe of the VioletCraftworks homepage"
          caption="Homepage wireframe, before any visual design."
        />
        <p>
          <b>Difficulty first.</b> Most shops filter by price or newest. Stitchers choose by difficulty, so the
          filters are difficulty, project type, size and theme, with difficulty on top. I originally put the filters
          below the product grid. Recordings showed people reaching for difficulty before they'd scrolled past the
          first row, so I moved them up.
        </p>
        <p>
          <b>Answer the questions before the buy button.</b> Every product page shows stitch count, fabric size,
          number of colors, difficulty and the supply list above the fold.
        </p>
        <p>
          <b>Keep Etsy, add Stripe.</b> Nine customers have bought on Etsy more than once, and I didn't want to make
          them change habits. Direct checkout gives the shop income that doesn't depend on a marketplace.
        </p>
        <Shot
          crop
          src={img("violetcraftworks-shop-image.png")}
          alt="The live VioletCraftworks shop page with filters"
          caption="The live shop page. Filters on the left, difficulty at the top. Click to see the full page."
        />
        <p>
          The colors come from the shop's existing brand rather than a template: a stitched violet on warm cream,
          with plum for text.
        </p>
        <ul className="cs-swatches">
          {SWATCHES.map(([name, hex]) => (
            <li key={hex}>
              <span style={{ background: hex }} />
              {name} <code>{hex}</code>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  { id: "features", title: "Key features", body: <Features items={FEATURES} /> },
  {
    id: "impact",
    title: "Impact",
    body: (
      <>
        <p>The site went live July 1, 2026. Traffic is still early, so this is what I can measure honestly so far.</p>
        <ul className="cs-list">
          <li>22 patterns live, sold through both Stripe and Etsy from one content source.</li>
          <li>First organic Stripe purchase completed end to end: checkout, order record, PDF delivery.</li>
          <li>All product and blog pages indexed by Google in July 2026. Structured data validates with no errors.</li>
          <li>Keyboard navigation works through the filters, product cards and checkout. Contrast meets WCAG AA.</li>
          <li>Hosting costs nothing on Cloudflare's free tier.</li>
        </ul>
        <p>
          The site can't show meaningful conversion numbers until more people find it, and that's the biggest open
          risk. Next I'm running five moderated sessions with beginner and returning stitchers, each picking a first
          project while thinking out loud. I want to know whether the Learn path builds enough confidence, or whether
          product pages should carry more of that guidance themselves.
        </p>
      </>
    ),
  },
  { id: "stack", title: "Tech stack", body: <Stack groups={STACK} /> },
];

export default function VioletCraftworksCaseStudy({ project, prev, next }) {
  const liveUrl = project.links?.live;
  const meta = [
    ["Year", project.year],
    ["Role", project.role],
    ["Timeline", "Mar – Jul 2026"],
  ];
  if (liveUrl) {
    meta.push([
      "Website",
      <a href={liveUrl} target="_blank" rel="noreferrer">
        violetcraftworks.com ↗
      </a>,
    ]);
  }

  return (
    <CaseStudy
      colors={{ "--cs-tint": "#f3eefc", "--cs-accent": "#6b44aa", "--cs-mark": "#a98bd6" }}
      title={project.name}
      intro="I designed and built a standalone storefront for my cross-stitch pattern shop, which until then lived entirely on Etsy. It launched July 1, 2026 with 22 patterns, filters built around how stitchers choose a project, a beginner learning hub, and direct Stripe checkout next to Etsy."
      visualClass="cs-devices"
      visual={
        <DuoScene
          autoplay
          laptopModelSrc={process.env.PUBLIC_URL + "/models/laptop.glb"}
          laptopScreenSrc={img("laptop-screen.webp")}
          phoneModelSrc={process.env.PUBLIC_URL + "/models/phone.glb"}
          phoneSlides={PHONE_SLIDES}
          fallbackImageSrc={img("violetcraftworks-laptop-mvp.png")}
        />
      }
      divider={
        <div className="cs-stitches" aria-hidden="true">
          {Array.from({ length: 32 }, (_, i) => (
            <span key={i} style={{ "--i": i }} />
          ))}
        </div>
      }
      meta={meta}
      sections={SECTIONS}
      prev={prev}
      next={next}
    />
  );
}
