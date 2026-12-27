import type { CSSProperties } from 'react';
import { BRANCH_PHOTO, LINKS, REGIONS } from '../data';
import { Lines } from '../Lines';

export function Branches() {
  return (
    <section className="branches" id="branches">
      <div>
        <h2><Lines lines={['وين ما تكون،', 'حنّا قريبين.']} marked={1} /></h2>
        <ul>
          {REGIONS.map((r) => (
            <li key={r.id} style={{ '--share': r.count / REGIONS[0].count } as CSSProperties}><span>{r.name}</span><i aria-hidden="true" /><b>{r.count}</b></li>
          ))}
        </ul>
        <a className="button button-big" href={LINKS.branches}>اكتشف أقرب فرع</a>
      </div>
      <div className="branches-photo"><img src={BRANCH_PHOTO} alt="فرع هاف مليون بواجهة زجاجية نعناعية" loading="lazy" /></div>
    </section>
  );
}
