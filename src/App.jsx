import { useState } from "react";
import "./App.css";

const skillGroups = [
  {
    title: "Programming",
    number: "01",
    skills: ["Java", "JavaScript", "SQL"],
  },
  {
    title: "Java & backend",
    number: "02",
    skills: [
      "Core Java",
      "Object-oriented programming",
      "Collections",
      "Exception handling",
      "String handling",
      "REST API fundamentals",
    ],
  },
  {
    title: "Frontend",
    number: "03",
    skills: ["HTML5", "CSS3", "Bootstrap", "React", "JSX", "Responsive design"],
  },
  {
    title: "Database & tools",
    number: "04",
    skills: ["MySQL", "SQL queries", "CRUD", "Git", "GitHub", "VS Code", "MySQL Workbench"],
  },
  {
    title: "Analytics",
    number: "05",
    skills: ["Power BI", "Excel", "Data cleaning", "Data visualization"],
  },
  {
    title: "Foundations",
    number: "06",
    skills: ["Data structures", "Problem solving", "Debugging"],
  },
];

const projects = [
  {
    number: "01",
    category: "Frontend development",
    title: "Car rental website",
    description:
      "A responsive car rental experience for browsing available vehicles and rental information, with a direct WhatsApp enquiry flow.",
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "Git"],
    mark: "CR",
    className: "project-card--coral",
    url: "https://github.com/Abinayaa-026/CarRentals_Projects",
  },
  {
    number: "02",
    category: "Core Java",
    title: "Car rental & fleet management system",
    description:
      "A console application for managing vehicles, customers, bookings and fleet operations with pricing updates, availability tracking and rental cost calculation.",
    stack: ["Java", "OOP", "ArrayList", "Collections", "Exception handling"],
    mark: "FM",
    className: "project-card--lime",
    url: "https://github.com/Abinayaa-026?tab=repositories",
  },
  {
    number: "03",
    category: "Data analytics",
    title: "Lifestyle & sleep pattern dashboard",
    description:
      "An interactive Power BI dashboard exploring lifestyle habits, sleep duration and quality, supported by prepared data and clear KPIs.",
    stack: ["Power BI", "SQL", "Excel", "Data cleaning"],
    mark: "LS",
    className: "project-card--blue",
    url: "https://github.com/Abinayaa-026?tab=repositories",
  },
];

const experience = [
  {
    date: "JUL 2026 — PRESENT",
    title: "Java Full Stack Developer Training",
    organization: "Credo Systemz",
    location: "Velachery, Chennai",
    description:
      "Building skills across frontend development and Java fundamentals, with current focus on Spring Boot and backend application development.",
    details: [
      "Completed HTML, CSS, Bootstrap, JavaScript and React fundamentals",
      "Practising Core Java, OOP, collections and exception handling",
      "Learning SQL, MySQL database design and Spring Boot",
    ],
    current: true,
  },
  {
    date: "SEP 2025 — OCT 2025",
    title: "Data Analytics Intern",
    organization: "DVein Innovations Pvt. Ltd.",
    location: "Chennai",
    description:
      "Worked with lifestyle and sleep-related datasets to prepare data and develop an interactive dashboard.",
    details: [
      "Cleaned and prepared data using SQL and Excel",
      "Built a Lifestyle and Sleep Pattern Dashboard in Power BI",
      "Created KPIs, charts and interactive slicers to explore trends",
    ],
    current: false,
  },
];

