import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import "./Resume.scss";

export default function Resume() {
  const resumeUrl = process.env.PUBLIC_URL + "/AshleyStephens_Resume.pdf?v=20260805b";

  return (
    <div className="site">
      <Header />
      <main className="resume-page">
        <div className="container">
          <h1>Resume</h1>
          <div className="resume-actions">
            <a className="btn" href={resumeUrl} download>Download PDF</a>
            <a className="btn btn--outline" href={resumeUrl} target="_blank" rel="noreferrer">Open in new tab</a>
          </div>
          <iframe title="Resume PDF" src={resumeUrl} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
