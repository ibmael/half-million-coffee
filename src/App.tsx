import { useRef, useState, type CSSProperties } from 'react';
import { DRINKS, LINKS, LOGO } from './data';
import { Hero } from './sections/Hero';
import { Story } from './sections/Story';
import { Places } from './sections/Places';
import { Branches } from './sections/Branches';
import { GetApp } from './sections/GetApp';
import { Meet } from './sections/Meet';
import { useMotion } from './useMotion';

const SAYINGS = ['من الرياض، بكل حب', 'نصّك الثاني', 'قهوة حلوة للجميع', 'خلّ يومك هاف'];

export function App() {
  const root = useRef<HTMLDivElement>(null);
  const [drink, setDrink] = useState(0);
  useMotion(root);

  return (
    <div className="page" ref={root} style={{ '--accent': DRINKS[drink].accent } as CSSProperties}>
      <p className="notice">تصميم تجريبي شخصي، وليس الموقع الرسمي لهاف مليون. <a href="https://www.halfm.sa/ar-SA">الموقع الرسمي</a></p>
      <header className="bar">
        <a href="#top"><img src={LOGO} alt="هاف مليون" /></a>
        <nav aria-label="أقسام الصفحة">
          <a href="#story">حكايتنا</a>
          <a href="#places">تجاربنا</a>
          <a href="#branches">فروعنا</a>
        </nav>
        <a className="button" href="#app">حمّل التطبيق</a>
      </header>
      <main>
        <Hero drink={drink} onPick={setDrink} />
        <div className="ribbon" aria-hidden="true">
          {[0, 1].map((copy) => <p key={copy}>{[...SAYINGS, ...SAYINGS].map((s, i) => <span key={i}>{s}<b>½</b></span>)}</p>)}
        </div>
        <Story />
        <Places />
        <Branches />
        <GetApp />
        <Meet />
      </main>
      <footer className="foot">
        <img src={LOGO} alt="" />
        <p><a href="tel:+966920016232" dir="ltr">9200 16232</a><a href="mailto:customercare@halfm.sa">customercare@halfm.sa</a><a href={LINKS.branches}>كل الفروع</a></p>
        <small>هذه الصفحة تمرين تصميم غير رسمي، ولا علاقة لها بشركة هاف مليون. الاسم والشعار وصور المنتجات والأماكن ملك لأصحابها.</small>
      </footer>
    </div>
  );
}