const education = [
  {
    qualification: "B.E. Computer Science Engineering",
    detail: "Honours in Artificial Intelligence & Machine Learning",
    institution: "Jeppiaar Engineering College",
    result: "8.6 CGPA",
  },
  {
    qualification: "Higher Secondary · Class 12",
    detail: "",
    institution: "St. Antony's Higher Secondary School",
    result: "88%",
  },
  {
    qualification: "Secondary · Class 10",
    detail: "",
    institution: "St. Antony's Higher Secondary School",
    result: "85%",
  },
];

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h10m-4-4 4 4-4 4" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <div className="section-heading__aside">{children}</div>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Abinaya, home">
          a<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Journey</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">ENTRY-LEVEL JAVA FULL STACK DEVELOPER</p>
            <h1>
              Building a solid
              <br />
              foundation in <span>Java.</span>
            </h1>
            <p className="hero__intro">
              I&apos;m Abinaya, an aspiring Java full stack developer who enjoys turning
              thoughtful ideas into useful, responsive web experiences.
            </p>
            <div className="hero__actions">
              <a className="button button--dark" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="text-link" href="mailto:abinayamcse2026@gmail.com">
                Get in touch <ArrowIcon diagonal />
              </a>
            </div>
            <div className="hero__location">
              <span className="location-pin" aria-hidden="true">⌖</span>
              Chennai, Tamil Nadu, India
            </div>
          </div>
          <div className="hero-art" aria-label="Java developer, always learning">
            <div className="hero-art__orbit hero-art__orbit--one" />
            <div className="hero-art__orbit hero-art__orbit--two" />
            <div className="hero-art__sun" />
            <div className="hero-art__code">
              <span className="code-line"><i>01</i> <b>class</b> Developer {"{"}</span>
              <span className="code-line"><i>02</i> &nbsp;String <em>name</em> =</span>
              <span className="code-line code-line--indent"><strong>&quot;Abinaya&quot;</strong>;</span>
              <span className="code-line"><i>03</i> &nbsp;String <em>focus</em> =</span>
              <span className="code-line code-line--indent"><strong>&quot;Java + web&quot;</strong>;</span>
              <span className="code-line"><i>04</i> {"}"}</span>
              <span className="code-cursor" />
            </div>
            <div className="hero-art__tag hero-art__tag--java">JAVA</div>
            <div className="hero-art__tag hero-art__tag--learn">ALWAYS LEARNING <span>↗</span></div>
            <div className="hero-art__spark hero-art__spark--one">✳</div>
            <div className="hero-art__spark hero-art__spark--two">✳</div>
          </div>
          <a className="scroll-cue" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
          <div className="hero__index">PORTFOLIO <span>·</span> 2026</div>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <div className="about__label">
            <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
            <div className="about__monogram">A<span>.</span></div>
          </div>
          <div className="about__content">
            <h2>
              Curious by nature.
              <br />
              <span>Developer</span> by choice.
            </h2>
            <p className="about__lead">
              I&apos;m a Computer Science Engineering graduate with Honours in Artificial
              Intelligence and Machine Learning, and a CGPA of 8.6.
            </p>
            <p>
              I have a foundation in Core Java, object-oriented programming, JavaScript
              and SQL, alongside hands-on frontend skills with React, HTML, CSS and
              Bootstrap. I enjoy solving problems, learning how things work and building
              projects that make ideas tangible.
            </p>
            <p>
              Right now, I&apos;m deepening my Java skills and learning Spring Boot as I
              work towards becoming a well-rounded full stack developer.
            </p>
            <div className="about__facts">
              <div><span>BASED IN</span><strong>Chennai, India</strong></div>
              <div><span>EDUCATION</span><strong>B.E. Computer Science</strong></div>
              <div><span>CURRENTLY LEARNING</span><strong>Spring Boot</strong></div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <SectionHeading eyebrow="02 / WHAT I WORK WITH" title="Skills in progress.">
            <p>A growing toolkit, built one project and one problem at a time.</p>
          </SectionHeading>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.number}>
                <div className="skill-group__top">
                  <span>{group.number}</span>
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="learning-note">
            <span className="learning-note__icon" aria-hidden="true">↗</span>
            <p><strong>Currently learning</strong><span>Spring Boot & backend application development</span></p>
            <span className="learning-note__status"><i /> IN PROGRESS</span>
          </div>
        </section>

        <section className="projects section-wrap section-pad" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Learning by building.">
            <p>A couple of projects that brought my skills together.</p>
          </SectionHeading>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.className}`} key={project.number}>
                <div className="project-card__visual">
                  <div className="project-card__topline">
                    <span>{project.category}</span>
                    <span>{project.number}</span>
                  </div>
                  <div className="project-art" aria-hidden="true">
                    {project.number === "01" ? (
                      <>
                        <div className="car-window" />
                        <div className="car-body"><span /><i /><i /></div>
                        <div className="road-line" />
                        <div className="project-art__badge">DRIVE YOUR WAY</div>
                      </>
                    ) : project.number === "02" ? (
                      <>
                        <div className="java-terminal">
                          <div className="java-terminal__top"><i /><i /><i /></div>
                          <span><b>fleet</b>.registerVehicle();</span>
                          <span><b>booking</b>.calculateCost();</span>
                          <span><b>vehicle</b>.updateAvailability();</span>
                          <span className="java-terminal__prompt">$ <i /></span>
                        </div>
                        <div className="project-art__badge">FLEET CONTROL</div>
                      </>
                    ) : (
                      <>
                        <div className="chart-card">
                          <span className="chart-card__label">SLEEP QUALITY</span>
                          <strong>Good <small>↗</small></strong>
                          <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
                        </div>
                        <div className="chart-orbit chart-orbit--one" />
                        <div className="chart-orbit chart-orbit--two" />
                        <span className="chart-spark">✳</span>
                      </>
                    )}
                    <span className="project-card__mark">{project.mark}</span>
                  </div>
                </div>
                <div className="project-card__body">
                  <div className="project-card__title-row">
                    <h3>{project.title}</h3>
                    <span className="project-card__arrow" aria-hidden="true"><ArrowIcon diagonal /></span>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-card__stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <a
                    className="project-card__link"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View repository for ${project.title}`}
                  >
                    View repository <ArrowIcon diagonal />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="projects-note">
            Project repositories will be linked directly here as they&apos;re published.
          </p>
        </section>

        <section className="experience section-wrap section-pad" id="experience">
          <SectionHeading eyebrow="04 / THE JOURNEY SO FAR" title="Experience & training." />
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.title}>
                <div className="timeline-item__date">
                  <span className={item.current ? "current-label" : ""}>
                    {item.current && <i />} {item.date}
                  </span>
                </div>
                <div className="timeline-item__content">
                  <h3>{item.title}</h3>
                  <p className="timeline-item__organization">{item.organization} <span>·</span> {item.location}</p>
                  <p className="timeline-item__description">{item.description}</p>
                  <ul>
                    {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education section-wrap section-pad" id="education">
          <div className="education__heading">
            <SectionHeading eyebrow="05 / THE FOUNDATION" title="Education." />
            <div className="education__honours">
              <span>HONOURS SPECIALIZATION</span>
              <strong>Artificial Intelligence<br />& Machine Learning</strong>
            </div>
          </div>
          <div className="education-list">
            {education.map((item, index) => (
              <article className="education-row" key={item.qualification}>
                <span className="education-row__index">0{index + 1}</span>
                <div>
                  <h3>{item.qualification}</h3>
                  {item.detail && <p>{item.detail}</p>}
                  <span className="education-row__school">{item.institution}</span>
                </div>
                <strong className="education-row__result">{item.result}</strong>
              </article>
            ))}
          </div>
          <div className="certification">
            <span className="certification__icon" aria-hidden="true">✳</span>
            <div>
              <span className="eyebrow">PRACTICAL EXPERIENCE</span>
              <h3>Data Analytics Intern</h3>
              <p>DVein Innovations Pvt. Ltd. <span>·</span> September – October 2025</p>
            </div>
            <span className="certification__type">INTERNSHIP</span>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact__topline">
            <p className="eyebrow">06 / WHAT&apos;S NEXT?</p>
            <span>HAVE A ROLE OR PROJECT IN MIND?</span>
          </div>
          <h2>Let&apos;s make<br /><span>something</span> matter.</h2>
          <a className="contact__email" href="mailto:abinayamcse2026@gmail.com">
            abinayamcse2026@gmail.com <ArrowIcon diagonal />
          </a>
          <div className="contact__details">
            <a href="tel:+919342806078">+91 93428 06078</a>
            <a href="https://github.com/Abinayaa-026" target="_blank" rel="noreferrer">
              GitHub <ArrowIcon diagonal />
            </a>
            <a href="https://linkedin.com/in/abinaya-mahendiran-452662264" target="_blank" rel="noreferrer">
              LinkedIn <ArrowIcon diagonal />
            </a>
            <span>Chennai, Tamil Nadu, India</span>
          </div>
          <div className="contact__decoration" aria-hidden="true">A<span>.</span></div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark wordmark--footer" href="#home" aria-label="Back to top">a<span>.</span></a>
        <p>Designed & built with intention.</p>
        <span>© {new Date().getFullYear()} Abinaya M</span>
      </footer>
    </>
  );
}

export default App;
