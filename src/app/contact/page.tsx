import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, RevealController } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact Point One | Initiate Dialogue",
  description:
    "Share the business challenge you are working through with Point One.",
};

export default function ContactPage() {
  return (
    <>
      <RevealController />
      <SiteHeader />
      <main className="contact-page">
        <section className="contact-intro reveal">
          <p className="eyebrow">A focused conversation</p>
          <h1>Initiate Dialogue.</h1>
          <p>
            We employ dedicated expertise in business and technology consulting
            to ensure partner-level focus. Tell us about the operational reality
            you are facing.
          </p>
        </section>
        <section className="contact-grid reveal">
          <aside className="contact-details">
            <div className="contact-detail">
              <h2>Location</h2>
              <p>Lagos, Nigeria</p>
              <p>
                Schedule an online consultation with our team at a time that
                works for you.
              </p>
            </div>
            <div className="contact-detail">
              <h2>Direct Inquiry</h2>
              <a href="mailto:inquiries@pointonehub.com">
                inquiries@pointonehub.com
              </a>
              <a href="tel:+2347076538122">NG: +234 7076538122</a>
              <a href="tel:+14088786810">US: +1 408-878-6810</a>
            </div>
            <p className="confidential-note">
              All inquiries are treated with care and discretion.
            </p>
          </aside>
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
