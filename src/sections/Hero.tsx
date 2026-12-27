import { useEffect, useRef, useState } from 'react';
import { DRINKS } from '../data';
import { Halves } from '../Halves';

const HOLD_MS = 4800;

export function Hero({ drink, onPick }: { drink: number; onPick: (i: number) => void }) {
  const item = DRINKS[drink];
  const [touring, setTouring] = useState(true);
  const turns = useRef(0);

  // Shows each drink once, returns to the first and rests. Any interaction ends the tour.
  useEffect(() => {
    if (!touring || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => {
      turns.current += 1;
      onPick((drink + 1) % DRINKS.length);
      if (turns.current === DRINKS.length) setTouring(false);
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [drink, touring, onPick]);

  // Load the other photos early so the halves never meet on an empty frame.
  useEffect(() => { DRINKS.forEach((d) => { new Image().src = d.photo; }); }, []);

  return (
    <section className="hero" id="top" onPointerEnter={(e) => { if (e.pointerType === 'mouse' && turns.current > 0) setTouring(false); }}>
      <div className="hero-text">
        <h1><span className="line"><span>نصّك الثاني،</span></span> <span className="line" key={item.id}><span className="swap"><mark>{item.name}</mark></span></span></h1>
        <p key={item.id} className="swap-text">{item.line}</p>
        <div className="hero-actions">
          <a className="button button-big" href="#app">اطلبها الحين</a>
          <a className="link" href="#branches">لقّ أقرب فرع</a>
        </div>
        <div className="picks" role="group" aria-label="اختر مشروبك">
          {DRINKS.map((d, i) => (
            <button type="button" key={d.id} aria-label={d.name} aria-pressed={i === drink} onClick={() => { setTouring(false); onPick(i); }}>
              <img src={d.photo} alt="" style={{ objectPosition: d.focus }} />
            </button>
          ))}
        </div>
      </div>
      <div className="hero-photo">
        <div className="hero-frame"><Halves photo={item.photo} alt={item.name} focus={item.focus} /></div>
        <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="60" />
          <g className="stamp-ring">
            <path id="ring" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" fill="none" />
            <text><textPath href="#ring">قهوة بروح سعودية، من الرياض، بكل حب</textPath></text>
          </g>
          <text className="stamp-half" x="60" y="75" textAnchor="middle">½</text>
        </svg>
      </div>
    </section>
  );
}
