import { useEffect, useRef, useState } from 'react';
import { journeys } from '../../content/journeys';
import { Section, SectionHead } from '../../site/ui';
import './GrowingTogether.css';

/**
 * The client's growth and Nomad's, side by side, step by step. Bars grow out from the
 * centre line when the section comes into view and each time another path is picked.
 * All the words live in src/content/journeys.js.
 */
export default function GrowingTogether({ number }) {
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState(() => !('IntersectionObserver' in window));
  const ref = useRef(null);
  const path = journeys.paths[current];

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <Section id="growing-together" tone="warm">
      <SectionHead number={number} eyebrow={journeys.eyebrow} title={journeys.headline} intro={journeys.intro} split />
      <div className="gt-pick">
        {journeys.paths.map((p, i) => (
          <button key={p.name} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
            {p.name}
          </button>
        ))}
      </div>
      <p className="gt-intro">{path.intro}</p>
      <div ref={ref} className={seen ? 'gt-path gt-seen' : 'gt-path'} key={path.name}>
        <div className="gt-heads">
          <span>{journeys.themHeading}</span>
          <span>{journeys.usHeading}</span>
        </div>
        <ol>
          {path.steps.map((step, i) => (
            <li key={step.name} className={step.status === 'Planned' ? 'gt-planned' : undefined} style={{ '--i': i }}>
              <div className="gt-mid">
                <h3>{step.name}</h3>
                <span>{step.when}</span>
                <span className="gt-status">{step.status}</span>
              </div>
              <div className="gt-them">
                <div className="gt-bar" style={{ width: `${step.size[0]}%` }} />
                <span className="gt-only-sr">{journeys.themHeading}: </span>
                {step.them}
              </div>
              <div className="gt-us">
                <div className="gt-bar" style={{ width: `${step.size[1]}%` }} />
                <span className="gt-only-sr">{journeys.usHeading}: </span>
                {step.us}
              </div>
              <p className="gt-next">
                {journeys.nextLabel} {step.next}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <p className="gt-note">{journeys.note}</p>
    </Section>
  );
}
