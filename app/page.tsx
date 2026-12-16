import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import StickyCta from "@/components/StickyCta";
import { site } from "@/lib/site";

const services = [
  {
    name: "Website redesign",
    body: "Your old site becomes a fast, mobile-first site with click-to-call, online booking and clear answers to the questions customers ask before they hire you.",
    examples: [
      "Up to 5 pages, built around how customers find and call you",
      "Online booking or quote requests",
      "Google Business Profile and reviews linked in",
    ],
    detail: "Most sites are ready in 2 to 3 weeks.",
  },
  {
    name: "Business workflow automation",
    body: "The repetitive admin that eats your evenings runs on its own. I connect the tools you already use, like Gmail, Google Sheets, your calendar and your CRM, so information moves between them without copy and paste.",
    examples: [
      "Instant replies to every form, quote request and missed call",
      "New leads logged in one sheet or CRM, with reminders to follow up",
      "Booking confirmations, invoice reminders and review requests sent automatically",
    ],
    detail: "Built with no-code tools or custom code, whichever is cheaper for you to run.",
  },
  {
    name: "AI agents",
    body: "Custom AI agents trained on your services, prices and policies. They handle the conversations and tasks that don't need you, and pass the rest to you with the details already collected.",
    examples: [
      "A website or WhatsApp assistant that answers questions and books jobs 24/7",
      "Lead qualifying: asks the right questions, then sends you only serious enquiries",
      "Email and message drafting in your tone, for you to approve and send",
    ],
    detail: "You decide what each agent can and can't say or do.",
  },
];

const checks = [
  "Can a customer call you in one tap on their phone?",
  "Does the page load in under 3 seconds on mobile data?",
  "Is it obvious which towns or areas you cover?",
  "Can people book or request a quote without calling?",
  "Do your Google reviews show up anywhere on the site?",
  "Would a first-time visitor trust you enough to get in touch?",
];

const steps = [
  {
    name: "Free audit",
    body: "I look at your current site and send you a short, plain-English report with the fixes that matter most.",
  },
  {
    name: "Call and fixed quote",
    body: "We talk for 30 minutes about your business. You get one fixed price in writing. No hourly billing.",
  },
  {
    name: "Design and build",
    body: "You see the design before I build it, and a working preview link before anything goes live.",
  },
  {
    name: "Launch and support",
    body: "I move your domain, set up Google Search Console and stay on hand for fixes after launch.",
  },
];

