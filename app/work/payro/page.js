import { CaseStudyNavigation, NextCaseStudy } from "../../../components/CaseStudyNavigation";
import SiteHeader from "../../../components/SiteHeader";

const RESUME_URL = "/JeremyRiveraResume.pdf";

const processImages = [
  {
    src: "/images/payro/goals-and-challenges.png",
    alt: "Payro project goals and challenges organized on sticky notes",
    caption: "Framing the product goals and constraints before defining the experience.",
  },
  {
    src: "/images/payro/competitive-research.png",
    alt: "Competitive research board for payroll and lending products",
    caption: "A focused review of adjacent payroll and lending experiences.",
  },
  {
    src: "/images/payro/early-sketches.png",
    alt: "Early Payro application and dashboard sketches",
    caption: "Early sketches explored the application, account, and funding workflows.",
  },
  {
    src: "/images/payro/onboarding-user-flow.png",
    alt: "Payro onboarding user flow diagram",
    caption: "The end-to-end onboarding flow balanced necessary financial steps with a clear sense of progress.",
  },
];

const productImages = [
  {
    src: "/images/payro/focused-signup.jpeg",
    alt: "Payro focused signup experience across verification steps",
    title: "Focused signup",
  },
  {
    src: "/images/payro/frictionless-underwriting.jpeg",
    alt: "Payro underwriting experience shown on desktop and mobile",
    title: "Payroll and ownership details",
  },
  {
    src: "/images/payro/white-glove-onboarding.jpeg",
    alt: "Payro onboarding and account setup screens",
    title: "Setting up an account",
  },
  {
    src: "/images/payro/clean-dashboard.jpeg",
    alt: "Payro dashboard showing funding and payroll information",
    title: "Payroll and funding at a glance",
  },
];

export const metadata = {
  alternates: { canonical: "/work/payro" },
  title: "Payro Finance Case Study",
  description: "Designing a clear, scalable payroll financing experience for small-business owners.",
};

export default function PayroCaseStudy() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader resumeUrl={RESUME_URL} navBase="/" />

      <main id="main" className="case-study-page">
        <section className="case-hero shell" id="top">
          <a className="case-back" href="/#work">← Back to selected work</a>
          <p className="eyebrow">Payro Finance / Financial SaaS</p>
          <h1>Applying for funding before payroll is due.</h1>
          <p className="case-lede">
            I designed Payro’s customer portal for small-business owners. I mapped how they apply for funding, verify their business, and manage payroll financing after approval.
          </p>
          <div className="case-meta" aria-label="Project details">
            <div><span>Role</span><strong>UX research and product design</strong></div>
            <div><span>Scope</span><strong>Onboarding, underwriting, dashboard</strong></div>
            <div><span>Deliverable</span><strong>Responsive UI and design system</strong></div>
          </div>
          <CaseStudyNavigation sections={[
            ["context", "Context"],
            ["research", "Research"],
            ["product-experience", "Product experience"],
            ["design-system", "Design system"],
          ]} />
        </section>

        <figure className="case-hero-image shell">
          <img src="/images/payro/payro-dashboard-hero.jpeg" alt="Payro payroll financing dashboard interface" />
        </figure>

        <section id="context" className="case-section shell">
          <div className="case-section-heading">
            <p className="eyebrow">01 / Context</p>
            <h2>What does an owner need before payday?</h2>
          </div>
          <div className="case-section-copy">
            <p>
              A business owner needs to cover payroll. Payro needs information about the business before it can offer financing. I had to decide how much to ask for at signup and what could wait.
            </p>
            <p>
              I studied the company&apos;s operations and shaped them into a custom web application,
              connecting application, verification, funding, and account management in one coherent journey.
            </p>
          </div>
        </section>

        <section id="research" className="case-section shell case-process-section">
          <div className="case-section-heading">
            <p className="eyebrow">02 / Research and structure</p>
            <h2>Where should verification happen?</h2>
          </div>
          <div className="case-section-copy">
            <p>
              I reviewed other lending products, then sketched the steps on paper. The sketches separate the first application from questions about monthly expenses, bank statement uploads, and business verification. I mapped those steps before designing the screens.
            </p>
          </div>
          <div className="case-process-grid">
            {processImages.map((image) => (
              <figure className="case-figure" key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="product-experience" className="case-product-section">
          <div className="shell">
            <div className="case-section-heading">
              <p className="eyebrow">03 / Product experience</p>
              <h2>From signup to the first funding request.</h2>
            </div>
            <p className="case-product-intro">
              The final experience breaks the financing journey into focused moments, gives customers
              clear feedback, and keeps the most important payroll and funding information visible.
            </p>
            <div className="case-product-grid">
              {productImages.map((image) => (
                <figure className="case-product-card" key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                  <figcaption>{image.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="design-system" className="case-section shell case-system-section">
          <div className="case-section-heading">
            <p className="eyebrow">04 / System and handoff</p>
            <h2>What I handed off to engineering.</h2>
          </div>
          <div className="case-section-copy">
            <p>
              I built a Figma design system that gave engineering reusable
              components, states, and visual patterns for implementing and extending the product.
            </p>
          </div>
          <figure className="case-figure case-system-image">
            <img src="/images/payro/design-system.jpeg" alt="Payro design system components and interface patterns" loading="lazy" />
            <figcaption>Reusable interface patterns supporting a consistent, scalable implementation.</figcaption>
          </figure>
        </section>

        <NextCaseStudy
          href="/work/villages"
          company="The Villages"
          title="Compare homes without losing the map."
        />
      </main>

      <footer className="site-footer shell">
        <span>Jeremy Rivera / Product Designer</span>
      </footer>
    </>
  );
}
