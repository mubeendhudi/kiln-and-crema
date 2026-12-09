/** Original top-down latte-art illustration: saucer, cup, crema and a poured rosetta. */
export default function LatteArt() {
  return (
    <svg viewBox="0 0 440 440" role="img" aria-label="Illustration of a cup of coffee seen from above, with a leaf pattern poured in milk foam and curls of steam">
      <defs>
        <radialGradient id="crema" cx="50%" cy="42%" r="60%">
          <stop offset="0" stopColor="#c0813f" />
          <stop offset="0.65" stopColor="#8f5226" />
          <stop offset="1" stopColor="#5f3015" />
        </radialGradient>
        <radialGradient id="saucer" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#fbf3e2" />
          <stop offset="1" stopColor="#e2d1b0" />
        </radialGradient>
      </defs>

      <circle cx="220" cy="226" r="196" fill="#000" opacity=".25" />
      <circle cx="220" cy="220" r="196" fill="url(#saucer)" />
      <circle cx="220" cy="220" r="196" fill="none" stroke="#1f1510" strokeOpacity=".14" strokeWidth="2" />
      <circle cx="220" cy="220" r="170" fill="none" stroke="#d9622b" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <circle cx="220" cy="220" r="138" fill="#fffaf0" />
      <circle cx="220" cy="220" r="138" fill="none" stroke="#1f1510" strokeOpacity=".2" strokeWidth="2" />
      <circle cx="220" cy="220" r="118" fill="url(#crema)" />
      <circle cx="220" cy="220" r="118" fill="none" stroke="#3b1c0b" strokeOpacity=".5" strokeWidth="3" />

      {/* handle */}
      <path d="M352 188c34-4 56 14 56 38s-22 40-56 36" fill="none" stroke="#fffaf0" strokeWidth="20" strokeLinecap="round" />
      <path d="M352 188c34-4 56 14 56 38s-22 40-56 36" fill="none" stroke="#1f1510" strokeOpacity=".16" strokeWidth="2" strokeLinecap="round" transform="translate(0 -10)" opacity="0" />

      {/* rosetta: stacked leaves along a centre stem */}
      <g fill="#f9efdc">
        <path d="M220 318c-34-6-58-22-58-42 0-13 11-21 24-21 15 0 26 9 34 24 8-15 19-24 34-24 13 0 24 8 24 21 0 20-24 36-58 42z" transform="translate(220 300) scale(.85 .72) translate(-220 -300)" />
        <path d="M220 284c-29-5-48-18-48-34 0-11 9-18 20-18 13 0 22 8 28 20 6-12 15-20 28-20 11 0 20 7 20 18 0 16-19 29-48 34z" />
        <path d="M220 246c-24-4-40-15-40-29 0-9 8-15 17-15 11 0 19 7 23 17 4-10 12-17 23-17 9 0 17 6 17 15 0 14-16 25-40 29z" />
        <path d="M220 210c-19-3-31-12-31-23 0-8 6-12 14-12 9 0 14 6 17 14 3-8 8-14 17-14 8 0 14 4 14 12 0 11-12 20-31 23z" />
        <path d="M220 176c-13-2-21-8-21-16 0-6 5-9 10-9 6 0 9 4 11 10 2-6 5-10 11-10 5 0 10 3 10 9 0 8-8 14-21 16z" />
      </g>
      <path d="M220 118v196" stroke="#5f3015" strokeWidth="4" strokeLinecap="round" opacity=".8" />

      {/* steam */}
      <g className="steam" fill="none" stroke="#f4ead8" strokeWidth="5" strokeLinecap="round" opacity=".5">
        <path d="M176 82c-14-14 14-26 0-42" />
        <path d="M220 70c-14-14 14-26 0-42" style={{ animationDelay: '.6s' }} />
        <path d="M264 82c-14-14 14-26 0-42" style={{ animationDelay: '1.2s' }} />
      </g>
    </svg>
  );
}
