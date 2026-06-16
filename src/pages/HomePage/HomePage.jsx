import "./HomePage.css";
import FadeInSection from "../../utils/FadeInSection.jsx";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="homepage-container">

      {/* ── ABOUT SECTION: brief personal intro for potential clients ── */}
      <FadeInSection>
        <section className="hp-section hp-about">
          <span className="hp-eyebrow">// about me</span>
          <h2 className="hp-heading">
            <span className="hp-accent">Software Developer</span> specializing in full-stack applications, AI systems, and developer tools. 
          </h2>
          <p className="hp-body">
            I'm Benjamin — a software developer with over 4 years of hands on experience and a passion for building systems. I enjoy turning complex problems into simple,
            fast, and reliable applications. Whether it's a web app, a CLI tool, an agentic system
            or an API, I care about writing software that is maintainable and
            purposeful from the ground up.
          </p>
          <p className="hp-body">
            I'm currently open to freelance projects and collaborations. If you
            have an idea you want to ship, or you simply want to bring your business/service to the world, let's talk.
          </p>
        </section>
      </FadeInSection>

      {/* ── WHAT I DO SECTION: services / skills overview for clients ── */}
      <FadeInSection>
        <section className="hp-section hp-work">
          <span className="hp-eyebrow">// what i do</span>
          <h2 className="hp-heading">From idea to <span className="hp-accent">shipped product.</span></h2>

          <div className="hp-cards">

            <div className="hp-card">
              <div className="hp-card-icon">⬡</div>
              <h3 className="hp-card-title">Web Development</h3>
              <p className="hp-card-desc">
                Full-stack web applications and websites built with
                modern tooling. Responsive, accessible, and production-ready.
              </p>
            </div>
            
            <div className="hp-card">
              <div className="hp-card-icon">∞</div>
              <h3 className="hp-card-title">Training AI models</h3>
              <p className="hp-card-desc">
                Training and fine-tuning AI models for specific tasks, datasets, and business needs — optimized for accuracy, performance, and real-world use.
              </p>
            </div>

            <div className="hp-card">
              <div className="hp-card-icon">§</div>
              <h3 className="hp-card-title">AI/Agentic Systems</h3>
              <p className="hp-card-desc">
                Building reliable Agentic systems and integrating AI into already existing applications.
              </p>
            </div>

            <div className="hp-card">
              <div className="hp-card-icon">⌘</div>
              <h3 className="hp-card-title">CLI Tools & Automation</h3>
              <p className="hp-card-desc">
                Command-line utilities and scripts that automate the tedious
                parts of your workflow — saving you hours every week.
              </p>
            </div>

            <div className="hp-card">
              <div className="hp-card-icon">◈</div>
              <h3 className="hp-card-title">API Design & Integration</h3>
              <p className="hp-card-desc">
                RESTful APIs and third-party integrations built with clean
                architecture, proper error handling, and thorough documentation.
              </p>
            </div>

            <div className="hp-card">
              <div className="hp-card-icon">▣</div>
              <h3 className="hp-card-title">Problem Solving</h3>
              <p className="hp-card-desc">
                Got a tricky bug or an architectural challenge? I enjoy digging
                into hard problems and finding pragmatic, lasting solutions.
              </p>
            </div>

          </div>

          {/* CTA to projects page */}
          <button className="hp-cta" onClick={() => navigate("/projects")}>
            View My Projects <span className="hp-cta-arrow">→</span>
          </button>
        </section>
      </FadeInSection>

    </div>
  );
}

export default HomePage;
