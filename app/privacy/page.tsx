import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy | nPaul",
  description: "How nPaul handles the details you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main id="main" className="legal wrap">
      <p>
        <a href="/">&larr; Back to nirjharpaul.com</a>
      </p>
      <h1>Privacy policy</h1>
      <p className="muted">Last updated: December 2026</p>

      <h2>Who I am</h2>
      <p>
        This website is run by Nirjhar Paul (nPaul), a web designer based in Bangladesh. You can
        reach me at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>What I collect</h2>
      <p>
        When you fill in the audit or contact form, I receive your name, your email address, your
        website address and anything you write in the message. When you book a call, Calendly
        collects the details you enter there under its own privacy policy.
      </p>
      <p>
        The site uses Vercel Analytics to count page visits. It does not use cookies and does not
        identify you personally.
      </p>

      <h2>Why I collect it</h2>
      <p>
        I use your details only to reply to you, prepare your audit or quote, and work with you if
        you become a client. I never sell or share your details for marketing.
      </p>

      <h2>Who processes it</h2>
      <p>
        Form messages are delivered to my inbox by FormSubmit. The site is hosted by Vercel. Both
        process data only to provide their service.
      </p>

      <h2>How long I keep it</h2>
      <p>
        I keep inquiry emails for up to 2 years, or longer if we work together and the records are
        needed for invoices.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask me to show you, correct or delete the details I hold about you at any time.
        Email <a href={`mailto:${site.email}`}>{site.email}</a> and I&apos;ll respond within 30
        days. If you&apos;re in the UK you can also complain to the Information Commissioner&apos;s
        Office.
      </p>
    </main>
  );
}
