import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, RevealController } from "@/components/site-header";
import { BusinessLogicShowcase } from "@/components/business-logic-showcase";
import "./business-logic.css";

export const metadata: Metadata = {
  title: "Business Logic | Point One Proprietary Software",
  description:
    "Business Logic prepares, issues, and exports commercial invoices, proforma invoices, and letterhead — encrypted, offline, and stored entirely on your machine.",
};

export default function BusinessLogicPage() {
  return (
    <div className="bl-page">
      <RevealController />
      <SiteHeader />

      <main>
        <section className="bl-hero reveal">
          <div className="bl-wrap">
            <div className="bl-hero-top">
              <span className="bl-dot-eyebrow">
                <span className="dot" /> Point One Software
              </span>
              <h1>
                Invoices, issued from your desk —{" "}
                <span className="accent">not the cloud.</span>
              </h1>
              <p className="bl-lede">
                Business Logic prepares, issues, and exports commercial invoices,
                proforma invoices, and letterhead — on your own stationery or a
                clean A4 standard form. Encrypted, offline, and yours.
              </p>
              <div className="bl-hero-cta">
                <a className="button button-primary" href="#pricing">
                  Get Business Logic
                </a>
                <a className="button button-outline" href="#features">
                  Explore Capabilities <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="bl-badges">
                <span className="bl-chip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 18v3" />
                  </svg>
                  Windows x64
                </span>
                <span className="bl-chip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  100% Offline
                </span>
                <span className="bl-chip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Encrypted SQLite
                </span>
                <span className="bl-chip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4" />
                  </svg>
                  Perpetual License
                </span>
              </div>
            </div>

            <BusinessLogicShowcase />
          </div>
        </section>

        <section className="bl-section bl-features reveal" id="features">
          <div className="bl-wrap">
            <div className="bl-section-head">
              <span className="bl-dot-eyebrow">
                <span className="dot" /> Capabilities
              </span>
              <h2>Everything a ledger needs. Nothing it doesn’t.</h2>
              <p>
                Purpose-built for invoices, proformas, and letterhead — with the
                discipline of your brand already in place.
              </p>
            </div>
            <div className="bl-grid">
              <div className="bl-card">
                <div className="bl-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 2h9l4 4v16H6z" />
                    <path d="M15 2v4h4M9 12h6M9 16h6" />
                  </svg>
                </div>
                <h3>Standard documents</h3>
                <p>
                  A fixed A4 form for invoices, proformas, and letterhead —
                  business and customer details, dates, references, and terms.
                </p>
              </div>
              <div className="bl-card">
                <div className="bl-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3h18v18H3z" />
                    <path d="M3 9h18M9 3v18" />
                  </svg>
                </div>
                <h3>Your own stationery</h3>
                <p>
                  Upload a PDF, PNG, or JPEG and Business Logic maps your fields
                  and line-item table with OCR and geometry detection.
                </p>
              </div>
              <div className="bl-card">
                <div className="bl-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <h3>Encrypted at rest</h3>
                <p>
                  SQLCipher-grade local storage with a machine-protected key.
                  Your books are unreadable to anyone but you.
                </p>
              </div>
              <div className="bl-card">
                <div className="bl-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 6h16M4 12h16M4 18h10" />
                  </svg>
                </div>
                <h3>Numbering that stays honest</h3>
                <p>
                  Six numbering series — standard and templated, per kind and
                  year. Sequential, and locked the moment you issue.
                </p>
              </div>
              <div className="bl-card">
                <div className="bl-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M15 8.5 10.5 12 15 15.5" />
                  </svg>
                </div>
                <h3>Pricing, UOM &amp; discounts</h3>
                <p>
                  Per-line UOM and percentage discounts, per-line tax treatment,
                  100+ currencies, shipping, and deposits in fixed-precision math.
                </p>
              </div>
              <div className="bl-card">
                <div className="bl-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3a5 5 0 0 1 5 5v2H7V8a5 5 0 0 1 5-5Z" />
                    <path d="M4 12h16v8H4z" />
                  </svg>
                </div>
                <h3>Locked to your device</h3>
                <p>
                  Optional Windows Hello sign-in, plus encrypted .pobak backups
                  so you can move your workspace safely.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bl-section bl-modes reveal" id="modes">
          <div className="bl-wrap">
            <div className="bl-section-head">
              <span className="bl-dot-eyebrow">
                <span className="dot" /> Two ways to work
              </span>
              <h2>Start from a blank page, or your own letterhead.</h2>
            </div>
            <div className="bl-modes-grid">
              <div className="bl-mode">
                <span className="kicker">Standard</span>
                <h3>A fixed A4 form, ready now.</h3>
                <p>
                  The fastest route from quote to invoice — a clean, predictable
                  layout with live totals and a print-ready preview.
                </p>
                <ul>
                  <li>Invoices, proformas, and letterhead</li>
                  <li>Optional Unit (UOM), Line Discount %, and Tax columns</li>
                  <li>Discounts, shipping, and amount-paid tracking</li>
                  <li>Per-line tax treatment</li>
                </ul>
              </div>
              <div className="bl-mode">
                <span className="kicker">Templated</span>
                <h3>Your stationery, your identity.</h3>
                <p>
                  Upload your own artwork. Automatic OCR and geometry detection
                  map your fields, then you fine-tune the result.
                </p>
                <ul>
                  <li>PDF, PNG, or JPEG up to 25&nbsp;MB</li>
                  <li>Drag-and-drop fields, tables, and checkboxes</li>
                  <li>Typographic control per field</li>
                  <li>Optional printed table grid</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bl-section reveal" id="how">
          <div className="bl-wrap">
            <div className="bl-section-head">
              <span className="bl-dot-eyebrow">
                <span className="dot" /> The workflow
              </span>
              <h2>Three steps. Zero friction.</h2>
            </div>
            <div className="bl-steps">
              <div className="bl-step">
                <div className="bl-step-num">1</div>
                <h3>Prepare</h3>
                <p>
                  Draft in a Standard form, or map a Template to your stationery.
                  Business and customer details, dates, and terms flow in.
                </p>
              </div>
              <div className="bl-step">
                <div className="bl-step-num">2</div>
                <h3>Issue</h3>
                <p>
                  Assign the official number and lock the document. Drafts never
                  consume numbers; voiding records a reason.
                </p>
              </div>
              <div className="bl-step">
                <div className="bl-step-num">3</div>
                <h3>Export</h3>
                <p>
                  Render to A4 PDF and file it into structured folders. What you
                  issue is exactly what prints.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bl-section bl-strip reveal">
          <div className="bl-wrap bl-strip-grid">
            <div>
              <h2>Your books are not a product to mine.</h2>
              <p>
                Business Logic holds a hard line: your invoices, customers, and
                pricing live only on your machine. There is no telemetry, no
                sync, and nothing that phones home.
              </p>
            </div>
            <div className="bl-points">
              <div className="bl-point">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                No account. No cloud. No subscription.
              </div>
              <div className="bl-point">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Encrypted local database with a machine-protected key.
              </div>
              <div className="bl-point">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Perpetual license — one payment, yours forever.
              </div>
            </div>
          </div>
        </section>

        <section className="bl-section reveal" id="pricing">
          <div className="bl-wrap">
            <div className="bl-section-head">
              <span className="bl-dot-eyebrow">
                <span className="dot" /> Editions &amp; Pricing
              </span>
              <h2>Clear editions. Zero ambiguity.</h2>
              <p>
                Start with the single-operator Standard Edition, or inquire for
                the multi-user Enterprise Edition.
              </p>
            </div>
            <div className="bl-pricing-grid">
              <div className="bl-plan">
                <span className="bl-plan-kicker">Standard Edition · Single-Operator</span>
                <h3>Perpetual Desktop License</h3>
                <div className="price">
                  $199 <small>one-time · 1 machine</small>
                </div>
                <p className="desc">
                  A single purchase for one local operator on one Windows
                  machine. No recurring billing, no cloud dependency.
                </p>
                <ul>
                  <li>Single-seat, single-machine offline workspace</li>
                  <li>Invoices, proforma invoices, and letterhead</li>
                  <li>Standard A4 and Templated modes with OCR Auto-Snap</li>
                  <li>Encrypted local SQLite storage &amp; .pobak backups</li>
                  <li>All six sequential numbering series</li>
                  <li>Includes v1.x updates for the Standard Edition</li>
                </ul>
                <a className="button button-primary" href="/contact">
                  Get Standard Edition
                </a>
              </div>
              <div className="bl-perks">
                <span className="bl-plan-kicker">Enterprise Edition · Coming Soon</span>
                <h3>Multi-User Sync &amp; Approval</h3>
                <div className="price" style={{ fontFamily: "var(--heading)", fontSize: "2.6rem", fontWeight: 600, letterSpacing: "-0.03em", margin: "14px 0 2px" }}>
                  By Inquiry <small style={{ fontSize: "0.95rem", color: "var(--bl-muted)", fontWeight: 500 }}>organization license</small>
                </div>
                <p className="desc" style={{ color: "var(--bl-muted)", fontSize: "0.92rem", marginBottom: "20px" }}>
                  For organizations requiring Junior-to-Senior invoice approval
                  workflows and multi-seat data correlation.
                </p>
                <ul>
                  <li>Everything in Standard Edition</li>
                  <li>Junior drafter → Senior approver issuance workflow</li>
                  <li>Multi-operator sync &amp; data correlation</li>
                  <li>Single-source-of-truth numbering &amp; audit ledger</li>
                  <li>Priority onboarding &amp; deployment advisory</li>
                </ul>
                <p className="small">
                  Multi-user sync, approval workflows, and cross-device data
                  correlation are exclusive to the Enterprise Edition and
                  licensed separately from the Standard Edition.
                </p>
                <div style={{ marginTop: "20px" }}>
                  <a className="button button-outline" href="/contact">
                    Register Enterprise Interest <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bl-section reveal" id="faq">
          <div className="bl-wrap" style={{ maxWidth: "840px" }}>
            <div className="bl-section-head">
              <span className="bl-dot-eyebrow">
                <span className="dot" /> Questions
              </span>
              <h2>Answers, up front.</h2>
            </div>
            <div className="bl-faq">
              <details>
                <summary>Does Business Logic need the internet?</summary>
                <p>
                  No. The Standard Edition runs entirely offline. Activation
                  happens once (and supports a fully offline license), after
                  which it works without any connection.
                </p>
              </details>
              <details>
                <summary>Where is my data stored?</summary>
                <p>
                  On your computer, in an encrypted local database protected by
                  a key tied to your machine. Nothing is uploaded, synced, or
                  transmitted.
                </p>
              </details>
              <details>
                <summary>Can I use my own letterhead and invoices?</summary>
                <p>
                  Yes. Upload a PDF, PNG, or JPEG and the Templated mode maps
                  your fields and table automatically; you then fine-tune it.
                </p>
              </details>
              <details>
                <summary>What is the difference between Standard Edition and Enterprise Edition?</summary>
                <p>
                  The $199 Standard Edition is a perpetual, single-operator
                  license for one Windows machine and includes v1.x updates for
                  the Standard Edition. Multi-user sync, Junior-to-Senior
                  invoice approval workflows, and organization-wide data
                  correlation belong to the separate Enterprise Edition and are
                  licensed separately by inquiry.
                </p>
              </details>
              <details>
                <summary>How do I move to a new computer?</summary>
                <p>
                  Export an encrypted .pobak backup, install Business Logic on
                  the new machine, and restore. Your records come with you.
                </p>
              </details>
              <details>
                <summary>Do I need an account or subscription?</summary>
                <p>
                  No. For the Standard Edition, there are no accounts, no cloud,
                  and no recurring fees. You own your software license and your
                  data.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="cta-banner reveal">
          <p className="eyebrow eyebrow-light">The Next Step</p>
          <h2>Take your billing offline.</h2>
          <a className="button button-light" href="/contact">
            Acquire Business Logic
          </a>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
