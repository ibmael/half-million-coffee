import { useState } from 'react';
import { PLACES } from '../data';
import { Lines } from '../Lines';

export function Places() {
  const [open, setOpen] = useState(0);
  return (
    <section className="places" id="places">
      <div className="places-head">
        <h2><Lines lines={['القهوة نصها طعم،', 'ونصها مكان.']} marked={1} /></h2>
        <p>في البر، أو وسط البحر، أو بين النخل. اختر جلستك.</p>
      </div>
      <div className="places-row">
        {PLACES.map((p, i) => (
          <button type="button" className="place" key={p.id} aria-pressed={i === open}
            onClick={() => setOpen(i)} onFocus={() => setOpen(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(i); }}>
            <img src={p.photo} alt="" loading="lazy" />
            <span className="place-text"><b>{p.name}</b><span>{p.line}</span></span>
          </button>
        ))}
      </div>
    </section>
  );
}
