import { useState, useEffect } from "react";
import {
  site,
  hero,
  projects,
  experience,
  about,
  toolkit,
  education,
} from "./data/content";

type MediumPost = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
};

function useMediumPosts() {
  const [posts, setPosts] = useState<MediumPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@thakuriumesh919"
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.items) {
          setPosts(
            data.items.map((item: { title: string; link: string; pubDate: string; description: string }) => ({
              title: item.title,
              link: item.link,
              pubDate: item.pubDate,
              description: item.description
                ?.replace(/<[^>]+>/g, "")
                .slice(0, 150) + "…",
            }))
          );
        }
      })
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  return { posts, loading };
}

export default function App() {
  const { posts, loading } = useMediumPosts();
  return (
    <>
      <main>
        {/* Hero */}
        <section className="hero container">
          <h1 className="hero-heading">
            Umesh<br />Shahi Thakuri.
          </h1>
          <p className="hero-intro">{hero.intro}</p>
          <div className="hero-ctas">
            <button
              type="button"
              className="hero-cta"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              {hero.cta2} ↓
            </button>
          </div>
        </section>

        {/* 01 — About */}
        <section className="section container">
          <p className="section-eyebrow">01</p>
          <h2 className="section-heading">About</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>{about.intro}</p>
              {about.second && <p>{about.second}</p>}
            </div>
            <div className="about-facts">
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <p className="fact-label">{fact.label}</p>
                  <p className="fact-value">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 — Education */}
        <section className="section container">
          <p className="section-eyebrow">02</p>
          <h2 className="section-heading">Education</h2>
          <div>
            {education.map((edu) => (
              <div className="edu-item" key={edu.degree}>
                <p className="edu-degree">{edu.degree}</p>
                <p className="edu-institution">{edu.institution}</p>
                <p className="edu-year">{edu.year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 — Toolkit */}
        <section className="section container">
          <p className="section-eyebrow">03</p>
          <h2 className="section-heading">Toolkit</h2>
          <div className="toolkit-grid">
            {Object.entries(toolkit).map(([group, items]) => (
              <div className="toolkit-group" key={group}>
                <h3>{group}</h3>
                <ul className="toolkit-list">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04 — Experience */}
        <section className="section container">
          <p className="section-eyebrow">04</p>
          <h2 className="section-heading">Experience</h2>
          <div>
            {experience.map((exp) => (
              <div className="exp-item" key={exp.role + exp.company}>
                <div className="exp-period">{exp.period}</div>
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">
                    {exp.url ? (
                      <a href={exp.url} target="_blank" rel="noopener noreferrer" className="exp-company-link">
                        {exp.company} ↗
                      </a>
                    ) : (
                      exp.company
                    )}
                  </p>
                  <p className="exp-desc">{exp.description}</p>
                  <div className="exp-tags">
                    {exp.tags.map((tag) => (
                      <span className="exp-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 — Selected Work */}
        <section className="section container">
          <p className="section-eyebrow">05</p>
          <h2 className="section-heading">Selected work</h2>
          <div>
            {projects.map((project) => (
              <a
                className="project-card"
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <p className="project-meta">
                  {project.year} · {project.stack}
                </p>
                <div className="project-title-row">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-arrow">↗</span>
                </div>
                <p className="project-desc">{project.description}</p>
              </a>
            ))}
          </div>
        </section>

        {/* 06 — Blog */}
        <section className="section container">
          <p className="section-eyebrow">06</p>
          <h2 className="section-heading">Blog</h2>
          {loading ? (
            <p className="blog-loading">Loading articles…</p>
          ) : posts.length > 0 ? (
            <div>
              {posts.map((post) => (
                <a
                  className="blog-card"
                  key={post.link}
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <p className="blog-date">
                    {new Date(post.pubDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <div className="project-title-row">
                    <h3 className="project-title">{post.title}</h3>
                    <span className="project-arrow">↗</span>
                  </div>
                  <p className="project-desc">{post.description}</p>
                </a>
              ))}
            </div>
          ) : (
            <p className="blog-loading">No articles yet.</p>
          )}
        </section>

        {/* 07 — Contact */}
        <section className="contact-section container" id="contact">
          <p className="section-eyebrow">07</p>
          <h2 className="section-heading">Let's work together</h2>
          <a href={`mailto:${site.email}`} className="contact-email">
            {site.email} →
          </a>
          <div className="contact-links">
            <a href={`tel:+977${site.phone}`} className="contact-link">
              +977 {site.phone} ↗
            </a>
            <a
              href="https://github.com/919Umesh"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/umesh-shahi-4a71b5324"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://x.com/UmeshSh56100400"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              X ↗
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.location}</span>
        </div>
      </footer>
    </>
  );
}
