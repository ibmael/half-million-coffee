import { APP_PHOTOS, LINKS } from '../data';
import { Lines } from '../Lines';

export function GetApp() {
  return (
    <section className="app" id="app">
      <div className="app-text">
        <h2><Lines lines={['نصّك الثاني', 'على بُعد ضغطة.']} marked={1} /></h2>
        <p>اطلب قبل توصل، واجمع نقاطك مع كل كوب.</p>
        <div className="app-links"><a className="button button-big" href={LINKS.ios}>للآيفون</a><a className="button button-big" href={LINKS.android}>للأندرويد</a></div>
      </div>
      <div className="app-phones">
        <i aria-hidden="true" />
        <img src={APP_PHOTOS[1]} alt="قائمة المشروبات في تطبيق هاف مليون" loading="lazy" />
        <img src={APP_PHOTOS[0]} alt="صفحة طلب مشروب في تطبيق هاف مليون" loading="lazy" />
      </div>
    </section>
  );
}
