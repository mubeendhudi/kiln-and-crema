import Heading from './Heading.jsx';
import Reveal from './Reveal.jsx';
import { drinks } from '../data.js';

export default function Drinks() {
  return (
    <section className="drinks" id="drinks" aria-labelledby="drinks-title">
      <div className="wrap drinks-grid">
        <Reveal className="section-head">
          <p className="eyebrow">On the bar</p>
          <Heading id="drinks-title" text="What we pour" />
          <p className="section-sub">A short list, made properly. Ask the bar what is on the filter today.</p>
        </Reveal>
        <ul className="drink-list">
          {drinks.map(([name, text], i) => (
            <Reveal as="li" key={name} delay={(i % 3) * 70}>
              <h3>{name}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
