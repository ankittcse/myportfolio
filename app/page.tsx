"use client";
import {
  Sun,
  Moon,
  Download,
  Mail,
  MapPin,
  Menu,
  X,
  Copy,
  ArrowUpRight,
  ArrowDown,
  Folder,
  GraduationCap,
  ShieldCheck,
  FileText,
  Search,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll } from "motion/react";
import { Depth, Model } from "./depth";
import Grid from "./grid";
import Diagram from "./cloud";
import { profile as p, skills, projects, certs, stats } from "./data";
const links = [
  "Home",
  "Projects",
  "Experience",
  "About",
  "Skills",
  "Achievements",
  "Contact",
];
function Social() {
  return (
    <div className="social">
      <a aria-label="GitHub" href={p.github}>
        <svg viewBox="0 0 24 24">
          <path d="M12 0a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.38.81 1.11.81 2.24v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 0" />
        </svg>
      </a>
      <a aria-label="LinkedIn" href={p.linkedin}>
        <svg viewBox="0 0 24 24">
          <path
            fillRule="evenodd"
            d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M5 9h3v10H5zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6M10 9v10h3v-5.2c0-3.1 4-3.4 4 0V19h3v-6c0-5-5-5-7-2.6V9Z"
          />
        </svg>
      </a>
      <a aria-label="Email" href={"mailto:" + p.email}>
        <Mail />
      </a>
    </div>
  );
}
function Resume({ small = false }) {
  return (
    <a className={"btn " + (small ? "small" : "")} download href={p.resume}>
      <Download size={17} />
      {small ? "Résumé" : "Download résumé"}
    </a>
  );
}
function Activity() {
  const [repos, set] = useState<any[]>([]),
    [events, setEvents] = useState<string[]>([]);
  useEffect(() => {
    const api = async (path: string) => {
      const key = "github-" + path;
      try {
        const cached = JSON.parse(sessionStorage.getItem(key) || "null");
        if (cached && Date.now() - cached.time < 900000) return cached.data;
        const res = await fetch(
          "https://api.github.com/users/ankittcse/" + path,
        );
        if (!res.ok) return [];
        const data = await res.json();
        sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), data }));
        return data;
      } catch {
        return [];
      }
    };
    api("repos?sort=updated&per_page=100").then(set);
    api("events/public?per_page=100").then((data) =>
      setEvents(data.map((e: any) => e.created_at.slice(0, 10))),
    );
  }, []);
  if (!repos.length)
    return (
      <a className="accent" href={p.github}>
        View GitHub profile <ArrowUpRight size={16} />
      </a>
    );
  const languages = repos.map((r) => r.language).filter(Boolean);
  const top = Array.from(new Set(languages))
    .sort(
      (a, b) =>
        languages.filter((l) => l === b).length -
        languages.filter((l) => l === a).length,
    )
    .slice(0, 3);
  return (
    <div className="panel github">
      <div>
        <h3>GitHub activity</h3>
        <small>
          {repos.length} public repositories · {top.join(", ")}
        </small>
        {events.length > 0 && (
          <>
            <small>Past 12 weeks · Up to 100 recent public events</small>
            <div className="heat">
              {Array.from({ length: 84 }, (_, i) => {
                const date = new Date(Date.now() - (83 - i) * 86400000)
                    .toISOString()
                    .slice(0, 10),
                  n = events.filter((d) => d === date).length;
                return (
                  <i
                    key={date}
                    title={date + " · " + n + " events"}
                    data-filled={n > 0}
                    style={{ opacity: n ? Math.min(1, 0.4 + n * 0.12) : 1 }}
                  />
                );
              })}
            </div>
          </>
        )}
        <a className="accent" href={p.github}>
          View GitHub profile <ArrowUpRight size={16} />
        </a>
      </div>
      <div>
        {repos
          .filter((r) =>
            [
              "gridfaultlocator",
              "AILoanEligibilityEngine",
              "myportfolio",
            ].includes(r.name),
          )
          .map((r) => (
            <a className="row" key={r.id} href={r.html_url}>
              {r.name}
              <span>{r.language}</span>
            </a>
          ))}
      </div>
    </div>
  );
}
export default function Page() {
  const [light, toggle] = useState(false),
    [menu, open] = useState(false),
    [active, set] = useState("Home"),
    [modal, show] = useState(-2),
    [copy, msg] = useState(""),
    [query, search] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    toggle(localStorage.theme === "light");
    function keys(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show(-1);
      }
      if (e.key === "Escape") open(false);
    }
    function scroll() {
      set(
        window.scrollY + innerHeight >= document.body.scrollHeight - 3
          ? "Contact"
          : links
              .filter(
                (l) =>
                  document.getElementById(l)!.getBoundingClientRect().top < 180,
              )
              .pop() || "Home",
      );
    }
    scroll();
    window.addEventListener("keydown", keys);
    window.addEventListener("scroll", scroll);
    return () => {
      window.removeEventListener("keydown", keys);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    if (modal !== -2) dialog.current?.showModal();
    else {
      dialog.current?.close();
      search("");
    }
  }, [modal]);
  const item = projects[modal];
  return (
    <div className={light ? "light site" : "site"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: p.name,
            image: "https://ankitkishor.netlify.app/ankit-kishor.jpg",
            jobTitle: "Software Engineer",
            sameAs: [p.github, p.linkedin],
          }),
        }}
      />
      <Depth />
      <header>
        <div className="wrap bar">
          <a href="#Home" className="brand" onClick={() => open(false)}>
            <img width="39" height="28" alt="" src="/ak.svg" />
            {p.name}
          </a>
          <nav className={menu ? "opened" : ""}>
            {links.map((l) => (
              <a
                key={l}
                aria-current={active === l ? "location" : undefined}
                className={active === l ? "current" : ""}
                href={"#" + l}
                onClick={() => open(false)}
              >
                {l === "Achievements" ? "Awards" : l}
              </a>
            ))}
          </nav>
          <div className="actions">
            <button
              aria-label="Toggle theme"
              onClick={() => {
                localStorage.theme = light ? "dark" : "light";
                toggle(!light);
              }}
            >
              {light ? <Moon /> : <Sun />}
            </button>
            <Resume small />
            <button
              className="mobile"
              aria-label="Navigation"
              aria-expanded={menu}
              onClick={() => open(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      </header>
      <main className="wrap">
        <div id="Home" className="hero">
          <div className="intro">
            <div className="eyebrow">
              <a
                className="avatar"
                href="#About"
                aria-label="About Ankit Kishor"
              >
                <img
                  src="/ankit-kishor.jpg"
                  width="54"
                  height="54"
                  alt="Ankit Kishor"
                />
              </a>
              <span className="role">
                Software Engineer <span>·</span> Backend & Cloud
              </span>
            </div>
            <h1>
              Ankit <span>Kishor</span>
              <b>.</b>
            </h1>
            <h2>
              I build backend systems and
              <br className="wide" /> automate cloud deployments.
            </h2>
            <p>
              At Hirenema, I automated deployment and monitoring workflows,
              cutting manual work by 40%.
            </p>
            <div className="buttons">
              <a className="btn primary" href="#Projects">
                Explore work <ArrowDown size={17} />
              </a>
              <Resume />
            </div>
            <div className="location">
              <Social />
              <span>
                <MapPin size={17} />
                India
              </span>
            </div>
          </div>
          <Diagram />
        </div>
        <div className="stats">
          {stats.map(([n, u, l]) => (
            <div key={l}>
              <strong>
                {n}
                <b>{u}</b>
              </strong>
              <small>{l}</small>
            </div>
          ))}
        </div>
        <section id="Projects">
          <label>Selected work</label>
          <h2>Featured projects</h2>
          <div className="work">
            {[2, 0, 1].map((i) => {
              const a = projects[i];
              return (
                <article
                  key={a.repo}
                  className={i === 2 ? "feature" : ""}
                  id={a.repo}
                >
                  {i === 2 ? (
                    <Grid />
                  ) : (
                    <div className={"preview v" + i}>
                      <Model name={i === 0 ? "browser" : "database"} />
                      <div className="window">
                        <small>
                          ●　●　●　　 {["Eligibility review", "Cloud files"][i]}
                        </small>
                        {i === 0 ? (
                          <>
                            <h3>
                              <ShieldCheck /> Profile validated
                            </h3>
                            {["Income", "Credit score", "Liabilities"].map(
                              (v, j) => (
                                <div key={v}>
                                  {v}
                                  <i style={{ width: [85, 72, 32][j] + "%" }} />
                                </div>
                              ),
                            )}
                          </>
                        ) : (
                          <>
                            {["Project assets", "Documents", "Report.pdf"].map(
                              (v, j) => (
                                <div className="row" key={v}>
                                  {j === 2 ? <FileText /> : <Folder />}
                                  {v}
                                  <small>
                                    {["Private", "Shared", "Read only"][j]}
                                  </small>
                                </div>
                              ),
                            )}
                          </>
                        )}
                      </div>
                      <small>Illustrative preview</small>
                    </div>
                  )}
                  <div className="brief">
                    <small>
                      {i === 2
                        ? "Power grid monitoring · Interactive demo"
                        : a.category + " · " + a.date}
                    </small>
                    <h3>{a.title}</h3>
                    <p>{a.summary}</p>
                    {i === 2 && (
                      <div className="bench">
                        <div>
                          <strong>5,000</strong>messages accepted
                        </div>
                        <div>
                          <strong>55–68 s</strong>p95 time to ticket
                        </div>
                        <small>Local burst and outage tests</small>
                      </div>
                    )}
                    <div className="tags">
                      {a.stack.split(", ").map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="buttons">
                      <button className="btn" onClick={() => show(i)}>
                        Read case study
                      </button>
                      {i !== 1 && (
                        <a href={p.github + "/" + a.repo}>
                          GitHub <ArrowUpRight size={15} />
                        </a>
                      )}
                      {i === 2 && (
                        <a href="https://kspdb-frontend-g6hk.onrender.com/">
                          Live demo <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section id="Experience">
          <label>Experience</label>
          <h2>Hirenema</h2>
          <div className="panel split">
            <div>
              <Model name="server" />
              <h3>Software Engineer Intern</h3>
              <p>AI-powered recruitment platform</p>
              <small>Jun – Sep 2025</small>
            </div>
            <div>
              <p>
                I optimized AWS infrastructure to reduce resource usage by{" "}
                <strong>20%</strong>. Automating deployments and monitoring cut
                manual effort by <strong>40%</strong>.
              </p>
              <p>
                I also integrated backend services with the cloud and helped
                connect code execution results to automated grading and
                reporting.
              </p>
            </div>
          </div>
        </section>
        <section id="About">
          <label>Background</label>
          <h2>About me</h2>
          <div className="split">
            <div>
              <p>
                I’m Ankit, a computer science student at Lovely Professional
                University. I like tracing what happens after someone clicks a
                button, from the first API request to the database and cloud
                services behind it.
              </p>
              <p>
                At Hirenema, I worked on the infrastructure behind a recruitment
                platform. My own projects explore file permissions, financial
                validation and automated deployments.
              </p>
            </div>
            <div className="aboutProfile">
              <img
                className="portrait"
                src="/ankit-kishor.jpg"
                alt="Ankit Kishor"
                width="460"
                height="460"
              />
              <div className="panel">
                <GraduationCap />
                <h3>Lovely Professional University</h3>
                <p>B.Tech in Computer Science and Engineering</p>
                <small>Aug 2023 – Present · Phagwara, Punjab</small>
              </div>
            </div>
          </div>
        </section>
        <section id="Skills">
          <label>Tech stack</label>
          <h2>Technical skills</h2>
          <div className="cards">
            {skills.map(([k, v], i) => {
              return (
                <div className="panel" key={k}>
                  <Model
                    name={
                      [
                        "code",
                        "browser",
                        "server",
                        "sky",
                        "database",
                        "layers",
                      ][i]
                    }
                  />
                  <h3>{k}</h3>
                  <p>{v}</p>
                </div>
              );
            })}
          </div>
          <Activity />
        </section>
        <section id="Achievements">
          <label>Recognition</label>
          <h2>Awards & certifications</h2>
          <div className="cards">
            {["3rd place", "200+ problems", "Open source"].map((s, i) => {
              return (
                <div className="panel" key={s}>
                  <Model name={["trophy", "code", "branch"][i]} />
                  <h3>{s}</h3>
                  <p>
                    {
                      [
                        "CipherThon 2.0 · Cipher School, April 2025",
                        "Solved across LeetCode and GeeksforGeeks",
                        "GitHub pull requests and bug fixes",
                      ][i]
                    }
                  </p>
                </div>
              );
            })}
          </div>
          {certs.map(([k, v, d, id]) => (
            <a
              className="row"
              key={k}
              href={"https://drive.google.com/file/d/" + id + "/view"}
            >
              <span>
                {k}
                <small>
                  {v} · {d}
                </small>
              </span>
              <b>Certificate</b>
            </a>
          ))}
        </section>
        <section id="Contact">
          <label>Contact</label>
          <h2>Let’s talk.</h2>
          <div className="split">
            <div>
              <Model name="mail" />
              <p>
                I’m interested in software engineering, backend, cloud and
                DevOps roles. Get in touch about a project or opportunity.
              </p>
              <div className="actions">
                <a href={"mailto:" + p.email}>{p.email}</a>
                <button
                  aria-label="Copy email"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(p.email);
                      msg("Copied");
                    } catch {
                      msg("Select the address to copy it");
                    }
                    setTimeout(() => msg(""), 2500);
                  }}
                >
                  <Copy size={17} />
                </button>
              </div>
              <small role="status">{copy}</small>
              <Social />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                location.href =
                  "mailto:" +
                  p.email +
                  "?subject=" +
                  encodeURIComponent(
                    "Portfolio message from " + f.get("name"),
                  ) +
                  "&body=" +
                  encodeURIComponent(
                    f.get("message") +
                      "\n\n" +
                      f.get("name") +
                      " · " +
                      f.get("email"),
                  );
              }}
            >
              <input
                required
                name="name"
                aria-label="Name"
                placeholder="Your name"
              />
              <input
                required
                name="email"
                type="email"
                aria-label="Email"
                placeholder="Your email"
              />
              <textarea
                required
                name="message"
                aria-label="Message"
                placeholder="Your message"
                rows={4}
              />
              <button className="btn primary">
                <Mail size={18} />
                Open email draft
              </button>
            </form>
          </div>
        </section>
        <footer>
          <a href="#Home" className="brand">
            <img src="/ak.svg" alt="" width="34" />
            Back to top
          </a>
          <small>
            © {new Date().getFullYear()} · Designed & built by Ankit Kishor
          </small>
          <button onClick={() => show(-1)}>
            <Search size={16} /> Ctrl K
          </button>
        </footer>
      </main>
      <dialog
        ref={dialog}
        aria-label={item?.title || "Quick navigation"}
        onClose={() => show(-2)}
        onClick={(e) => {
          if (e.target === dialog.current) {
            const rect = dialog.current.getBoundingClientRect();
            if (
              e.clientX < rect.left ||
              e.clientX > rect.right ||
              e.clientY < rect.top ||
              e.clientY > rect.bottom
            )
              show(-2);
          }
        }}
      >
        <button className="close" onClick={() => show(-2)} aria-label="Close">
          <X />
        </button>
        {item ? (
          <>
            <label>{item.category}</label>
            <h3>{item.title}</h3>
            {[item.problem, item.approach, item.impact].map((v, i) => (
              <p key={i}>
                <strong>{["Problem", "Approach", "Outcome"][i]}</strong>
                <br />
                {v}
              </p>
            ))}
            {modal === 1 ? (
              <a
                className="accent"
                href={
                  "mailto:" + p.email + "?subject=Cloud%20storage%20walkthrough"
                }
              >
                Request a walkthrough
              </a>
            ) : (
              <a className="accent" href={p.github + "/" + item.repo}>
                View source on GitHub <ArrowUpRight size={16} />
              </a>
            )}
          </>
        ) : (
          <>
            <h3>Quick navigation</h3>
            <input
              aria-label="Find section"
              placeholder="Find a section"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {links
              .filter((l) => l.toLowerCase().includes(query.toLowerCase()))
              .map((l) => (
                <a
                  className="row"
                  key={l}
                  href={"#" + l}
                  onClick={() => show(-2)}
                >
                  {l}
                </a>
              ))}
          </>
        )}
      </dialog>
    </div>
  );
}
