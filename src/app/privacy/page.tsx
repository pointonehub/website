import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, RevealController } from "@/components/site-header";
import "./privacy.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Point One",
  description:
    "How Point One handles personal information on pointonehub.com and in the Business Logic desktop application.",
};

export default function PrivacyPage() {
  return (
    <div className="privacy-page">
      <RevealController />
      <SiteHeader />

      <main className="privacy-main">
        <header className="privacy-hero reveal">
          <p className="eyebrow">Legal · Privacy</p>
          <h1>Privacy Policy</h1>
          <p className="privacy-lede">
            This policy explains how Point One handles personal information in
            connection with the Point One website and the Business Logic desktop
            application for Windows.
          </p>
          <p className="privacy-updated">Effective November 13, 2026</p>
        </header>

        <div className="privacy-summary reveal" aria-label="Privacy at a glance">
          <div>
            <span className="privacy-summary-kicker">The website</span>
            <p>
              Contact form details are delivered to our team through an email
              provider. We use no advertising cookies or third-party analytics.
            </p>
          </div>
          <div>
            <span className="privacy-summary-kicker">Business Logic records</span>
            <p>
              Your business and customer records are encrypted and stored on your
              Windows PC. Point One does not receive or host them.
            </p>
          </div>
          <div>
            <span className="privacy-summary-kicker">License checks</span>
            <p>
              The Direct edition validates with Lemon Squeezy. The Microsoft
              Store edition relies on Microsoft. Offline licenses stay offline.
            </p>
          </div>
        </div>

        <div className="privacy-layout">
          <aside className="privacy-toc" aria-label="On this page">
            <p>On this page</p>
            <a href="#scope">Scope</a>
            <a href="#website">The website</a>
            <a href="#application">Business Logic</a>
            <a href="#licensing">Licensing</a>
            <a href="#sharing">Sharing</a>
            <a href="#transfers">International transfers</a>
            <a href="#security">Security</a>
            <a href="#retention">Retention and deletion</a>
            <a href="#rights">Your rights</a>
            <a href="#children">Children</a>
            <a href="#changes">Changes</a>
            <a href="#contact">Contact</a>
          </aside>

          <article className="privacy-doc">
            <section id="scope">
              <h2>1. Scope and responsibility</h2>
              <p>
                Point One Hub (&ldquo;Point One&rdquo;, &ldquo;we&rdquo;,
                &ldquo;us&rdquo;, or &ldquo;our&rdquo;) provides this policy to
                explain what personal information we collect, why we collect it,
                and how it is handled. It applies to{" "}
                <a href="https://pointonehub.com">pointonehub.com</a> (the
                &ldquo;Site&rdquo;) and to the Business Logic desktop application
                for Windows (the &ldquo;App&rdquo;), including copies distributed
                directly by Point One and through the Microsoft Store.
              </p>
              <p>
                Point One Hub, Lagos, Nigeria, is responsible for the processing
                described in this policy. This policy does not cover third-party
                services that have their own privacy terms, including Microsoft
                and Lemon Squeezy.
              </p>
            </section>

            <section id="website">
              <h2>2. The Point One website</h2>
              <h3>Information you provide</h3>
              <p>
                When you submit the contact form, we collect the name, company,
                email address, and engagement context you enter. Your browser
                sends this information over HTTPS to our server, which passes it
                to Resend, our email delivery provider, so that it can reach our
                team. We use it to respond to your inquiry, assess whether we may
                be able to help, and keep ordinary business records.
              </p>
              <h3>Technical information</h3>
              <p>
                Our hosting and infrastructure providers may process standard
                technical information such as your IP address, browser type,
                requested page, and request time in server logs. They use this to
                deliver the Site, prevent abuse, and maintain security.
              </p>
              <p>
                We do not use advertising cookies, third-party analytics, or
                tracking pixels on the Site.
              </p>
              <h3>Legal basis</h3>
              <p>
                Where data protection law requires a legal basis, we handle
                website information because it is necessary to respond to your
                request and pursue our legitimate interests in operating a secure
                website, or because you have consented where consent is required.
              </p>
            </section>

            <section id="application">
              <h2>3. The Business Logic application</h2>
              <h3>Records stored on your device</h3>
              <p>
                Business Logic is designed to work offline. Business details,
                customer and contact information, invoice, proforma, and
                letterhead content, line items, pricing, templates, settings, and
                backups are stored in an encrypted SQLite database on your
                Windows device. Point One does not operate a server that receives
                this content, and we cannot access it.
              </p>
              <p>
                The App does not include telemetry, analytics, advertising, or
                crash-reporting services.
              </p>
              <h3>Files you export</h3>
              <p>
                PDF invoices, letterhead, and backup files are created on your
                device and saved where you choose. Encrypted{" "}
                <code>.pobak</code> backups are protected by the App. Exported
                PDFs and other files are ordinary files and are not encrypted by
                Business Logic, so you are responsible for storing and sharing
                them securely.
              </p>
              <h3>Windows Hello</h3>
              <p>
                Windows Hello sign-in is optional. Verification is performed by
                Windows. Business Logic does not receive or store your biometric
                data.
              </p>
            </section>

            <section id="licensing">
              <h2>4. Licensing and activation</h2>
              <h3>Direct edition — Lemon Squeezy</h3>
              <p>
                When you activate a Direct-edition license, the App sends your
                license key and a machine identifier to Lemon Squeezy&rsquo;s
                licensing API. The identifier is a truncated SHA-256 hash derived
                from your operating system, system architecture, hostname, total
                memory, CPU model, and Windows account name. Lemon Squeezy
                returns the license status and may return the customer name and
                email address associated with the purchase. The App stores that
                record locally in encrypted form.
              </p>
              <p>
                When you validate or deactivate the license, the App sends the
                license key and the activation instance ID to Lemon Squeezy.
                Lemon Squeezy is the merchant of record for Direct-edition
                purchases and handles payment information under its own{" "}
                <a
                  href="https://www.lemonsqueezy.com/privacy"
                  rel="noreferrer"
                  target="_blank"
                >
                  privacy policy
                </a>
                .
              </p>
              <h3>Microsoft Store edition</h3>
              <p>
                If you install Business Logic from the Microsoft Store, Microsoft
                handles the purchase and payment. The App checks its entitlement
                through Windows Store licensing components on your device. We do
                not receive your Microsoft account details, payment information,
                or Store purchase history. Microsoft&rsquo;s privacy statement
                applies to the Store transaction.
              </p>
              <h3>Offline licenses</h3>
              <p>
                If you activate the App with an offline license file, the App
                verifies the signed license locally. It does not contact Point One
                or any licensing server.
              </p>
              <h3>Legal basis</h3>
              <p>
                We process licensing information to perform our contract with
                you, to protect our legitimate interests in preventing
                unauthorized use, and to meet legal and accounting obligations.
              </p>
            </section>

            <section id="sharing">
              <h2>5. How we share information</h2>
              <p>We do not sell personal information.</p>
              <p>
                We share information only with service providers that help us
                operate the Site and App, and only as needed for the purposes
                described in this policy:
              </p>
              <ul>
                <li>
                  <strong>Resend</strong> delivers contact-form messages to our
                  team.
                </li>
                <li>
                  <strong>Lemon Squeezy</strong> processes Direct-edition
                  purchases and license activation.
                </li>
                <li>
                  <strong>Microsoft</strong> distributes the Store edition and
                  handles Store purchases and entitlements.
                </li>
                <li>
                  <strong>Hosting and security providers</strong> deliver the
                  Site and protect it from abuse.
                </li>
              </ul>
              <p>
                These providers may process information in the United States, the
                European Economic Area, or other countries where they operate. We
                may also disclose information if required by law or if necessary
                to protect our rights, safety, or security.
              </p>
            </section>

            <section id="transfers">
              <h2>6. International transfers</h2>
              <p>
                Point One is based in Nigeria. Some of our service providers
                process information outside Nigeria. Where required, we rely on
                appropriate safeguards, such as standard contractual clauses and
                our providers&rsquo; data-processing terms, to protect information
                transferred internationally.
              </p>
            </section>

            <section id="security">
              <h2>7. Security</h2>
              <p>
                We use HTTPS on the Site, access controls for inquiry
                correspondence, and encrypted local storage with operating-system
                protected keys in the App. No method of transmission or storage is
                completely secure, so we cannot guarantee absolute security.
              </p>
            </section>

            <section id="retention">
              <h2>8. Retention and deletion</h2>
              <h3>Website inquiries</h3>
              <p>
                We keep inquiry correspondence for as long as needed to respond
                and maintain ordinary business records, then delete or anonymize
                it. You may ask us to delete your inquiry sooner.
              </p>
              <h3>Business Logic records</h3>
              <p>
                Your records remain on your device until you delete them. For the
                Direct edition, uninstalling the App and deleting{" "}
                <code>%APPDATA%\Business Logic</code> removes the local database,
                license record, and settings. For the Microsoft Store edition,
                uninstall Business Logic from Windows Settings; Windows removes
                the App&rsquo;s local package data. Backups and exported files
                saved elsewhere must be deleted separately.
              </p>
              <h3>License records</h3>
              <p>
                You can deactivate a Direct-edition license in the App&rsquo;s
                license settings. To request deletion of other licensing records
                held by our providers, contact us.
              </p>
            </section>

            <section id="rights">
              <h2>9. Your rights</h2>
              <p>
                Subject to applicable law, you may request access to, correction
                of, or deletion of your personal information; restrict or object
                to certain processing; request a portable copy; or withdraw
                consent where processing is based on consent.
              </p>
              <p>
                To make a request, email{" "}
                <a href="mailto:inquiries@pointonehub.com">
                  inquiries@pointonehub.com
                </a>
                . We may need to verify your identity before acting. Because App
                records are stored on your device, you can access, export, and
                delete them directly.
              </p>
              <p>
                If you are in Nigeria, you may complain to the Nigeria Data
                Protection Commission at{" "}
                <a
                  href="https://ndpc.gov.ng"
                  rel="noreferrer"
                  target="_blank"
                >
                  ndpc.gov.ng
                </a>
                . If you are in the European Economic Area or the United Kingdom,
                you may complain to your local supervisory authority.
              </p>
            </section>

            <section id="children">
              <h2>10. Children</h2>
              <p>
                The Site and App are intended for businesses and adults. They are
                not directed to children under 18, and we do not knowingly collect
                personal information from children.
              </p>
            </section>

            <section id="changes">
              <h2>11. Changes to this policy</h2>
              <p>
                We may update this policy to reflect changes in our practices or
                the law. The effective date at the top of this page will change,
                and material updates will be posted here.
              </p>
            </section>

            <section id="contact">
              <h2>12. Contact</h2>
              <p>
                Questions about this policy or our handling of personal
                information can be sent to{" "}
                <a href="mailto:inquiries@pointonehub.com">
                  inquiries@pointonehub.com
                </a>
                .
              </p>
              <p className="privacy-address">
                Point One Hub
                <br />
                Lagos, Nigeria
              </p>
            </section>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
