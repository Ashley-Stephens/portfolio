import React, { useEffect, useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CaseStudy.scss";

// Shared layout for the simple case study pages. Each project passes its own
// colors, header visual, divider motif and sections.

export const tool = (name) => process.env.PUBLIC_URL + "/tools/" + name;
// ponytail: logos missing from /public/tools load from the Simple Icons CDN; save them locally if it ever goes away.
export const cdn = (slug) => "https://cdn.simpleicons.org/" + slug;

// A screenshot that opens full size on click (handled once in CaseStudy below).
// Transparent intro animation. Safari/iOS can't show VP9 alpha (renders a black box), and
// reduced-motion users get no animation, so both get the still image instead.
const noAlphaVideo = typeof navigator !== "undefined" && /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
const reduceMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function HeroVideo({ src, still, alt }) {
  if (noAlphaVideo || reduceMotion) return <img src={still} alt={alt} />;
  return <video src={src} autoPlay muted playsInline aria-label={alt} />;
}

export function Shot({ src, alt, caption, crop }) {
  return (
    <figure className={"cs-wide" + (crop ? " cs-crop" : "")}>
      <button type="button" className="cs-shot" aria-label={"Enlarge: " + alt}>
        <img src={src} alt={alt} loading="lazy" />
      </button>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Features({ items }) {
  return (
    <dl className="cs-features">
      {items.map(([name, desc]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{desc}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Stack({ groups }) {
  return (
    <div className="cs-stack">
      {groups.map(([group, tools]) => (
        <div key={group}>
          <h3>{group}</h3>
          <ul>
            {tools.map(([name, logo]) => (
              <li key={name}>
                <img src={logo} alt="" width="32" height="32" loading="lazy" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function CaseStudy({ colors, title, intro, visual, visualClass, divider, meta, sections, prev, next }) {
  const [zoom, setZoom] = useState(null);

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
  }, []);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const openShot = (e) => {
    const img = e.target.closest(".cs-shot")?.querySelector("img");
    if (img) setZoom({ src: img.src, alt: img.alt });
  };

  return (
    <div className="cs" style={colors} onClick={openShot}>
      <header className="cs-head">
        <div>
          <h1 className="cs-title">{title}</h1>
          <p className="cs-intro">{intro}</p>
        </div>
        <div className={visualClass}>{visual}</div>
      </header>

      {divider}

      <div className="cs-body">
        <aside className="cs-side">
          <dl className="cs-meta">
            {meta.map(([label, value]) => (
              <React.Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </React.Fragment>
            ))}
          </dl>
          <nav className="cs-toc" aria-label="On this page">
            <div>On this page</div>
            {sections.map((s) => (
              <a key={s.id} href={"#" + s.id}>
                {s.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="cs-main">
          {sections.map((s) => (
            <section id={s.id} key={s.id}>
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}

          <nav className="cs-pager">
            {prev ? <Link to={`/projects/${prev.slug}`}>← {prev.name}</Link> : <span />}
            {next ? <Link to={`/projects/${next.slug}`}>{next.name} →</Link> : <Link to="/projects">All projects →</Link>}
          </nav>
        </article>
      </div>

      {zoom && (
        <div className="cs-zoom" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={(e) => { e.stopPropagation(); setZoom(null); }}>
          <button type="button" className="cs-zoom__close" autoFocus>
            Close ✕
          </button>
          <img src={zoom.src} alt={zoom.alt} />
        </div>
      )}
    </div>
  );
}
