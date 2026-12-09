import SplitText from './reactbits/SplitText.jsx';
import Magnet from './reactbits/Magnet.jsx';
import LatteArt from './LatteArt.jsx';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow load" style={{ '--d': 0 }}>Small-batch roastery &amp; café</p>
          <h1 id="hero-title">
            <SplitText className="h1-line" tag="span" text="Coffee that takes" splitType="words" trigger="load" delay={90} duration={1} textAlign="left" />{' '}
            <SplitText className="h1-line h1-accent" tag="span" text="its time." splitType="chars" trigger="load" delay={45} duration={1} textAlign="left" />
          </h1>
          <p className="lede load" style={{ '--d': 3 }}>
            We roast in small lots, rest every bag, and pull each shot as if it were the only one that day. Slow on purpose, and you can taste it.
          </p>
          <div className="hero-actions load" style={{ '--d': 4 }}>
            <Magnet padding={60} magnetStrength={4}>
              <a className="btn" href="#roasts">Choose your roast</a>
            </Magnet>
            <a className="link-arrow" href="#visit">Find the café</a>
          </div>
        </div>

        <div className="hero-art load" style={{ '--d': 2 }}>
          <div className="hero-art-frame"><LatteArt /></div>
          <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
            <defs><path id="stamp-circle" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
            <circle cx="60" cy="60" r="58" fill="#d9622b" />
            <text fontSize="11.5" fontWeight="700" letterSpacing="3.2" fill="#1f1510">
              <textPath href="#stamp-circle">SMALL BATCH · SLOW ROASTED · REST·</textPath>
            </text>
            <circle cx="60" cy="60" r="16" fill="#1f1510" />
            <circle cx="60" cy="60" r="6" fill="#d9622b" />
          </svg>
          <p className="art-note">Concept illustration, drawn for this project.</p>
        </div>
      </div>
    </section>
  );
}
