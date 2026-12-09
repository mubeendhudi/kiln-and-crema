import Heading from './Heading.jsx';
import Reveal from './Reveal.jsx';
import SpotlightCard from './reactbits/SpotlightCard.jsx';
import { hours } from '../data.js';

export default function Visit() {
  return (
    <section className="visit" id="visit" aria-labelledby="visit-title">
      <div className="wrap visit-grid">
        <Reveal>
          <p className="eyebrow">Come and sit</p>
          <Heading id="visit-title" text="Visit the café" />
          <p className="section-sub">
            Kiln &amp; Crema is a concept, so there is no real door to knock on. The details beside this are placeholders that show how the section would work.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <SpotlightCard className="visit-card" spotlightColor="#d9622b" intensity={0.12}>
            <h3>Hours (placeholder)</h3>
            <dl className="hours">
              {hours.map(([d, t]) => (
                <div key={d}><dt>{d}</dt><dd>{t}</dd></div>
              ))}
            </dl>
            <h3>Address (placeholder)</h3>
            <address>
              [Street number] [Street name]<br />
              [City], [Postcode]
            </address>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
