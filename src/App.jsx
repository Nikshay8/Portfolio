import { useEffect, useRef, useState } from "react";
import "./App.css";

// ---------- Edit your content here ----------
const me = {
  email: "singhnikshay888@gmail.com",
  github: "https://github.com/Nikshay8",
  linkedin: "https://linkedin.com/in/nikshay-singh-b4425522a",
  resume: "/Nikshay_Singh_Resume_2026.pdf", // put the PDF inside /public
  photo: "/me.jpeg", // your profile photo inside /public
};

const navLinks = ["About", "Projects", "Skills", "Experience", "Contact"];

const projects = [
  {
    name: "CodeLoop",
    desc: "DSA progress and revision tracker for NeetCode 150, Blind 75 and Striver's A2Z, with spaced-repetition reminders.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Nikshay8/CodeLoop",
    demo: "", // TODO: paste CodeLoop live demo link (leave empty to hide the button)
    img: "/codeloop.png",
  },
  {
    name: "Medicare",
    desc: "Medicine adherence tracker that alerts caregivers when doses are missed.",
    tags: ["Django", "MySQL", "Playwright", "Gemini API"],
    github: "https://github.com/Nikshay8/Medicare-Smart-Medicine-Tracker-Adherence",
    demo: "",
    img: "/medicare.png",
  },
  {
    name: "Citizen's Voice",
    desc: "Desktop app where citizens report public issues and admins act on them.",
    tags: ["Java", "Swing", "JDBC", "MySQL"],
    github: "https://github.com/Nikshay8/Citizens-Voice-A-Public-Complaint-Reporter",
    demo: "",
    img: "/citizens-voice.png",
  },
];

const skills = [
  ["Languages", [["Java", "openjdk"], ["Python", "python"], ["JavaScript", "javascript"], ["C", "c"]]],
  ["Web", [["React", "react"], ["Node.js", "nodedotjs"], ["Express", "express"], ["Django", "django"], ["HTML5", "html5"], ["CSS3", "css3"]]],
  ["Databases", [["MySQL", "mysql"], ["MongoDB", "mongodb"]]],
  ["Testing & tools", [["Playwright", "playwright"], ["Pytest", "pytest"], ["Git", "git"], ["GitHub", "github"], ["NetBeans", "apachenetbeanside"]]],
];
const core = ["Data Structures", "OOP", "DBMS", "Operating Systems", "Computer Networks", "REST APIs"];

const experience = {
  role: "Software Engineer Intern",
  org: "Sharda Containers Pvt. Ltd., Noida",
  when: "June 2026 – August 2026",
  points: [
    "Built backend features in Python and Django: database models, CRUD operations and REST APIs.",
    "Implemented product management and customer enquiry features with form validation.",
    "Wrote automated website tests with Playwright and Pytest to verify functionality and find bugs.",
  ],
};

const education = [
  ["Master of Computer Applications", "Guru Gobind Singh Indraprastha University", "2025 – 2027 · CGPA 9.22"],
  ["Bachelor of Arts (Hons.) Economics", "Delhi Technological University", "2021 – 2024 · CGPA 8.23"],
];

const leadership = [
  ["Vice Chair", "IEEE Computer Society Chapter", "2025 – 26", "/ieee.jpg"],
  ["Design Head", "Ecotech Society", "Undergraduate years", "/ecotech.jpg"],
  ["Volunteer", "Parivartan – The Change (NGO)", "Since 2023", "/parivartan.jpg"],
];

const logo = (slug) => `https://cdn.simpleicons.org/${slug}`;
const hide = (e) => { e.currentTarget.style.display = "none"; };

// ---------- Pieces ----------
// Shows your image if the file exists, otherwise a dashed placeholder with the file name.
// fit="contain" shows the whole image (no cropping). round makes it a circle.
function Slot({ src, label, ratio = "16 / 10", fit = "cover", round = false }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`slot grid${round ? " round" : ""}`} style={{ aspectRatio: ratio }}>
      {ok ? (
        <img src={src} alt={label} style={{ objectFit: fit }} onError={() => setOk(false)} />
      ) : (
        <div className="ph"><b>+</b><span>{label}</span><small>public{src}</small></div>
      )}
    </div>
  );
}

