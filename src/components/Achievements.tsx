import { ArrowUpRight, Trophy, Star } from 'lucide-react';
import { achievements } from '../data/achievements';

export default function Achievements() {
  return (
    <>
      <h1>Achievements<span>.</span></h1>
      <p className="lede">Hackathon wins, recognitions, and milestones along the way</p>
      <div className="milestones">
        {achievements.map(item => (
          <article key={item.id}>
            {item.prize ? <Trophy /> : <Star />}
            <h2>{item.title}</h2>
            {item.prize && <strong>{item.prize}</strong>}
            <p>{item.description}</p>
            {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer"
              className="text-link" aria-label={`View proof for ${item.title}`}>
              View proof <ArrowUpRight />
            </a>}
          </article>
        ))}
      </div>
    </>
  );
}
