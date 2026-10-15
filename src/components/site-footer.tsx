"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type LegalDocument = "privacy" | "terms" | null;

export function SiteFooter() {
  const [activeDocument, setActiveDocument] = useState<LegalDocument>(null);
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeDocument && !dialog.open) dialog.showModal();
    if (!activeDocument && dialog.open) dialog.close();
  }, [activeDocument]);

  const closeDocument = () => setActiveDocument(null);

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a
            className="brand brand-inverse"
            href="/"
            aria-label="Point One home"
          >
            <Image
              src="/point-one-logo.png"
              alt=""
              width={884}
              height={885}
              className="brand-mark"
            />
            <span>POINT ONE</span>
          </a>
          <p>
            Architecting business performance through rigorous restraint and
            precision. We are the quiet mechanism behind extraordinary growth.
          </p>
        </div>
        <div className="footer-col">
          <h2>Operating Location</h2>
          <p>Lagos, Nigeria</p>
          <p className="footer-location-note">
            Online consultations are available by appointment.
          </p>
        </div>
        <div className="footer-col">
          <h2>Contact</h2>
          <a href="mailto:inquiries@pointonehub.com">
            inquiries@pointonehub.com
          </a>
          <a href="tel:+2347076538122">NG: +234 7076538122</a>
          <a href="tel:+14088786810">US: +1 408-878-6810</a>
          <a className="footer-cta" href="/contact">
            Initiate Dialogue <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {currentYear ?? ""} Point One Hub. All rights reserved.</p>
        <div className="footer-legal">
          <button type="button" suppressHydrationWarning onClick={() => setActiveDocument("privacy")}>
            Privacy Policy
          </button>
          <button type="button" suppressHydrationWarning onClick={() => setActiveDocument("terms")}>
            Terms of Engagement
          </button>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        className="legal-dialog"
        aria-labelledby="legal-dialog-title"
        onClose={closeDocument}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDocument();
        }}
      >
        <button
          className="legal-dialog-close"
          type="button"
          aria-label="Close dialog"
          onClick={closeDocument}
        >
          ×
        </button>
        {activeDocument === "privacy" ? (
          <PrivacyPolicy />
        ) : activeDocument === "terms" ? (
          <TermsOfEngagement />
        ) : null}
      </dialog>
    </footer>
  );
}

function PrivacyPolicy() {
  return (
    <div className="legal-document">
      <p className="eyebrow">Point One · Privacy</p>
      <h2 id="legal-dialog-title">Privacy Policy</h2>
      <p className="legal-updated">Last updated: October 13, 2026</p>
      <h3>Information you provide</h3>
      <p>
        If you prepare an inquiry through this website, the form uses the name,
        company, email address and engagement context you enter to create a
        draft in your email application. The website does not submit that draft.
        If you choose to send it, Point One receives the information in your
        email.
      </p>
      <h3>How we use inquiries</h3>
      <p>
        We use information you send to respond to your request, assess whether
        we may be able to help, and communicate about a potential or current
        engagement.
      </p>
      <h3>Retention and sharing</h3>
      <p>
        We handle business inquiries with care and limit access to people who
        need it to respond or provide services. We do not sell personal
        information. Email providers and other service providers involved in
        communications may process information under their own terms.
      </p>
      <h3>Your privacy rights</h3>
      <p>
        Depending on the law that applies, you may have rights to request access
        to, correction of, deletion of, or limits on the use of your personal
        information, and to object to certain processing. You may also contact
        the Nigeria Data Protection Commission with a complaint. To make a
        request, email us using the address below.
      </p>
      <h3>Contact</h3>
      <p>
        For privacy questions, email{" "}
        <a href="mailto:inquiries@pointonehub.com">inquiries@pointonehub.com</a>
        .
      </p>
    </div>
  );
}

function TermsOfEngagement() {
  return (
    <div className="legal-document">
      <p className="eyebrow">Point One · Engagement</p>
      <h2 id="legal-dialog-title">Terms of Engagement</h2>
      <p className="legal-updated">Last updated: October 13, 2026</p>
      <h3>Using this website</h3>
      <p>
        This website provides general information about Point One and a way to
        contact us. Sending an inquiry does not create a consulting, advisory or
        other professional relationship.
      </p>
      <h3>Starting an engagement</h3>
      <p>
        Any work we agree to undertake will be described in a separate written
        proposal or agreement. That document will set out the scope,
        deliverables, timing, fees, responsibilities and any engagement-specific
        terms. Work begins only after both parties accept those terms.
      </p>
      <h3>Information and outcomes</h3>
      <p>
        We aim to provide thoughtful, practical advice based on the information
        available. Recommendations support your decision-making; your
        organization remains responsible for its decisions and implementation.
        Business outcomes depend on many factors and are not guaranteed.
      </p>
      <h3>Confidentiality and intellectual property</h3>
      <p>
        Confidentiality, ownership and permitted use of materials will be
        handled in the applicable written engagement agreement. Please do not
        send sensitive or confidential material until we have agreed on suitable
        arrangements.
      </p>
      <h3>Website materials</h3>
      <p>
        Website text and design are provided for general information. You may
        not reproduce or republish them for commercial use without Point One’s
        written permission.
      </p>
      <h3>Contact</h3>
      <p>
        Questions about these terms can be sent to{" "}
        <a href="mailto:inquiries@pointonehub.com">inquiries@pointonehub.com</a>
        .
      </p>
    </div>
  );
}
