import { useEffect, useRef, useState } from 'react';
import { Layers3, Cpu, Workflow } from 'lucide-react';

const icons = [Layers3, Cpu, Workflow];

export default function Architecture({ story, scroller }) {
  const [active, setActive] = useState(0);
  const section = useRef(null);

  // When the stack fits, hold it on screen for three stops of native scrolling.
  function travel() {
    const node = section.current;
    return node.offsetHeight - node.firstElementChild.offsetHeight;
  }
  useEffect(() => {
    const pane = scroller.current;
    function sync() {
      const distance = travel();
      if (distance > 0) {
        const progress = (pane.scrollTop - section.current.offsetTop) / distance;
        setActive(Math.min(2, Math.max(0, Math.round(progress * 2))));
      }
    }
    const resize = new ResizeObserver(sync);
    resize.observe(section.current);
    pane.addEventListener('scroll', sync);
    return () => {
      resize.disconnect();
      pane.removeEventListener('scroll', sync);
    };
  }, [scroller]);

  function choose(i) {
    const distance = travel();
    if (distance > 0) scroller.current.scrollTo({ top: section.current.offsetTop + distance * i / 2 });
    else setActive(i);
  }

  return (
    <section className="tour-engine" tabIndex={-1} ref={section}>
      <div className="engine-stage">
        <div className="wrap tour-grid">
          <div>
            <p className="tour-kicker">Architecture</p>
            <h2>Under the hood<span>.</span></h2>
            <div className="engine-steps">
              {story.steps.map(([, title], i) => <button key={title} aria-pressed={active === i} onClick={() => choose(i)}>
                <span>0{i + 1}</span>{title}
              </button>)}
            </div>
            <p className="engine-text" aria-live="polite">{story.steps[active][2]}</p>
          </div>
          <div className="engine-stack">
            {story.steps.map(([label], i) => {
              const Icon = icons[i];
              return <div key={label} className={active === i ? 'lit' : ''}>
                <button className="engine-layer" aria-label={label + ' layer'} aria-pressed={active === i}
                  onClick={() => choose(i)}><Icon strokeWidth={1.4} /></button>
                <span>{label}</span>
              </div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
