import React from "react";
import CaseStudy, { Shot, Features, Stack, tool, cdn, HeroVideo } from "./CaseStudy";

const img = (name) => process.env.PUBLIC_URL + "/" + name;

const MODES = [
  ["shuffle.png", "Default", "Regular shuffle, no bias toward play count."],
  ["mostshuffle.png", "Most Played", "Leans toward your favorites. For comfort listening."],
  ["leastshuffle.png", "Least Played", "Pulls up songs you've been neglecting."],
  ["noshuffle.png", "No Shuffle", "Plays in order. No surprises."],
];

const FEATURES = [
  ["Four shuffle modes", "Default, Most Played, Least Played, No Shuffle"],
  ["Listening Habits page", "Total time, unique tracks, top genre, 30-day chart"],
  ["Library coverage", "How much of the library has actually been played"],
  ["Repetition rate", "Songs grouped by play count: once, 2–5 times, 6+"],
  ["Cleanup prompts", "Flags rarely played songs, one tap to remove, easy to dismiss"],
  ["Queue always visible", "Stays next to the stats so you never lose your place"],
];

const STACK = [
  ["Design & Research", [["Figma", tool("figma.svg")]]],
  ["Front-End", [["HTML", tool("html.svg")], ["CSS", tool("css.svg")], ["JavaScript", tool("javascript.svg")]]],
  ["Data & Auth", [["Supabase", cdn("supabase")]]],
  ["Production", [["GitHub", cdn("github")], ["GitHub Pages", cdn("github")]]],
];

const SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        Mixflow is a web music player. The whole project grew out of one line we kept hearing in interviews:
        "Shuffle doesn't feel random. It feels like it has favorites." Over 12 weeks our team of five went from
        interviews to personas and requirements, then to Figma prototypes, then to a working app. I led the
        research, designed the UI, and built the front end.
      </p>
    ),
  },
  {
    id: "problem",
    title: "The problem",
    body: (
      <>
        <p>
          People had hundreds of songs in a playlist and kept hearing the same ten. They couldn't see why, and
          they couldn't change it, so they just kept hitting skip.
        </p>
        <blockquote className="cs-quote">
          "I have like 300 songs in there and keep hearing the same 10. I don't even know why I keep adding stuff."
          <cite>Interview participant</cite>
        </blockquote>
        <p>
          The interviews turned up two more problems underneath. People had no idea what they actually listened
          to; most couldn't name their most-played songs. And playlists only ever grew. Nobody deleted songs,
          because nothing told them which ones they'd stopped caring about.
        </p>
        <p className="cs-note">Methods: user interviews, personas, context scenarios, requirements mapping.</p>
      </>
    ),
  },
  {
    id: "solution",
    title: "Solution",
    body: (
      <>
        <p>
          We gave shuffle a name and a visible logic. Instead of one hidden algorithm, Mixflow has four shuffle
          modes, each with a one-line description before you pick it.
        </p>
        <ul className="cs-modes">
          {MODES.map(([icon, name, desc]) => (
            <li key={name}>
              <img src={img(icon)} alt="" width="28" height="28" />
              <b>{name}</b>
              <span>{desc}</span>
            </li>
          ))}
        </ul>
        <p>
          <b>Show people their own listening.</b> A Listening Habits page shows total time, a 30-day chart, top
          artists, and how much of the library has been played. When interviewees saw a split like 34% played and
          66% never heard, the complaint changed from "shuffle feels off" to "most of my library is invisible."
        </p>
        <Shot
          crop
          src={img("low-fidelity-mixflow.png")}
          alt="Low-fidelity wireframe of the Listening Habits page"
          caption="Wireframe of the Listening Habits page. Click to see all of it."
        />
        <p>
          <b>Bring forgotten songs back.</b> Least Played pulls low-play-count songs into the queue. People said
          they wanted to hear old songs but never went looking for them, so now it's one tap.
        </p>
        <p>
          <b>Suggest cleanup, never force it.</b> Optional prompts flag songs that rarely get played, with a
          one-tap remove. People keep songs "just in case," so the prompt suggests and doesn't judge.
        </p>
        <Shot
          src={img("high-fidelity.png")}
          alt="First high-fidelity version of the Listening Habits page"
          caption="First high-fidelity version. The final app switched to daily bars and a calmer purple."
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
          Mixflow shipped as a working web app at the end of the 12 weeks. It was never launched to the public, so
          there's no usage data. Here's what I can stand behind:
        </p>
        <ul className="cs-list">
          <li>Every feature traces back to an interview finding: the modes, the habits page and the cleanup prompts.</li>
          <li>In testing, people picked a shuffle mode to match their mood instead of skipping over and over.</li>
          <li>People who tried the cleanup prompts said their playlists felt like theirs again.</li>
        </ul>
        <p>
          The biggest lesson: once shuffle had a name and a visible logic, people trusted it more, even before
          anything else changed. The mode idea didn't come from brainstorming. It came from watching people skip
          the same five songs without knowing why.
        </p>
      </>
    ),
  },
  { id: "stack", title: "Tech stack", body: <Stack groups={STACK} /> },
];

export default function MixflowCaseStudy({ project, prev, next }) {
  return (
    <CaseStudy
      colors={{ "--cs-tint": "#e9ecfa", "--cs-accent": "#3f4bb0", "--cs-mark": "#7f8be0" }}
      title={project.name}
      intro="A music player built around the most common complaint about shuffle: it keeps playing the same songs. Our team of five redesigned shuffle so people can choose how it picks songs and see what they actually listen to. I led the research, designed the UI in Figma, and built the front end."
      visualClass="cs-hero-icon"
      visual={
        <HeroVideo src={img("dice-roll.webm")} still={img("dice-roll-still.png")} alt="Mixflow's logo: two purple dice with music notes" />
      }
      divider={
        <div className="cs-eq" aria-hidden="true">
          {Array.from({ length: 48 }, (_, i) => (
            <span key={i} style={{ "--i": i, "--d": 0.7 + ((i * 37) % 7) / 10 + "s" }} />
          ))}
        </div>
      }
      meta={[
        ["Year", project.year],
        ["Role", "UX research, UI design, front-end"],
        ["Team", "5 people"],
        ["Timeline", "12 weeks"],
      ]}
      sections={SECTIONS}
      prev={prev}
      next={next}
    />
  );
}
