import { render } from 'preact';
import { App } from './App.jsx';
import { currentTheme } from './components/shared/ThemeToggle.jsx';
import './styles/tokens.css';
import './styles/base.css';
import './styles/shell.css';
import './styles/slide.css';
import './styles/pages.css';
import './styles/polish.css';
import './styles/figures.css';

document.documentElement.dataset.theme = currentTheme();
render(<App />, document.getElementById('app'));
