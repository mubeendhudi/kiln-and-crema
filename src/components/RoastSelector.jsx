import { useRef, useState } from 'react';
import Heading from './Heading.jsx';
import Reveal from './Reveal.jsx';
import { roasts } from '../data.js';

function Bean({ color }) {
  return (
    <svg className="bean" viewBox="0 0 120 160" aria-hidden="true">
      <ellipse cx="60" cy="80" rx="46" ry="68" fill={color} transform="rotate(18 60 80)" />
      <path d="M44 20c26 30-22 52 6 82s-4 40 8 42" transform="rotate(18 60 80)" fill="none" stroke="rgba(0,0,0,.45)" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="42" cy="52" rx="8" ry="20" fill="#fff" opacity=".14" transform="rotate(18 60 80)" />
    </svg>
  );
}

export default function RoastSelector() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  const go = (i, focus) => {
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e, i) => {
    const n = roasts.length;
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next !== null) { e.preventDefault(); go(next, true); }
  };

  return (
    <section className="roasts" id="roasts" aria-labelledby="roasts-title">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Three ways to roast a bean</p>
          <Heading id="roasts-title" text="Choose your roast" />
          <p className="section-sub">Pick one and watch the notes change. Use the arrow keys to move between roasts.</p>
        </Reveal>

        <Reveal className="roast-widget">
          <div className="tablist" role="tablist" aria-label="Roast level">
            {roasts.map((r, i) => (
              <button
                key={r.id}
                ref={(el) => (tabRefs.current[i] = el)}
                id={`tab-${r.id}`}
                className="tab"
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls={`panel-${r.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => go(i, false)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {r.name}
              </button>
            ))}
          </div>

          {roasts.map((r, i) => (
            <div
              key={r.id}
              id={`panel-${r.id}`}
              className="panel"
              data-roast={r.id}
              role="tabpanel"
              aria-labelledby={`tab-${r.id}`}
              tabIndex={0}
              hidden={active !== i}
            >
              <div className="panel-top">
                <div>
                  <h3>{r.name} roast</h3>
                  <p className="panel-intro">{r.intro}</p>
                </div>
                <div className="panel-bean">
                  <Bean color={r.bean} />
                  <p className="level" aria-label={`Roast level ${r.level} of 3`}>
                    {[1, 2, 3].map((d) => <span key={d} className={d <= r.level ? 'dot on' : 'dot'} aria-hidden="true" />)}
                  </p>
                </div>
              </div>
              <dl className="facts">
                <div><dt>Origin</dt><dd>{r.origin}</dd></div>
                <div><dt>Tasting notes</dt><dd>{r.notes}</dd></div>
                <div><dt>Best brewed as</dt><dd>{r.brew}</dd></div>
              </dl>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