const faqs = [
  {
    q: "How much does a new website cost?",
    a: "Every project gets a fixed price after a free call, so there are no surprises. The price depends on how many pages you need and whether you want booking or automation added. I'll always tell you the cost before any work starts.",
  },
  {
    q: "Is the audit really free?",
    a: "Yes. You get a written report on your site whether you hire me or not. Plenty of the fixes in it you can make yourself.",
  },
  {
    q: "You're in Bangladesh. Will time zones be a problem?",
    a: "Not in practice. I take calls in your morning or your evening, and I reply to every message within 24 hours. Most of the work happens while you sleep, so you wake up to progress.",
  },
  {
    q: "What can an AI agent actually do for a small business?",
    a: "The most useful ones answer the same questions customers ask every day, collect job details, book appointments and draft replies for you to approve. An agent is trained only on your own information, and anything it isn't sure about goes to you.",
  },
  {
    q: "Is it safe to let AI talk to my customers?",
    a: "You set the rules. The agent only uses the information you approve, it never makes promises about price or timing that you haven't set, and every conversation is logged so you can check it. Most clients start with an agent that drafts and they approve, then let it reply on its own once they trust it.",
  },
  {
    q: "Do I need a new website to get automation or an AI agent?",
    a: "No. Automations and agents work with the site and tools you already have. Many clients start there and redesign the site later.",
  },
  {
    q: "How long does a website take?",
    a: "A typical local business site with up to 5 pages takes 2 to 3 weeks from the day you approve the design.",
  },
  {
    q: "Will I be able to edit the site myself?",
    a: "Yes, if you want to. Or you can send me small changes and I'll handle them.",
  },
  {
    q: "Do I keep my domain and my content?",
    a: "Always. The domain, the site and everything on it belong to you.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="/" className="logo" aria-label="nPaul home">
            n<span>Paul</span>
          </a>
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href="#audit" className="btn btn-primary btn-small">
            Free website audit
          </a>
        </div>
      </header>

      <main id="main">
        <section id="hero" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="kicker">
                Websites, AI agents and workflow automation for local service businesses in the US,
                Canada and the UK
              </p>
              <h1>More bookings from your website. Less admin behind it.</h1>
              <p className="lede">
                I build three things for plumbers, cleaners, clinics, contractors and other local
                businesses:
              </p>
              <ul className="hero-services">
                <li>
                  <strong>Websites</strong> that load fast on any phone and make it easy to call or
                  book you.
                </li>
                <li>
                  <strong>AI agents</strong> that answer customer questions and book jobs 24/7, even
                  while you&apos;re on site.
                </li>
                <li>
                  <strong>Workflow automations</strong> that send the follow-ups, invoice reminders
                  and review requests for you.
                </li>
              </ul>
              <div className="hero-actions">
                <a href="#audit" className="btn btn-primary">
                  Get my free website audit
                </a>
                <a href={site.calendly} className="btn btn-ghost" target="_blank" rel="noopener">
                  Book a 30-min call
                </a>
              </div>
              <p className="hero-trust">
                The audit is free with no obligation. I reply within 24 hours and every project has a
                fixed price.
              </p>
            </div>

            <aside className="audit-note" aria-label="Example of what an audit note looks like">
              <p className="note-tag">Sample audit note</p>
              <p className="note-site">riversideplumbing.example</p>
              <ol>
                <li>
                  <strong>Phone number is an image.</strong> Nobody can tap it to call on mobile.
                </li>
                <li>
                  <strong>6.8s to load on 4G.</strong> Over half of visitors leave before 3s.
                </li>
                <li>
                  <strong>No service areas listed.</strong> Google can&apos;t tell which towns you
                  cover.
                </li>
              </ol>
              <p className="note-sign">Fix these first. N.</p>
            </aside>
          </div>
        </section>

        <section id="audit" className="band band-dark">
          <div className="wrap audit-grid">
            <div>
              <h2>Free website audit</h2>
              <p>
                Send me your website and I&apos;ll email you a short, personal report within 48
                hours. It covers what&apos;s costing you calls right now, how your site looks and
                loads on a phone, and three fixes you can make this week, even if you never hire me.
              </p>
              <p className="muted">No sales pitch. Just the report.</p>
              <ul className="checks" aria-label="Some of what I check">
                {checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="form-card">
              <LeadForm variant="audit" />
            </div>
          </div>
        </section>

        <section id="services" className="band">
          <div className="wrap">
            <h2 className="section-title">Websites, automation and AI agents for your business</h2>
            <div className="service-list">
              {services.map((s) => (
                <article key={s.name} className="service">
                  <h3>{s.name}</h3>
                  <div>
                    <p>{s.body}</p>
                    <ul className="service-examples">
                      {s.examples.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="service-detail">{s.detail}</p>
                </article>
              ))}
            </div>
            <p className="service-cta">
              Not sure which you need? <a href="#audit">Start with the free audit</a> and I&apos;ll
              tell you honestly.
            </p>
          </div>
        </section>

        <section id="process" className="band band-concrete">
          <div className="wrap">
            <h2 className="section-title">How a project works</h2>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.name}>
                  <span className="step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="band">
          <div className="wrap about-grid">
            <Image
              className="about-photo"
              src="/nirjhar-paul.webp"
              alt="Illustrated portrait of Nirjhar Paul"
              width={720}
              height={721}
              sizes="(max-width: 720px) 160px, 260px"
            />
            <div>
              <h2>Hi, I&apos;m Nirjhar Paul.</h2>
              <p>
                I help local service businesses get more customers from their website and spend less
                time on admin. I design every site and build every automation and AI agent myself, so you deal with me directly from the first call to launch.
                There are no account managers and no hand-offs to juniors.
              </p>
              <p>
                I&apos;m based in Bangladesh and work with clients in the US, Canada and the UK. I
                take calls in your morning or evening, and you&apos;ll always know where your
                project stands.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className="band band-concrete">
          <div className="wrap faq-wrap">
            <h2 className="section-title">Questions, answered</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="band">
          <div className="wrap contact-grid">
            <div>
              <h2>Let&apos;s get your phone ringing.</h2>
              <p>
                Tell me a little about your business and what&apos;s not working. You&apos;ll get a
                reply within 24 hours.
              </p>
              <ul className="contact-list">
                <li>
                  <span>Book a call</span>
                  <a href={site.calendly} target="_blank" rel="noopener">
                    30 minutes on Calendly
                  </a>
                </li>
                <li>
                  <span>Email</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              </ul>
            </div>
            <div className="form-card form-card-light">
              <LeadForm variant="contact" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>
            <strong>nPaul</strong> is Nirjhar Paul. Websites, workflow automation and AI agents for local service
            businesses.
          </p>
          <p>
            <a href="/privacy">Privacy policy</a>
            <span className="sep" aria-hidden="true">
              /
            </span>
            &copy; {new Date().getFullYear()} Nirjhar Paul
          </p>
        </div>
      </footer>

      <StickyCta />
    </>
  );
}
