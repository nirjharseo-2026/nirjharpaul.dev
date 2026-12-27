import Image from "next/image";
import HeroGlobe from "@/components/HeroGlobe";
import LeadForm from "@/components/LeadForm";
import StickyCta from "@/components/StickyCta";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import { site } from "@/lib/site";
import { faqs } from "@/lib/faqs";

const facts = [
  { big: "Fixed", small: "One price in writing before any work starts. No hourly billing." },
  { big: "24h", small: "I reply to every message within a day, usually much sooner." },
  { big: "1:1", small: "You work with me directly. No account managers, no juniors." },
  { big: "2–3 wks", small: "From approved design to a live site, for most local businesses." },
];

const work = [
  {
    name: "Vanity Bee by Chhaya",
    kind: "Beauty salon in Uttara, Dhaka",
    slug: "vanity-bee",
    summary:
      "A warm, bilingual site for a small salon on the 10th floor. The goal was simple: get people from Google to a WhatsApp message or a phone call in one tap.",
    built: [
      "English and Bangla copy, written for the salon's real customers",
      "Tap-to-call and WhatsApp buttons on every screen",
      "Full service menu with prices, plus map directions to the door",
    ],
  },
  {
    name: "Shizen",
    kind: "Salon and spa in Uttara, Dhaka",
    slug: "shizen",
    summary:
      "A calm, slower design for a salon and spa that sells an experience, not a discount. Bridal packages get their own space because that's where the bookings are.",
    built: [
      "One-page layout that reads well on a phone",
      "Services, bridal packages and a gallery in a clear order",
      "Booking button that opens a ready-written WhatsApp message",
    ],
  },
];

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
    name: "Workflow automation",
    body: "The repetitive admin that eats your evenings runs on its own. I connect the tools you already use, like Gmail, Google Sheets, your calendar and your CRM, so information moves between them without copy and paste.",
    examples: [
      "Instant replies to every form, quote request and missed call",
      "New leads logged in one sheet or CRM, with reminders to follow up",
      "Booking confirmations, invoice reminders and review requests sent automatically",
    ],
    detail: "No-code tools or custom code, whichever is cheaper for you to run.",
  },
  {
    name: "AI agents",
    body: "Custom AI agents trained on your services, prices and policies. They handle the conversations that don't need you, and pass the rest to you with the details already collected.",
    examples: [
      "A website or WhatsApp assistant that answers questions and books jobs 24/7",
      "Lead qualifying: asks the right questions, then sends you only serious enquiries",
      "Email and message drafts in your tone, for you to approve and send",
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
    body: "We talk for 30 minutes about your business. You get one fixed price in writing.",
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

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="/" className="logo" aria-label="nPaul home">
            n<span>Paul</span>
          </a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
            <a href="#book">Book a call</a>
          </nav>
          <a href="#audit" className="btn btn-primary btn-small">
            Free website audit
          </a>
        </div>
      </header>

      <main id="main">
        <section id="hero" className="hero">
          <div className="hero-stage">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="kicker">
                  For plumbers, cleaners, clinics, salons and contractors in the US, Canada and the UK
                </p>
                <h1>More bookings from your website. Less admin behind it.</h1>
                <p className="lede">
                  I design fast websites that make it easy to call or book you, then add the
                  automations and AI agents that answer, follow up and remind customers while
                  you&apos;re out on a job.
                </p>
                <div className="hero-actions">
                  <a href="#audit" className="btn btn-primary">
                    Get my free website audit
                  </a>
                  <a href="#book" className="btn btn-ghost">
                    Book a 30-min call
                  </a>
                </div>
                <p className="hero-trust">
                  Free, no obligation. You get a written report within 48 hours.
                </p>
              </div>

              <HeroGlobe />
            </div>
          </div>

          <div className="wrap">
            <dl className="facts">
              {facts.map((f) => (
                <div key={f.big}>
                  <dt>{f.big}</dt>
                  <dd>{f.small}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="work" className="band">
          <div className="wrap">
            <div className="section-head">
              <h2 className="section-title">Recent work</h2>
              <p className="section-sub">
                Real sites for real local businesses. Each one is built around a single job: get
                the visitor to call, message or book.
              </p>
            </div>

            <div className="work-list">
              {work.map((w, i) => (
                <article key={w.slug} className={`work${i % 2 ? " work-flip" : ""}`}>
                  <div className="work-visual">
                    <figure className="browser">
                      <div className="browser-bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </div>
                      <Image
                        src={`/work/${w.slug}.webp`}
                        alt={`${w.name} website, desktop view`}
                        width={1200}
                        height={750}
                        sizes="(max-width: 900px) 92vw, 640px"
                      />
                    </figure>
                    <figure className="phone">
                      <Image
                        src={`/work/${w.slug}-m.webp`}
                        alt={`${w.name} website on a phone`}
                        width={390}
                        height={844}
                        sizes="150px"
                      />
                    </figure>
                  </div>
                  <div className="work-copy">
                    <p className="work-kind">{w.kind}</p>
                    <h3>{w.name}</h3>
                    <p>{w.summary}</p>
                    <ul className="ticks">
                      {w.built.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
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
              <ul className="ticks ticks-dark" aria-label="Some of what I check">
                {checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <aside className="audit-note" aria-label="Example of what an audit note looks like">
                <p className="note-tag">Sample audit note</p>
                <p className="note-site">riversideplumbing.example</p>
                <ol>
                  <li>
                    <strong>Phone number is an image.</strong> Nobody can tap it to call on mobile.
                  </li>
                  <li>
                    <strong>6.8s to load on 4G.</strong> Most visitors leave before 3s.
                  </li>
                  <li>
                    <strong>No service areas listed.</strong> Google can&apos;t tell which towns you
                    cover.
                  </li>
                </ol>
                <p className="note-sign">Fix these first. N.</p>
              </aside>
            </div>
            <div className="form-card">
              <LeadForm variant="audit" />
            </div>
          </div>
        </section>

        <section id="services" className="band">
          <div className="wrap">
            <div className="section-head">
              <h2 className="section-title">What I build for your business</h2>
              <p className="section-sub">
                Start with one. Most clients begin with the website and add the rest once
                they&apos;ve seen it pay off.
              </p>
            </div>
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

        <section id="process" className="band band-bone">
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
            <div className="about-photo-wrap">
              <Image
                className="about-photo"
                src="/nirjhar-paul.webp"
                alt="Portrait of Nirjhar Paul"
                width={720}
                height={721}
                sizes="(max-width: 720px) 180px, 300px"
              />
            </div>
            <div>
              <h2>Hi, I&apos;m Nirjhar Paul.</h2>
              <p className="about-lead">
                I help local service businesses get more customers from their website and spend
                less time on admin.
              </p>
              <p>
                I design every site and build every automation and AI agent myself, so you deal
                with me from the first call to launch. There are no account managers and no
                hand-offs to juniors.
              </p>
              <p>
                I&apos;m based in Bangladesh and work with clients in the US, Canada and the UK. I
                take calls in your morning or evening, and you&apos;ll always know where your
                project stands.
              </p>
            </div>
          </div>
        </section>

        <section id="book" className="band band-dark">
          <div className="wrap book-grid">
            <div>
              <h2>Pick a time to talk</h2>
              <p>
                30 minutes on a video or phone call. Tell me about your business and what&apos;s
                not working, and I&apos;ll tell you what I&apos;d do and what it would cost.
              </p>
              <ul className="ticks ticks-dark">
                <li>Times shown in your own time zone</li>
                <li>You get a calendar invite and a reminder by email</li>
                <li>No slides, no pressure, no obligation</li>
              </ul>
            </div>
            <CalendlyEmbed />
          </div>
        </section>

        <section id="faq" className="band band-bone">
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
                Tell me a little about your business and what&apos;s not working. The message comes
                straight to my inbox and you&apos;ll get a reply within 24 hours.
              </p>
              <ul className="contact-list">
                <li>
                  <span>Prefer to talk?</span>
                  <a href="#book">Book a 30-minute call</a>
                </li>
                <li>
                  <span>Want a written review first?</span>
                  <a href="#audit">Get the free website audit</a>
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
            <strong>nPaul</strong> is Nirjhar Paul. Websites, workflow automation and AI agents for
            local service businesses.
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