function Section({ id, num, title, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { ref.current.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.05 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id={id} ref={ref} className="section">
      <p className="label">{num} / {title}</p>
      {children}
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; }
  });
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(me.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="Home">N<span>.</span></a>
          <nav className={menu ? "open" : ""} aria-label="Sections">
            {navLinks.map((s) => (
              <a key={s} href={`#${s.toLowerCase()}`} onClick={() => setMenu(false)}>{s}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-cta" href={me.resume} download>Resume ↓</a>
            <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle light and dark theme">
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <button className="icon-btn burger" onClick={() => setMenu(!menu)} aria-label="Open menu" aria-expanded={menu}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        {/* Hero */}
        <section className="hero">
          <div className="hero-text">
            <p className="label">Full-stack developer / Backend / Test automation</p>
            <h1>Nikshay <em>Singh</em></h1>
            <p className="intro">I build web and desktop apps end to end: REST APIs, databases, clean interfaces and the automated tests that keep them reliable.</p>
            <p className="status"><i /> Open to internships and full-time roles</p>
            <div className="actions">
              <a className="btn primary" href="#projects">Explore my work ↓</a>
              <a className="btn" href={me.resume} download>Resume</a>
              <a className="btn" href="#contact">Contact me</a>
            </div>
          </div>
          <div className="avatar">
            <Slot src={me.photo} label="Your photo" ratio="1 / 1" round />
          </div>
        </section>

        {/* About */}
        <Section id="about" num="01" title="About">
          <h2>Backend first, tested always.</h2>
          <p className="about-text">
            I'm an MCA student who enjoys backend work: designing APIs, modelling data and writing tests. My background in Economics taught me to think in trade-offs, and I bring that to every project I build with Django, the MERN stack and Java.
          </p>
        </Section>

        {/* Projects */}
        <Section id="projects" num="02" title="Projects">
          <h2>Things I've built.</h2>
          <div className="projects">
            {projects.map((p, i) => (
              <article className="project" key={p.name}>
                <Slot src={p.img} label={`${p.name} screenshot`} ratio="16 / 9" fit="contain" />
                <div className="project-body">
                  <p className="label">Project 0{i + 1}</p>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.desc}</p>
                  <p className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</p>
                  <p className="links">
                    <a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                    {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" num="03" title="Skills">
          <h2>What I use, and for what.</h2>
          <div className="grid-4">
            {skills.map(([group, items]) => (
              <div className="card skills-card" key={group}>
                <p className="label">{group}</p>
                {items.map(([name, slug]) => (
                  <div className="skill" key={name}>
                    <span className="logo"><img src={logo(slug)} alt="" loading="lazy" onError={hide} /></span>
                    {name}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="tags core">{core.map((c) => <span key={c}>{c}</span>)}</p>
        </Section>

        {/* Experience */}
        <Section id="experience" num="04" title="Experience">
          <h2>Where I've worked.</h2>
          <div className="card exp">
            <div>
              <h3>{experience.role}</h3>
              <p className="muted">{experience.org}</p>
              <p className="when">{experience.when}</p>
            </div>
            <ul>{experience.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </Section>

        {/* Education */}
        <Section id="education" num="05" title="Education">
          <div className="grid-2">
            {education.map(([degree, school, meta]) => (
              <div className="card" key={degree}>
                <h3>{degree}</h3>
                <p className="muted">{school}</p>
                <p className="when">{meta}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Leadership */}
        <Section id="leadership" num="06" title="Beyond code">
          <div className="grid-3">
            {leadership.map(([role, org, when, img]) => (
              <div className="card lead" key={role}>
                <Slot src={img} label={org} ratio="4 / 3" />
                <h3>{role}</h3>
                <p className="muted">{org}</p>
                <p className="when">{when}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" num="07" title="Contact">
          <h2>Let's build something together.</h2>
          <div className="actions">
            <a className="btn primary" href={`mailto:${me.email}`}>{me.email}</a>
            <button className="btn" onClick={copyEmail}>{copied ? "Copied ✓" : "Copy email"}</button>
            <a className="btn" href={me.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="btn" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </Section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} Nikshay Singh</footer>
    </>
  );
}