import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { RevealController, SiteHeader } from "@/components/site-header";
import { AnimatedHeadline } from "@/components/animated-headline";

export const metadata: Metadata = {
  title: "Point One | Elite Advisory & Business Architecture",
  description: "Point One aligns strategy, operations, and structure to eliminate friction and deliver business transformation.",
};

const framework = [
  { phase: "Phase I", title: "Diagnostic Precision", text: "We do not begin with hypotheses. We begin with a forensic examination of your operational data, identifying exact points of friction and margin erosion." },
  { phase: "Phase II", title: "Structural Alignment", text: "Strategic intent is meaningless without structural capability. We redesign reporting lines, incentive structures, and operational rhythms to serve the core objective." },
  { phase: "Phase III", title: "Ruthless Execution", text: "Execution is not delegated. Our partners embed within your executive team, driving the transformation schedule with uncompromising discipline." },
];

const services = [
  ["01", "Strategy Actualization", "Translating executive intent into operational reality. We bridge the gap between board-level vision and frontline execution through rigorous roadmapping and KPI alignment."],
  ["02", "Operating Model Design", "Re-architecting the organizational chart around value creation. We dismantle silos and establish autonomous, cross-functional units optimized for speed and resilience."],
  ["03", "Margin Optimization", "Surgical intervention in cost structures. We identify structural inefficiencies and redefine procurement, supply chain, and resource allocation without stifling growth."],
  ["04", "Post-Merger Integration", "Rationalizing disparate systems and cultures. We execute M&A integrations with uncompromising speed to capture synergies before market momentum is lost."],
  ["05", "Digital Transformation", "Technology as leverage, not infrastructure. We guide the adoption of enterprise systems that multiply human output rather than constraining it."],
  ["06", "Executive Advisory", "Confidential counsel for the C-Suite. We provide the unvarnished external perspective required to navigate inflection points and structural crises."],
];

export default function Home() {
  return (
    <>
      <RevealController />
      <SiteHeader />
      <main>
        <section className="hero reveal">
          <div className="scroll-indicator" aria-hidden="true"><span className="scroll-label">Scroll</span><span className="scroll-track"><span className="scroll-thumb" /></span></div>
          <div className="hero-content">
            <p className="eyebrow">Elite Advisory</p>
            <AnimatedHeadline />
            <p className="hero-copy">Point One is the quiet mechanism behind extraordinary business transformation. We align strategy, operations, and structure with devastating clarity.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/contact">Initiate Dialogue</a>
              <a className="button button-outline" href="#methodology">Examine Methodology <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <section className="philosophy reveal" id="philosophy">
          <div className="philosophy-title">
            <p className="eyebrow eyebrow-light">Our point of view</p>
            <h2>Most consulting firms sell frameworks.<br /><span>We build absolute alignment.</span></h2>
          </div>
          <div className="philosophy-text">
            <p>Organizations fail not from a lack of strategy, but from a surplus of friction. Between intent and execution lies a vast territory of organizational drag.</p>
            <p>Point One exists to eliminate that drag. We approach business architecture with the mindset of a precision engineer—removing redundancies, optimizing critical paths, and ensuring that every component serves the singular objective.</p>
            <blockquote>“We don’t leave you with a deck. We leave you with a machine.”</blockquote>
          </div>
        </section>

        <section className="methodology section-pad reveal" id="methodology">
          <div className="section-heading">
            <p className="eyebrow">Methodology</p>
            <h2>The Point One Framework.</h2>
          </div>
          <div className="framework-list">
            {framework.map((item) => <article className="framework-item" key={item.phase}>
              <p className="phase-label">{item.phase}</p><div><h3>{item.title}</h3><p>{item.text}</p></div>
            </article>)}
          </div>
        </section>

        <section className="services section-pad reveal" id="services">
          <div className="services-heading">
            <div><p className="eyebrow">Core Disciplines</p><h2>Areas of Impact.</h2></div>
            <p>We deploy senior talent strictly across domains where structural precision yields the highest enterprise value.</p>
          </div>
          <div className="services-grid">
            {services.map(([number, title, text]) => <article className="service-card" key={number}>
              <span className="service-number">{number}</span><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </section>

        <section className="metrics reveal" aria-label="Point One results">
          <article><strong>$4.2B</strong><h3>Value Unlocked</h3><p>across our client portfolio since 2018</p></article>
          <article><strong>40%</strong><h3>Average Time-to-Market Reduction</h3><p>achieved in operating model redesigns</p></article>
          <article><strong>98%</strong><h3>Implementation Success</h3><p>vs industry average of 42%</p></article>
        </section>

        <section className="partners section-pad reveal">
          <div className="partner-art"><div className="art-caption"><span>The Partners</span><small>Strictly Senior Execution</small></div></div>
          <div className="partners-copy"><p className="eyebrow">The people behind the work</p><h2>We deploy operators, not recent graduates.</h2>
            <p>The traditional consulting model relies on leverage: a senior partner sells the engagement, and junior analysts execute it.</p>
            <p>Point One rejects this structure. Our engagements are led and executed exclusively by seasoned operators—individuals who have built, scaled, and salvaged significant enterprises.</p>
            <p>This ensures that the advice you receive is forged in actual operational fires, not derived from theoretical textbooks. We move faster, diagnose accurately, and command the immediate respect of your executive team.</p>
            <a className="button button-outline" href="/contact">Meet the Leadership <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="cta-banner reveal"><p className="eyebrow eyebrow-light">The Next Step</p><h2>Ready to eliminate friction?</h2><a className="button button-light" href="/contact">Schedule a Consultation</a></section>
      </main>
      <SiteFooter />
    </>
  );
}
