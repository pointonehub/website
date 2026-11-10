"use client";

import { useEffect, useState } from "react";

const screens = [
  {
    id: "workspace",
    num: "01 · Workspace",
    label: "Document Hub",
    sub: "Sequential numbering & local history",
    src: "/business-logic/workspace-invoices.png",
    title: "Document Workspace — Create Proforma & Commercial Invoices",
    alt: "Business Logic Invoices Workspace",
  },
  {
    id: "stationery",
    num: "02 · Stationery",
    label: "Template Library",
    sub: "Proforma, Invoice & Letterhead presets",
    src: "/business-logic/templates-library.png",
    title: "Templates & Documents — Stationery Presets",
    alt: "Business Logic Templates Library",
  },
  {
    id: "builder",
    num: "03 · Builder",
    label: "Magnetic Auto-Snap",
    sub: "Map fields & tables onto your artwork",
    src: "/business-logic/template-builder-snap.png",
    title: "Template Builder — OCR & OpenCV Auto-Snap",
    alt: "Business Logic Template Builder with Auto-Snap",
  },
  {
    id: "editor",
    num: "04 · Live Editor",
    label: "Real-Time Preview",
    sub: "Type on the left, verify on your stationery",
    src: "/business-logic/templated-invoice-editor.png",
    title: "Create Invoice — Side-by-Side Templated Editor",
    alt: "Business Logic Templated Invoice Editor",
  },
];

export function BusinessLogicShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const active = screens[activeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  return (
    <>
      <div className="bl-showcase" id="tour">
        <div className="bl-showcase-tabs" role="tablist" aria-label="Application views">
          {screens.map((screen, index) => (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              className={`bl-showcase-tab${index === activeIndex ? " active" : ""}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="num">{screen.num}</span>
              <strong>{screen.label}</strong>
              <span>{screen.sub}</span>
            </button>
          ))}
        </div>
        <div className="bl-showcase-bar">
          <div className="bl-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>{active.title}</span>
          <button type="button" onClick={() => setLightboxOpen(true)}>
            Enlarge ⤢
          </button>
        </div>
        <div className="bl-showcase-screen" onClick={() => setLightboxOpen(true)}>
          <img src={active.src} alt={active.alt} />
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="bl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="bl-lightbox-inner">
            <div className="bl-lightbox-bar">
              <span>{active.title}</span>
              <button
                type="button"
                className="bl-lightbox-close"
                onClick={() => setLightboxOpen(false)}
              >
                Close ✕
              </button>
            </div>
            <img src={active.src} alt={active.alt} />
          </div>
        </div>
      )}
    </>
  );
}
