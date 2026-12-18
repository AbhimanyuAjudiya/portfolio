import { useEffect, useRef, type CSSProperties } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { projects, type Project } from '../data/projects';

function Planet({ index }: { index: number }) {
  const style = { '--hue': (258 + index * 137) % 360, '--tilt': `${index % 2 ? 24 : -24}deg` } as CSSProperties;
  return <span aria-hidden="true" className="world" style={style} />;
}

function Details({ project }: { project: Project }) {
  return (
    <div className="project-copy" key={project.id} aria-live="polite">
      <h2 id="project-title">{project.title}</h2>
      <p>{project.description}</p>
      <ul className="tags">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
      <div className="actions">
        {project.demoUrl && <a className="button primary" target="_blank" rel="noopener noreferrer" href={project.demoUrl}>
          {project.id === 'darkpool' ? 'Read docs' : 'Visit site'} <ArrowUpRight />
        </a>}
        {project.githubUrl && <a className="button" target="_blank" rel="noopener noreferrer" href={project.githubUrl}>
          Code <Github />
        </a>}
      </div>
    </div>
  );
}

export default function Projects() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const index = projects.findIndex(item => item.id === params.get('project'));
  const dialog = useRef<HTMLDialogElement>(null);
  const open = index !== -1;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open) element.showModal();
    else element.close();
  }, [open]);

  function change(step: number) {
    const next = projects[(index + step + projects.length) % projects.length];
    setParams({ project: next.id }, { replace: true, state });
    dialog.current?.scrollTo(0, 0);
  }

  function close() {
    if (state?.fromProjects) navigate(-1);
    else setParams({}, { replace: true });
  }

  return (
    <>
      <h1>My projects<span>.</span></h1>
      <p className="lede">A showcase of my recent work and side projects</p>
      {projects.map((project, i) => (
        <button key={project.id} className="project-row" aria-haspopup="dialog"
          onClick={() => setParams({ project: project.id }, { state: { fromProjects: true } })}>
          <Planet index={i} />
          <span>{project.title}</span>
          <span className="tools">{project.technologies.slice(0, 2).join(' · ')}</span>
          <ArrowUpRight />
        </button>
      ))}
      <dialog ref={dialog} aria-labelledby="project-title" onCancel={event => { event.preventDefault(); close(); }}
        onKeyDown={event => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === 'ArrowLeft') change(-1);
          if (event.key === 'ArrowRight') change(1);
        }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        {open && <div className="project-view">
          <div className="project-controls">
            <button className="circle" onClick={() => change(-1)} aria-label="Previous project"><ArrowLeft /></button>
            <span className="index">{index + 1} / {projects.length}</span>
            <button className="circle" onClick={() => change(1)} aria-label="Next project"><ArrowRight /></button>
            <Planet index={index} />
            <button className="circle" onClick={close} aria-label="Close project"><X /></button>
          </div>
          <Details project={projects[index]} />
        </div>}
      </dialog>
    </>
  );
}
