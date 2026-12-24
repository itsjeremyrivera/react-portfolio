import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import ParallaxController from "../components/ParallaxController";
import AgentWorkflow from "../components/AgentWorkflow";
import styles from "./home.module.css";
import KioskPreview from "../components/KioskPreview";

const RESUME_URL = "/JeremyRiveraResume.pdf";

const projects = [
  {
    number: "01",
    company: "The Villages",
    type: "Cross-platform product design",
    date: "2025 to Present",
    title: "How do you compare homes without losing your place on the map?",
    tags: ["Product design", "Angular", "Micro-frontend", "Responsive UI"],
    image: "/images/villages/homefinder-filters.png",
    width: 1440,
    height: 1000,
    role: "Product design + Angular implementation",
    contribution: "I designed the filters and listing details, then helped build the Angular interface shared by the website and mobile apps.",
    mediaClass: "villages-project-media",
    href: "/work/villages",
  },
  {
    number: "02",
    company: "Parcel Pending by Quadient",
    type: "Smart locker product design",
    date: "2022 to 2023",
    title: "Picking up a parcel with a six-digit code or a barcode.",
    tags: ["Product design", "Kiosk UI", "Localization", "Interaction design"],
    image: "/images/parcel-pending/parcel-pending-overview.svg",
    width: 1200,
    height: 800,
    role: "Product design + kiosk interaction",
    contribution: "I kept the keypad, help, and Enter button in the same place as residents switched between English and Spanish.",
    mediaClass: "parcel-project-media",
    href: "/work/parcel-pending",
  },
  {
    number: "03",
    company: "Switch by Quadient",
    type: "SaaS product design",
    date: "2022 to 2023",
    title: "Catching address errors before a letter goes to print.",
    tags: ["Product design", "UX/UI", "SaaS", "Design systems"],
    image: "/images/switch/switch-mail-overview.png",
    width: 703,
    height: 403,
    role: "Product design + UI systems",
    contribution: "I designed the steps from contact import to delivery tracking, including USPS address checks before customers pay.",
    mediaClass: "switch-project-media",
    href: "/work/switch",
  },
  {
    number: "04",
    company: "Payro Finance",
    type: "Financial SaaS",
    date: "Independent",
    title: "What does a small business need to apply for payroll funding?",
    tags: ["Design systems", "SaaS", "Responsive UI"],
    imageNote: "Payro dashboard and design system imagery",
    image: "/images/payro/payro-dashboard-hero.jpeg",
    width: 1600,
    height: 1433,
    role: "UX research + product design",
    contribution: "I sketched the application, mapped where verification fits, and built a Figma component library for the customer portal.",
    href: "/work/payro",
  },
];

