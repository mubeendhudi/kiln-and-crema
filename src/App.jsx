import Noise from './components/reactbits/Noise.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import NotesStrip from './components/NotesStrip.jsx';
import RoastSelector from './components/RoastSelector.jsx';
import Process from './components/Process.jsx';
import Drinks from './components/Drinks.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Noise opacity={0.04} fixed zIndex={100} />
      <Header />
      <main id="main">
        <Hero />
        <NotesStrip />
        <RoastSelector />
        <Process />
        <Drinks />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
