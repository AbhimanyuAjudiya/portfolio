import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Github, Linkedin, MapPin, Trophy, Youtube } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { FaTelegramPlane } from 'react-icons/fa';
import { SiNotion } from 'react-icons/si';
import { Link } from 'react-router-dom';
import Orbit from './Orbit';

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit',
});

function Location() {
  const [time, setTime] = useState(() => localTime.format());
  useEffect(() => {
    const timer = window.setInterval(() => setTime(localTime.format()), 10000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <a className="location" href="https://www.google.com/maps/place/Gujarat" target="_blank" rel="noopener noreferrer">
      <MapPin /> Gujarat, India <span>{time}</span>
    </a>
  );
}

export default function Home() {
  const skills = [
    'Java', 'TypeScript', 'JavaScript', 'Solidity', 'Rust', 'C++', 'React', 'Next.js', 'Spring Boot',
    'Node.js', 'Express.js', 'WebSocket', 'WebRTC', 'gRPC', 'OpenAPI', 'AWS', 'Docker', 'Kubernetes',
    'Kafka', 'Pub/Sub', 'Prometheus', 'Grafana', 'PostgreSQL', 'SQL', 'NoSQL', 'Sui Move'
  ];

  return (
    <div className="wrap">
      <section className="intro" aria-label="Introduction">
        <div className="hero">
          <div className="bio">
            <p className="greeting"><span aria-hidden="true">👋</span> Hi, I’m</p>
            <h1>Abhimanyu <span>Ajudiya.</span></h1>
            <p className="summary"><strong>Full-stack Software Engineer</strong> building backend systems, distributed services, and production web applications.</p>
            <Link className="award" to="/achievements">
              <Trophy /> Winner of three international hackathons <ArrowUpRight />
            </Link>
            <div className="actions">
              <Link to="/projects" className="button primary">Explore projects <ArrowRight /></Link>
              <a href="/Abhimanyu_Resume.pdf" target="_blank" rel="noopener noreferrer" className="button">
                Resume <Download />
              </a>
            </div>
          </div>
          <Orbit />
        </div>
        <div className="intro-base">
          <div className="socials">
            {[
              { icon: Github, href: 'https://github.com/AbhimanyuAjudiya', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/abhimanyu-ajudiya/', label: 'LinkedIn' },
              { icon: FaXTwitter, href: 'https://x.com/abhiii_aj', label: 'X (Twitter)' },
              { icon: SiNotion, href: 'https://hail-dresser-3f4.notion.site/Abhimanyu-Ajudiya-36550e63d24f809fbc3ec3db340d5f7d', label: 'Notion' },
              { icon: FaTelegramPlane, href: 'https://t.me/abhimanyu_aj', label: 'Telegram' },
              { icon: Youtube, href: 'https://www.youtube.com/@abhimanyuajudiya', label: 'YouTube' },
            ].map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer"
                aria-label={social.label} title={social.label}>
                <social.icon size={21} aria-hidden="true" />
              </a>
            ))}
          </div>
          <a className="scroll" href="#about"><ArrowDown /> Scroll to explore</a>
          <Location />
        </div>
      </section>
      <section id="about" className="chapter" tabIndex={-1}>
        <h2>About me</h2>
        <div className="prose">
          <p>I'm a full-stack software engineer with experience building backend systems, distributed services, and production web applications. I work across Java, TypeScript, Node.js, React, PostgreSQL, AWS, and Docker, designing scalable backend architectures, event-driven systems, authentication, and cloud deployments.</p>
          <p>At SuiSign I shipped a production document-signing platform end to end, and at Skepsis I built oracle-backed prediction market infrastructure.</p>
          <p>I've won three international hackathons, including Sui Overflow 2025 ($30K, among 3,000+ developers), by shipping production-grade systems under tight deadlines. When I'm not building, I'm solving LeetCode problems (280+ solved) or digging into system design.</p>
          <Link className="text-link" to="/experience">View experience <ArrowRight /></Link>
        </div>
      </section>
      <section className="chapter">
        <h2>Why hire me?</h2>
        <div className="prose">
          <p>I'm genuinely obsessed with building. Most of my day goes into coding, learning new systems, and building things that actually matter. I love difficult problems because they push me to grow fast.</p>
          <p>You can give me something completely unfamiliar with a hard deadline, and I'll still find a way to figure it out and ship it. That hunger to learn and execute is probably my biggest strength.</p>
          <p>I'm not someone who wants to stay comfortable. I want to work with ambitious people, solve hard technical problems, and build products that have real impact. If you're betting on me, you're betting on someone who's going to outwork, outlearn, and keep compounding every single month.</p>
          <Link className="button primary" to="/contact">Get in touch <ArrowUpRight /></Link>
        </div>
      </section>
      <section className="chapter">
        <h2>Tech stack</h2>
        <ul className="tags">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
      </section>
    </div>
  );
}
