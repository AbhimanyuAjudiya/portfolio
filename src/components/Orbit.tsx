import { memo, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Shuffle, X } from 'lucide-react';
import { projects } from '../data/projects';

const Planets = memo(function Planets() {
  return (
    <svg className="planets" viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <radialGradient id="planet" cx=".32" cy=".12" r=".89">
          <stop stopColor="#fff2c9" /><stop offset=".2" stopColor="#ffbd96" />
          <stop offset=".53" stopColor="#da7d9f" /><stop offset=".78" stopColor="#6d4296" />
          <stop offset=".96" stopColor="#352760" /><stop offset="1" stopColor="#9464bb" />
        </radialGradient>
        <radialGradient id="moon" cx=".23" cy=".1" r=".9">
          <stop stopColor="#eee3ff" /><stop offset=".26" stopColor="#bca0ff" />
          <stop offset=".62" stopColor="#7860c6" /><stop offset=".96" stopColor="#302369" />
          <stop offset="1" stopColor="#7969dc" />
        </radialGradient>
        <linearGradient id="ring">
          <stop stopColor="#faaf94"/><stop offset=".38" stopColor="#ffdec3"/>
          <stop offset="1" stopColor="#8561ce"/>
        </linearGradient>
        <path id="spark" d="M0-15 Q1-1 12 0 Q1 1 0 15 Q-1 1-12 0 Q-1-1 0-15" />
      </defs>
      <g fill="none" stroke="currentColor" className="orbits" transform="rotate(-29 300 300)">
        <ellipse cx="302" cy="302" rx="334" ry="157" />
        <ellipse cx="302" cy="302" rx="375" ry="198" strokeDasharray="3 8" />
        <circle cx="10" cy="225" r="4" fill="currentColor" />
        <circle cx="574" cy="393" r="5" fill="currentColor" />
      </g>
      <g transform="translate(89 113) rotate(-25)">
        <ellipse rx="65" ry="10" fill="none" stroke="url(#ring)" strokeWidth="6" />
        <circle r="37" fill="url(#planet)" />
        <path d="M-65 0a65 10 0 0 0 130 0" fill="none" stroke="url(#ring)" strokeWidth="6" />
        <path d="M-71 0a71 14 0 0 0 142 0" fill="none" stroke="url(#ring)" />
      </g>
      <circle cx="549" cy="424" r="24" fill="url(#moon)" />
      <circle cx="512" cy="457" r="6" fill="url(#moon)" />
      <g fill="var(--spark)">
        <use href="#spark" x="571" y="177" />
        <use href="#spark" transform="translate(588 159) scale(.46)" />
        <use href="#spark" transform="translate(88 328) scale(.8)" />
        <use href="#spark" transform="translate(299 567) scale(.54)" />
      </g>
      <g fill="var(--accent)">
        <use href="#spark" transform="translate(233 51) scale(.63)" />
        <use href="#spark" transform="translate(553 317) scale(.53)" />
        <use href="#spark" transform="translate(46 512) scale(.4)" />
      </g>
    </svg>
  );
});

export default function Orbit() {
  const scene = useRef<HTMLDivElement>(null);
  const pilot = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; y: number; id: number; limit: number }>();
  const dragged = useRef(false);
  const [project, setProject] = useState<number | null>(null);
  const [moving, setMoving] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  // Let the planets follow the pointer without re-rendering the whole page.
  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)');
    function follow(event: globalThis.PointerEvent) {
      if (!motion.matches || !element || event.pointerType !== 'mouse') return;
      const x = (event.clientX / window.innerWidth - .5) * 28;
      const y = (event.clientY / window.innerHeight - .5) * 24;
      element.style.setProperty('--parallax', `translate(${x}px, ${y}px)`);
    }
    window.addEventListener('pointermove', follow);
    return () => window.removeEventListener('pointermove', follow);
  }, []);

  function move(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) dragged.current = true;
    const clamp = (n: number) => Math.max(-start.limit, Math.min(n, start.limit));
    setOffset({ x: clamp(event.clientX - start.x), y: clamp(event.clientY - start.y) });
  }
  function reset() {
    drag.current = undefined;
    setMoving(false);
    setOffset({ x: 0, y: 0 });
  }
  function close() {
    setProject(null);
    pilot.current?.focus({ preventScroll: true });
  }
  function discover() {
    setProject(project === null ? Math.floor(Math.random() * projects.length) : (project + 1) % projects.length);
  }

  const selected = project === null ? null : projects[project];
  return (
    <div ref={scene} className="orbit" onKeyDown={event => { if (event.key === 'Escape' && selected) close(); }}>
      <Planets />
      <button ref={pilot} type="button" className={moving ? 'pilot dragging' : 'pilot'}
        aria-label="Discover a project with the astronaut" aria-expanded={!!selected}
        style={{ transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.x / 8}deg)` }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          dragged.current = false;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, limit: event.currentTarget.clientWidth * .24 };
          setMoving(true);
        }}
        onPointerMove={move}
        onPointerUp={event => {
          // Touch browsers can suppress click after a drag. Handle the release exactly once.
          if (drag.current?.id === event.pointerId && dragged.current) discover();
        }}
        onLostPointerCapture={reset}
        onClick={event => { if (!dragged.current || event.detail === 0) discover(); }}>
        <img src="/astronaut.webp" width="960" height="960" draggable="false" alt="" />
      </button>
      {!selected && <div className="hint" aria-hidden="true">
        <svg viewBox="0 0 72 60" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8">
          <path d="M65 53C39 56 26 34 37 29C53 22 56 59 8 8m0 0 1 14M8 8l15 4"/>
        </svg>
        <span>Drag me!</span>
      </div>}
      {selected && <div key={selected.id} className="burst" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ transform: `rotate(${30 * i}deg)` }} />
        ))}
      </div>}
      <div role="status" className="discovery">
        {selected && <>
          <Link to={`/projects?project=${selected.id}`}>{selected.title} <ArrowUpRight /></Link>
          <button className="circle" onClick={discover} aria-label="Discover another project"><Shuffle /></button>
          <button className="circle" onClick={close} aria-label="Dismiss project"><X /></button>
        </>}
      </div>
    </div>
  );
}
