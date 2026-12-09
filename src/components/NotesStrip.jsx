import { noteWords } from '../data.js';

export default function NotesStrip() {
  const row = (hidden) => (
    <ul className="strip-row" aria-hidden={hidden || undefined}>
      {noteWords.map((w) => <li key={w}>{w}</li>)}
    </ul>
  );
  return (
    <div className="strip" role="group" aria-label="Flavours you may taste in our coffee: bergamot, toffee, cocoa nib, apricot, hazelnut, molasses, white peach, cedar, red apple, honey">
      <div className="strip-track">{row(false)}{row(true)}</div>
    </div>
  );
}
