import { Lines } from '../Lines';

export function Story() {
  return (
    <section className="story" id="story">
      <h2><Lines lines={['بدينا بنص مليون،', 'والنص الثاني أنتم.']} marked={1} /></h2>
      <div className="story-text">
        <p>في 2018، صديقان من الرياض جمعهم حب القهوة ورأس مال نص مليون ريال. ومن هنا جاء اسمنا.</p>
        <p>اليوم نحمّص قهوتنا بنفسنا، ونقدّمها بجودة عالية وسعر مناسب، من الرياض إلى أول فرع لنا في لندن.</p>
      </div>
      <dl>
        <div><dd data-count="2018" data-from="1990">2018</dd><dt>سنة البداية</dt></div>
        <div><dd><span data-count="500">500</span> ألف</dd><dt>ريال، رأس المال</dt></div>
        <div><dd data-count="102">102</dd><dt>فرع في المملكة</dt></div>
      </dl>
    </section>
  );
}
