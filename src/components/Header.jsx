const links = [['Roasts', '#roasts'], ['Process', '#process'], ['Drinks', '#drinks'], ['Visit', '#visit']];

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="Kiln and Crema, home">
          Kiln <span aria-hidden="true">&amp;</span> Crema
        </a>
        <nav aria-label="Main">
          <ul className="nav-list">
            {links.map(([label, href]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
