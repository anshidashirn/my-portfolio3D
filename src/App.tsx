
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ThreeBackground from './components/ThreeBackground';
import './styles/global.css';

function App() {
  return (
    <div className="App">
      <ThreeBackground />
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'rgba(10, 10, 10, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div className="container" style={{ height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff' }}>ASP<span style={{ color: 'var(--color-primary)' }}>.</span></h1>
          <ul style={{ display: 'flex', gap: '2rem' }}>
            <li><a href="#" style={{ fontSize: '0.9rem' }}>Home</a></li>
            <li><a href="#about" style={{ fontSize: '0.9rem' }}>About</a></li>
            <li><a href="#skills" style={{ fontSize: '0.9rem' }}>Skills</a></li>
            <li><a href="#projects" style={{ fontSize: '0.9rem' }}>Projects</a></li>
            <li><a href="#contact" style={{ fontSize: '0.9rem' }}>Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid #222', color: '#666' }}>
        <p>© {new Date().getFullYear()} Anshida Shirin P. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
