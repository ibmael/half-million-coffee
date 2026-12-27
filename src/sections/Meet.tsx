import { DRINKS, LINKS } from '../data';

const CUP = DRINKS[1];

/** The closing idea: scrolling joins the two halves of one cup. */
export function Meet() {
  return (
    <section className="meet">
      <div className="meet-stage">
        <h2><span>إنت نص،</span> <span>وقهوتنا نص.</span></h2>
        <div className="meet-cup">
          <img className="half half-a" src={CUP.photo} alt="كوب آيسكريم فانيلا كوكيز" loading="lazy" />
          <img className="half half-b" src={CUP.photo} alt="" loading="lazy" />
        </div>
        <a className="button button-big" href={LINKS.branches}>خلّنا نلتقي</a>
      </div>
    </section>
  );
}
