import React from "react";
import CaseStudy, { Shot, Features, Stack, tool, cdn, HeroVideo } from "./CaseStudy";

const img = (name) => process.env.PUBLIC_URL + "/" + name;

const FEATURES = [
  ["Ingredient chips", "Type “rice, egg, onion” and each becomes a removable tag"],
  ["Appliance filter", "Six appliance cards, pick every one you have"],
  ["Ranked suggestions", "Sorted by how many of your pantry items each recipe uses"],
  ["“Also need” list", "Shows what's missing before you commit to a recipe"],
  ["Impact Score", "Ingredients, CO₂ and money saved, plus badges"],
  ["Help page", "FAQ and a quick-answer box for common questions"],
];

const STACK = [
  ["Design & Research", [["Figma", tool("figma.svg")]]],
  ["Front-End", [["HTML", tool("html.svg")], ["CSS", tool("css.svg")], ["JavaScript", tool("javascript.svg")]]],
  ["Libraries", [["Swiper", cdn("swiper")]]],
  ["Production", [["GitHub", cdn("github")]]],
];

const SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        LeftoverChef helps people cook with what's already in the fridge instead of throwing it out. You type in
        your ingredients, pick the appliances you have, and get recipes ranked by how much of your pantry they use.
        An Impact Score shows what you've saved along the way. Our team of four built it over 10 weeks and four
        rounds of prototypes, ending with a coded web prototype. I worked on UX, UI and the front end.
      </p>
    ),
  },
  {
    id: "problem",
    title: "The problem",
    body: (
      <>
        <p>
          People had half a block of tofu, some wilting spinach and leftover rice, and no idea what those make
          together. Recipe apps assume a full pantry. So the food sits until it goes bad, and dinner turns into
          takeout.
        </p>
        <blockquote className="cs-quote">
          "I know I have stuff in my fridge. I just don't know what I can actually make with it. So I just order
          pizza."
          <cite>Interview participant</cite>
        </blockquote>
        <p>
          Food waste also felt abstract. Nobody we talked to could say what they'd saved or thrown away, so they
          had no reason to change anything.
        </p>
        <p className="cs-note">
          Methods: 3 user interviews, user flow mapping, comparative analysis, 4 rounds of usability testing.
        </p>
      </>
    ),
  },
  {
    id: "solution",
    title: "Solution",
    body: (
      <>
        <p>
          We brought the whole thing down to three steps on one page: what's in your kitchen, what you can cook
          with, and what to make. Each round of testing changed at least one of them.
        </p>
        <Shot
          crop
          src={img("low-fidelity-leftoverchef.png")}
          alt="Low-fidelity wireframe of the three-step recipe flow"
          caption="Low-fidelity wireframe of the three-step flow. Click to see all of it."
        />
        <p>
          <b>Tags, not a form.</b> The first version asked for ingredients in a structured form, and people quit
          before they ever saw a recipe. Now you type "rice, egg, onion" and each one becomes a chip. The idea came
          from one tester saying, "I just want to type stuff in."
        </p>
        <p>
          <b>Ask about appliances first.</b> People got excited about a recipe, then found out it needed an oven
          they didn't have. Appliance cards now come before any suggestions, so every recipe is one you can
          actually make.
        </p>
        <p>
          <b>Let the food sell the recipe.</b> Testers chose by how the dish looked, not by its name, so the text
          list became photo cards ranked by how many pantry items each one uses.
        </p>
        <Shot
          crop
          src={img("final-product-leftoverchef.png")}
          alt="The final LeftoverChef recipe page with ingredients, equipment and ranked suggestions"
          caption="The final coded prototype. Ingredients, equipment and ranked suggestions on one page. Click to see all of it."
        />
        <p>
          <b>Make sustainability personal.</b> An early sustainability info panel got ignored. It read like a
          lecture. We replaced it with an Impact Score built from what you did: ingredients saved, CO₂ avoided,
          money saved, and badges.
        </p>
        <Shot
          src={img("lc-impact.png")}
          alt="The LeftoverChef Impact page with a score of 70 and achievement badges"
          caption="The Impact page. Numbers about your cooking, not about the planet."
        />
      </>
    ),
  },
  { id: "features", title: "Key features", body: <Features items={FEATURES} /> },
  {
    id: "impact",
    title: "Impact",
    body: (
      <>
        <p>
          LeftoverChef ended as a coded prototype, not a launched app, so the evidence comes from our four rounds of
          usability testing:
        </p>
        <ul className="cs-list">
          <li>Fewer testers dropped off at the first step after the form became chips.</li>
          <li>Once appliances came first, testers stopped running into recipes they couldn't make.</li>
          <li>The Impact Score went from ignored to one of the screens testers went back to.</li>
        </ul>
        <p>
          Four rounds taught me to cut early. Almost every feature we removed made the product easier to use, and
          the biggest change came from one tester's offhand complaint.
        </p>
      </>
    ),
  },
  { id: "stack", title: "Tech stack", body: <Stack groups={STACK} /> },
];

export default function LeftoverChefCaseStudy({ project, prev, next }) {
  const meta = [
    ["Year", project.year],
    ["Role", "UX design, UI design, front-end"],
    ["Team", "4 people"],
    ["Timeline", "10 weeks"],
  ];
  if (project.links?.github) {
    meta.push([
      "Code",
      <a href={project.links.github} target="_blank" rel="noreferrer">
        GitHub ↗
      </a>,
    ]);
  }

  return (
    <CaseStudy
      colors={{ "--cs-tint": "#fbeee8", "--cs-accent": "#6d1a36", "--cs-mark": "#e3a08c" }}
      title={project.name}
      intro="A recipe finder for the moment you open the fridge, see a few leftovers, and reach for your phone to order takeout instead. You add what you have, pick your appliances, and get recipes ranked by how much of it they use."
      visualClass="cs-hero-icon"
      visual={<HeroVideo src={img("chef-logo-pop.webm")} still={img("logo_no_text.png")} alt="LeftoverChef logo: a chef with a mustache" />}
      divider={
        <div className="cs-simmer" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <span key={i} style={{ "--i": i, "--d": 2.2 + ((i * 53) % 9) / 10 + "s" }} />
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