function ContactIcon({ type }) {
  if (type === "linkedin") {
    return (
      <svg className="contact-icon linkedin-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.41a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.04H3.54V8.98H7.1v11.47Z" />
      </svg>
    );
  }

  const paths = {
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    resume: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
  };

  return <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

function ProjectPlaceholder({ project, featured }) {
  if (project.company === "Parcel Pending by Quadient") {
    return <div className="project-product-stage parcel-preview-stage"><div className="project-kiosk"><KioskPreview /></div><span className="project-preview-label">Kiosk interaction / English + Español</span></div>;
  }
  if (project.company === "The Villages") {
    return <div className="project-product-stage villages-preview-stage"><div className="project-browser"><div className="project-browser-bar">Homefinder / The Villages</div><Image src={project.image} alt="Homefinder filters open next to the list of homes" width={1440} height={1000} sizes="(max-width: 900px) 90vw, 620px" /></div><span className="project-preview-label">Filtering homes by price, size and location</span></div>;
  }
  if (project.image) {
    const mediaClasses = [
      featured ? "project-media featured-visual" : "project-media",
      project.mediaClass,
    ].filter(Boolean).join(" ");

    return (
      <div className={mediaClasses}>
        <div className="project-media-motion parallax-layer parallax-media-layer" data-parallax data-parallax-speed="24" data-parallax-x="6">
          <Image
            src={project.image}
            alt={`${project.company} product interface overview`}
            width={project.width}
            height={project.height}
            sizes="(max-width: 900px) calc(100vw - 64px), (max-width: 1268px) 52vw, 660px"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={featured ? "project-placeholder featured-visual" : "project-placeholder"} role="img" aria-label={`${project.company} project image placeholder`}>
      <div className="project-placeholder-motion parallax-layer parallax-media-layer" data-parallax data-parallax-speed="24" data-parallax-x="6">
        <div className="placeholder-window" aria-hidden="true">
          <div className="placeholder-toolbar"><i /><i /><i /><span /></div>
          <div className="placeholder-canvas">
            <div className="placeholder-sidebar" />
            <div className="placeholder-content">
              <span className="placeholder-line line-short" />
              <span className="placeholder-line line-wide" />
              <div className="placeholder-panels"><span /><span /></div>
              <span className="placeholder-line line-medium" />
            </div>
          </div>
        </div>
        <div className="placeholder-label">
          <span>Image placeholder</span>
          <strong>{project.company}</strong>
          <small>{project.imageNote}</small>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card motion-card parallax-layer parallax-copy-layer ${featured ? "featured" : ""}`} data-parallax data-parallax-speed="0" data-parallax-reveal="0">
      <ProjectPlaceholder project={project} featured={featured} />
      <div className="project-copy">
        <div className="project-meta">
          <span>{project.number}</span>
          <span>{project.type}</span>
          <span>{project.date}</span>
        </div>
        <h3>{project.company}</h3>
        <p className="project-title">{project.title}</p>
        <div className="project-contribution">
          <p className="project-role"><span>My role</span>{project.role}</p>
          <p>{project.contribution}</p>
        </div>
        <div className="tag-row">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="project-footer">
          {project.href ? (
            <a className="case-study-button case-study-link" href={project.href} aria-label={`View ${project.company} case study`}>View case study <span aria-hidden="true">→</span></a>
          ) : (
            <button className="case-study-button" type="button" disabled>Case study coming soon</button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader resumeUrl={RESUME_URL} />
      <ParallaxController />

      <main id="main">
        <section className={`shell ${styles.intro}`} id="top">
          <div>
            <a href="/about" className={styles.identity}>
              <Image src="/images/about/jeremy-travel-portrait.webp" alt="" width={54} height={54} />
              <span>Jeremy Rivera<small>Product designer · Central Florida</small></span>
            </a>
            <h1>I design products<br />and <em>write the code.</em></h1>
            <p className={styles.bio}>
              I’ve spent 6+ years designing software, from parcel locker touchscreens to home search.
              At The Villages, I design Homefinder and help build it in Angular.
            </p>
            <div className={styles.actions}>
              <a className="button primary" href="#work">Selected work <span aria-hidden="true">↓</span></a>
              <a className={styles.more} href="#workflow">My AI workflow <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <a className={styles.showcase} href="/work/villages" aria-label="View the Homefinder case study">
            <div className={styles.devices}>
              <div className={styles.desktop}>
                <div aria-hidden="true"><i /><i /><i /></div>
                <Image src="/images/villages/homefinder-detail.png" alt="Home details open over the search map" width={1440} height={1000} sizes="(max-width: 860px) 82vw, 530px" priority />
              </div>
              <div className={styles.mobile}>
                <Image src="/images/villages/homefinder-mobile.png" alt="Homefinder listings on a phone" width={360} height={1100} sizes="160px" priority />
              </div>
            </div>
            <span className={styles.caption}>Homefinder <span>Web & mobile ↗</span></span>
          </a>
        </section>

        <section className={`shell ${styles.work}`} id="work">
          <div className="section-heading">
            <h2>Selected work</h2>
          </div>
          <ProjectCard project={projects[0]} featured />
          <ProjectCard project={projects[1]} featured />
          <div className="project-grid">
            <ProjectCard project={projects[2]} />
            <ProjectCard project={projects[3]} />
          </div>
        </section>

        <AgentWorkflow />

        <section className={`shell ${styles.about}`} id="about">
          <div className="section-heading">
            <p className="eyebrow">About me</p>
            <h2>It started with my dad’s Macintosh Plus.</h2>
          </div>
          <div className="about-support">
            <p>I grew up in New York City in a family that worked in medicine. As a kid, I’d switch between a virtual knee replacement game and drawing in Paint. Eventually I taught myself to design and code.</p>
            <a className={styles.more} href="/about">More about me <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="section shell contact scroll-scene" id="contact" data-parallax data-parallax-speed="0">
          <div className="hero-status contact-status parallax-layer parallax-copy-layer" data-parallax data-parallax-speed="30"><span /> Available for select product design opportunities</div>
          <div className="contact-grid">
            <h2 className="parallax-layer parallax-copy-layer" data-parallax data-parallax-speed="54" data-parallax-x="-14">Have a role in mind?</h2>
            <div className="contact-copy parallax-layer parallax-copy-layer" data-parallax data-parallax-speed="-34" data-parallax-x="14">
              <p>I’d love to hear what your team is building. I can walk you through a design decision, the prototype, and the code behind it.</p>
              <div className="contact-links">
                <a className="contact-button primary-contact" href="mailto:jeremyrivera23@yahoo.com"><span><ContactIcon type="email" />Email me</span></a>
                <a className="contact-button" href="https://linkedin.com/in/itsjeremyrivera" target="_blank" rel="noreferrer"><span><ContactIcon type="linkedin" />LinkedIn</span></a>
                <a className="contact-button" href={RESUME_URL} target="_blank" rel="noreferrer"><span><ContactIcon type="resume" />Résumé PDF</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer shell">
        <span>Jeremy Rivera / Product Designer</span>
      </footer>
    </>
  );
}
