import React, { useEffect } from "react";
import "./App.scss";
import "./site.scss";
import Main from "./containers/Main";
import Resume from "./containers/resume/Resume";
import ProjectCaseStudyPage from "./containers/project/ProjectCaseStudyPage";
import { BrowserRouter as Router, Switch, Route, Redirect, withRouter } from "react-router-dom";

function ScrollToHashBase({ location }) {
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [location.pathname, location.hash, location.key]);

  return null;
}
const ScrollToHash = withRouter(ScrollToHashBase);

function App() {
  return (
    <Router>
      <ScrollToHash />
      <Switch>
        <Route exact path="/" component={Main} />
        <Route exact path="/resume" component={Resume} />
        {/* These used to be pages; they are homepage sections now. */}
        <Redirect exact from="/about" to="/#about" />
        <Redirect exact from="/contact" to="/#contact" />
        <Redirect exact from="/projects" to="/#projects" />
        <Route exact path="/projects/:slug">
          {/* Case studies keep their original design for now. */}
          <div className="dark-mode">
            <ProjectCaseStudyPage />
          </div>
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
