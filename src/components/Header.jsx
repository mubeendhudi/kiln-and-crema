import { useEffect, useRef, useState } from 'react';

const links = [['Roasts', '#roasts'], ['Process', '#process'], ['Drinks', '#drinks'], ['Visit', '#visit']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  // Close with Escape (and return focus to the button); close if the window grows to desktop width.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    };
    const mq = window.matchMedia('(min-width: 48rem)');
    const onChange = () => { if (mq.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onChange); };
  }, [open]);

  return (
    <header className={`site-header${open ? ' menu-open' : ''}`}>
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="Kiln and Crema, home" onClick={() => setOpen(false)}>
          Kiln <span aria-hidden="true">&amp;</span> Crema
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
        </button>

        <nav id="site-nav" className="site-nav" aria-label="Main">
          <ul className="nav-list">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={label === 'Visit' ? 'nav-visit' : undefined} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
