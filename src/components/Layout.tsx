import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../contexts/useTheme';

const routes = [
  ['/', 'Home'], ['/projects', 'Projects'], ['/experience', 'Experience'],
  ['/achievements', 'Achievements'], ['/contact', 'Contact'],
];

function Sound() {
  const audio = useRef<AudioContext>();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const chime = (event: MouseEvent) => {
      const context = audio.current;
      if (!context || !(event.target instanceof Element) || !event.target.closest('button, a, summary')) return;
      const note = context.createOscillator();
      const volume = context.createGain();
      const now = context.currentTime;
      note.frequency.value = event.target.closest('a') ? 659 : 494;
      volume.gain.setValueAtTime(0, now);
      volume.gain.linearRampToValueAtTime(0.045, now + 0.012);
      volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      note.connect(volume).connect(context.destination);
      note.start(now);
      note.stop(now + 0.35);
    };
    document.addEventListener('click', chime, true);
    return () => document.removeEventListener('click', chime, true);
  }, [enabled]);

  useEffect(() => () => { void audio.current?.close(); }, []);

  if (!window.AudioContext) return null;
  return (
    <button type="button" className="sound" aria-label="Interface sounds" aria-pressed={enabled}
      onClick={() => {
        audio.current ??= new AudioContext();
        if (enabled) void audio.current.suspend();
        else void audio.current.resume();
        setEnabled(!enabled);
      }}>
      <span className="wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      <span>Sound {enabled ? 'on' : 'off'}</span>
    </button>
  );
}

function Header() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  const navigation = routes.map(([path, label]) => (
    <NavLink key={path} to={path} end onClick={() => setOpen(false)}>{label}</NavLink>
  ));

  return (
    <header className="masthead wrap" ref={header}>
      <Link to="/" className="logo" aria-label="AJ home">
        AJ<span>.</span>
      </Link>
      <nav className="desktop" aria-label="Main">{navigation}</nav>
      <div className="controls">
        <Sound />
        <button className="circle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={toggleTheme}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
        <button ref={toggle} className="menu circle" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Main">
        {navigation}
      </nav>
    </header>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);

  useLayoutEffect(() => {
    const title = routes.find(([path]) => path === pathname)?.[1] ?? 'Portfolio';
    document.title = `${title} · Abhimanyu Ajudiya`;
    if (previous.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.current?.focus({ preventScroll: true });
      previous.current = pathname;
    }
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main tabIndex={-1} id="main" ref={main}>
        <div key={pathname} className={pathname === '/' ? 'home' : 'page wrap'}>{children}</div>
      </main>
      <footer className="wrap">
        <Link to="/">Abhimanyu Ajudiya</Link>
        {pathname === '/contact' ? <Link to="/projects">Explore projects <ArrowUpRight /></Link>
          : <Link to="/contact">Get in touch <ArrowUpRight /></Link>}
      </footer>
    </>
  );
}
