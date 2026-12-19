import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import Icon from "../components/icon/Icon";
import { greeting, socialMediaLinks } from "../portfolio";
import {
  typedTitles, about, tools, design, experience, projects, gallery, location, shopUrl,
} from "./homeContent";
import "./Main.scss";

const asset = (path) => process.env.PUBLIC_URL + path;
const email = socialMediaLinks.gmail;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Types each title, pauses, deletes it, then moves to the next.
function TypedTitle({ words }) {
  const [state, setState] = useState({ word: 0, length: 0, deleting: false });
  const still = reducedMotion();
  const word = words[state.word];

  useEffect(() => {
    if (still) return undefined;
    const full = !state.deleting && state.length === word.length;
    const timer = setTimeout(() => {
      setState((s) => {
        if (full) return { ...s, deleting: true };
        if (s.deleting && s.length === 0) return { word: (s.word + 1) % words.length, length: 0, deleting: false };
        return { ...s, length: s.length + (s.deleting ? -1 : 1) };
      });
    }, full ? 1800 : state.deleting ? 40 : 85);
    return () => clearTimeout(timer);
  }, [state, word, words, still]);

  return (
    <p className="hero__title">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {still ? word : word.slice(0, state.length)}
        {!still && <span className="hero__caret">|</span>}
      </span>
    </p>
  );
}

// Counts up to `value` the first time it scrolls into view.
function Count({ value, suffix }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (reducedMotion() || !window.IntersectionObserver) return undefined;
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.max(0, Math.min(1, (now - start) / 1400));
        setShown(Math.round(value * t));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);

  return <span className="stat__value" ref={ref}>{shown}{suffix}</span>;
}

function SectionTitle({ title, children }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

// ponytail: opens the visitor's own email app, so no server or form service is needed.
// Swap the mailto for a service like Formspree if messages should send from the page.
function ContactForm() {
  const [opened, setOpened] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href =
      `mailto:${email}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <h3>Send a message</h3>
      <div className="contact-form__fields">
        <div>
          <label htmlFor="cf-name">Name (required)</label>
          <input id="cf-name" name="name" autoComplete="name" required />
          <label htmlFor="cf-email">Email (required)</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="cf-subject">Subject (required)</label>
          <input id="cf-subject" name="subject" required />
        </div>
        <div className="contact-form__message">
          <label htmlFor="cf-message">Message (required)</label>
          <textarea id="cf-message" name="message" required />
        </div>
      </div>
      <button className="btn" type="submit">Open in my email app</button>
      <p className="contact-form__status" role="status">
        {opened && <>Your email app should now be open with this message. If it isn't, write to {email}.</>}
      </p>
    </form>
  );
}

export default function Main() {
  return (
    <div className="site">
      <Header overlay />

      <main>
        <section className="hero" id="home">
          <div className="container hero__inner">
            <img
              className="hero__photo"
              src={asset("/home/portrait.webp")}
              alt="Ashley Stephens smiling, wearing a black top"
              width="859"
              height="1145"
            />
            <div className="hero__text">
              <p className="hero__hi">Hi there, I'm</p>
              <h1>{greeting.username}</h1>
              <TypedTitle words={typedTitles} />
              <ul className="hero__social">
                <li><a href={socialMediaLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={15} /></a></li>
                <li><a href={`mailto:${email}`} aria-label="Email"><Icon name="mail" size={17} /></a></li>
                <li><Link to="/resume" aria-label="Resume"><Icon name="resume" size={17} /></Link></li>
                <li><a href={shopUrl} target="_blank" rel="noreferrer" aria-label="VioletCraftworks shop"><Icon name="shop" size={17} /></a></li>
              </ul>
              <Link className="btn hero__cta" to="/#contact">Get in touch</Link>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="container about__inner">
            <div className="about__text">
              <h2>{about.heading}</h2>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <ul className="stats">
                {about.stats.map((s) => (
                  <li key={s.label}>
                    <Count value={s.value} suffix={s.suffix} />
                    <span className="stat__label">{s.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <img
              className="about__photo"
              src={asset("/home/about.webp")}
              alt="Ashley sitting on a boulder beside a mountain lake, making a peace sign"
              width="970"
              height="1294"
              loading="lazy"
            />
          </div>
        </section>

        <section className="section section--tint" id="skills">
          <div className="container skills">
            <div>
              <h2>Tools</h2>
              <p>What I reach for, from the first sketch to the deployed site.</p>
              <ul className="pills">{tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div>
              <h2>Design</h2>
              <p>How I find out what people need and check that the design works for them.</p>
              <ul className="design-skills">
                {design.map((d) => (
                  <li key={d.title}><span className="disc"><Icon name={d.icon} size={22} /></span>{d.title}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <SectionTitle title="My Experience">
              I've run my own shop, shipped a mobile app as its only designer, and audited a
              startup's booking flow.
            </SectionTitle>
            <ul className="jobs">
              {experience.map((job) => (
                <li className="job" key={job.org}>
                  <div className="job__top">
                    {job.logo
                      ? <img src={asset(job.logo)} alt="" width="70" height="70" />
                      : <span className="job__initials" aria-hidden="true">{job.initials}</span>}
                    <span className="job__date">
                      <span className="disc disc--small"><Icon name={job.icon || "briefcase"} size={18} /></span>
                      <span className="job__tag">{job.dates}</span>
                    </span>
                  </div>
                  <h3>{job.title} - {job.org} <span>({job.type})</span></h3>
                  <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="banner" aria-label="Get in touch">
          <div className="container banner__inner">
            <p>I turn research into interfaces people can use.</p>
            <Link className="btn btn--white" to="/#contact">Work with me</Link>
          </div>
        </section>

        <section className="section section--tint" id="projects">
          <div className="container">
            <SectionTitle title="What have I created?">
              Three case studies in interaction design, research, and front-end development.
            </SectionTitle>
            <ul className="projects">
              {projects.map((p) => (
                <li className="project" key={p.slug}>
                  <span className="project__icon"><img src={asset(p.icon)} alt="" loading="lazy" /></span>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <Link className="btn" to={`/projects/${p.slug}`} aria-label={`Read case study: ${p.name}`}>
                    Read case study
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="portfolio">
          <div className="container">
            <SectionTitle title="From wireframe to finished">
              Screens from along the way. Pick one to see the project behind it.
            </SectionTitle>
            <ul className="gallery">
              {gallery.map((g) => (
                <li key={g.img}>
                  <Link to={`/projects/${g.slug}`}>
                    <img src={asset(`/home/${g.img}.webp`)} alt="" width="440" height="440" loading="lazy" />
                    <span className="gallery__info">
                      <strong>{g.title}</strong>
                      <span>{g.project}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Testimonials go here once there are real ones to quote. */}

        <section className="section section--tint" id="contact">
          <div className="container">
            <SectionTitle title="Let's talk">
              Have a project, a role, or a question about cross-stitch? I'd love to hear it.
            </SectionTitle>
            <div className="contact">
              <ContactForm />
              <div className="contact-info">
                <h3>Get in touch</h3>
                <p>Email is the fastest way to reach me.</p>
                <ul>
                  <li><Icon name="pin" size={24} />{location}</li>
                  <li><Icon name="mail" size={24} /><a href={`mailto:${email}`}>{email}</a></li>
                  <li><Icon name="linkedin" size={22} /><a href={socialMediaLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
