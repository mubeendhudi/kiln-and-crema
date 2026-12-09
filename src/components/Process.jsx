import Heading from './Heading.jsx';
import Reveal from './Reveal.jsx';
import { steps } from '../data.js';

export default function Process() {
  return (
    <section className="process" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">From farm to cup</p>
          <Heading id="process-title" text="Three slow steps" />
        </Reveal>
        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal as="li" className="step" key={s.n} delay={i * 80}>
              <span className="step-num" aria-hidden="true">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
