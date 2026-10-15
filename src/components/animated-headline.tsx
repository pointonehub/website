"use client";

import { useEffect, useState } from "react";

const phrases = [
  "Business consulting for a modern world.",
  "Architecting precision in an era of noise.",
] as const;

export function AnimatedHeadline() {
  const [text, setText] = useState<string>(phrases[0]);
  const [activePhrase, setActivePhrase] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let phraseIndex = 0;
    let displayed: string = phrases[0];
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const target = phrases[phraseIndex];

      if (deleting) {
        displayed = displayed.slice(0, -1);
        setText(displayed);
        if (displayed.length === 0) {
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setActivePhrase(phraseIndex);
          deleting = false;
          timer = setTimeout(tick, 420);
          return;
        }
        timer = setTimeout(tick, 32);
        return;
      }

      if (displayed.length < target.length) {
        displayed = target.slice(0, displayed.length + 1);
        setText(displayed);
        timer = setTimeout(tick, 48);
        return;
      }

      deleting = true;
      timer = setTimeout(tick, 4200);
    };

    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <h1 aria-label={phrases[activePhrase]}>
      <span aria-hidden="true">{text}</span>
      <span className="headline-caret" aria-hidden="true" />
    </h1>
  );
}
