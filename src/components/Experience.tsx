import { ArrowUpRight, Plus } from 'lucide-react';
import { experiences, education, certifications } from '../data/experience';

export default function Experience() {
  return (
    <>
      <h1>Experience<span>.</span></h1>
      <p className="lede">My professional journey and career highlights</p>
      {experiences.map(job => (
        <article className="chapter job" key={job.id}>
          <div>
            <h2>{job.companyUrl
              ? <a href={job.companyUrl} target="_blank" rel="noopener noreferrer">{job.company} <ArrowUpRight /></a>
              : job.company}</h2>
            <p>{job.duration}</p>
          </div>
          <div className="prose">
            <h3>{job.role}</h3>
            <p>{job.description}</p>
            {job.highlights && <details>
              <summary>Highlights <Plus /></summary>
              <ul>{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
            </details>}
            {job.links && <div className="actions">{job.links.map(link => (
              <a className="text-link" key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label} <ArrowUpRight />
              </a>
            ))}</div>}
            <ul className="tags">{job.technologies?.map(tech => <li key={tech}>{tech}</li>)}</ul>
          </div>
        </article>
      ))}
      <section className="chapter">
        <h2>Education</h2>
        <div className="records">{education.map(item => (
          <div key={item.id}>
            <h3>{item.institution}</h3>
            <p>{item.degree}</p>
            <p>{item.location} · {item.duration}</p>
          </div>
        ))}</div>
      </section>
      <section className="chapter">
        <h2>Certifications</h2>
        <div className="records">{certifications.map(item => (
          <div key={item.id}>
            <h3><a href={item.url} target="_blank" rel="noopener noreferrer">{item.title} <ArrowUpRight /></a></h3>
            <p>{item.issuer} · {item.date}</p>
          </div>
        ))}</div>
      </section>
    </>
  );
}
