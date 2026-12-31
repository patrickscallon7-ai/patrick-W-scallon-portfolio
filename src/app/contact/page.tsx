import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { config } from "@/data/config";
import { delay } from "@/lib/style";

export const metadata: Metadata = {
  title: "Contact | Patrick Scallon",
  description: "Contact Patrick Scallon about internships, research collaborations and entrepreneurship.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Contact</p>
        <h1 className="display-lg reveal mt-4" style={delay(60)} aria-label="Let’s talk">
          Let’s talk.
        </h1>
        <p className="lede reveal mt-6" style={delay(120)}>
          Open to conversations about internships, research collaborations and entrepreneurship.
        </p>
      </section>
      <section className="wrap section">
        <div className="case-grid">
          <div className="card reveal relative" style={delay(80)}>
            <ContactForm />
          </div>
          <aside className="reveal grid content-start gap-6" style={delay(160)}>
            <ul className="divide-y divide-line border-y border-line">
              <li className="flex justify-between gap-4 py-3"><span className="eyebrow">Status</span><span>Open to conversations</span></li>
              <li className="flex justify-between gap-4 py-3"><span className="eyebrow">Looking for</span><span className="text-right">Internships, research, entrepreneurship</span></li>
              <li className="flex justify-between gap-4 py-3"><span className="eyebrow">Based</span><span>Scotts Hill, Tennessee</span></li>
            </ul>
            <div className="btn-row mt-0">
              <a className="btn" href={config.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a>
              <a className="btn" href={config.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
