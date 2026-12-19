import React from "react";
import { Link } from "react-router-dom";
import Icon from "../icon/Icon";
import { greeting, socialMediaLinks } from "../../portfolio";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <ul>
          <li><a href={socialMediaLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={16} /></a></li>
          <li><a href={`mailto:${socialMediaLinks.gmail}`} aria-label="Email"><Icon name="mail" /></a></li>
          <li><Link to="/resume" aria-label="Resume"><Icon name="resume" /></Link></li>
        </ul>
        <p>© {new Date().getFullYear()} {greeting.username}</p>
      </div>
    </footer>
  );
}
