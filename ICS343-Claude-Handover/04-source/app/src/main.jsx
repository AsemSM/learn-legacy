import { render } from 'preact';
import { useState, useEffect } from 'react';
import { slides } from './content.js';
import { SlideView } from './components/SlideView.jsx';
import { Nav } from './components/Nav.jsx';
import './tokens.css';
import './app.css';

function App() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'ArrowRight') setI((n) => Math.min(n + 1, slides.length - 1));
      if (e.key === 'ArrowLeft') setI((n) => Math.max(n - 1, 0));
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, []);
  return (
    <main class="stage">
      <SlideView slide={slides[i]} />
      <Nav index={i} total={slides.length} onGo={setI} />
    </main>
  );
}

render(<App />, document.getElementById('app'));
