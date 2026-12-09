import BlurText from './reactbits/BlurText.jsx';

/** Section title: ReactBits BlurText inside a real level-2 heading. */
export default function Heading({ id, text, className = '' }) {
  return (
    <div role="heading" aria-level={2} id={id} className={`h2 ${className}`}>
      <BlurText text={text} delay={120} animateBy="words" direction="bottom" stepDuration={0.4} blur={8} distance={28} />
    </div>
  );
}
