import { useEffect, useRef, useState } from 'react';
import { Plus, MoveHorizontal } from 'lucide-react';

export default function Model({ project, story, scroller }) {
  const canvas = useRef(null);
  const slider = useRef(null);
  const [cut, setCut] = useState(50);
  function reveal(value) {
    slider.current.value = value;
    slider.current.dispatchEvent(new Event('input', { bubbles: true }));
  }
  const [status, setStatus] = useState('loading');
  const [pin, setPin] = useState(null);

  useEffect(() => {
    const node = canvas.current;
    let disposed = false, cleanup;
    function fallback() { if (!disposed) setStatus('fallback'); }
    node.addEventListener('webglcontextlost', fallback);
    import('./models').then(({ mountModel }) => {
      if (disposed) return;
      cleanup = mountModel(node, scroller.current, project.id, story.color, slider.current);
      setStatus('ready');
    }).catch(fallback);
    return () => {
      disposed = true;
      cleanup?.();
      node.removeEventListener('webglcontextlost', fallback);
    };
  }, [project, story, scroller]);

  return (
    <div className="inspection">
    <div className="tour-model" data-ready={status === 'ready'} style={{ '--split': cut+'%' }}>
      {status === 'fallback' && <img src={project.image} alt={project.imageAlt || project.title} />}
      <canvas ref={canvas} aria-hidden="true" />
      <svg className="model-leaders" aria-hidden="true">
        {[0, 1].map(i => <g key={i}><line /><circle r="5" /></g>)}
      </svg>
      <div className="scan-divider" hidden={status!=='ready' || cut===0 || cut===100}>
        <MoveHorizontal />
      </div>
      <input ref={slider} className="scan-slider" aria-label="X-ray divider" type="range"
        min="0" max="100" defaultValue="50" disabled={status!=='ready'}
        aria-valuetext={100-cut+'% X-ray'} onInput={event=>setCut(event.currentTarget.valueAsNumber)} />
      {[0, 1].map(i => <div className={'model-pin pin-' + i} key={i}>
        <button aria-expanded={pin === i} onClick={() => setPin(pin === i ? null : i)}>
          <Plus size={16} strokeWidth={3} /> {story.steps[i][0]}
        </button>
        {pin === i && <p>{story.steps[i][2]}</p>}
      </div>)}
    </div>
    {status==='ready' && <div className="scan-controls">
      <button onClick={()=>reveal(100)} aria-pressed={cut===100}>Exterior</button>
      <button onClick={()=>reveal(50)} aria-pressed={cut>0 && cut<100}>Split</button>
      <button onClick={()=>reveal(0)} aria-pressed={cut===0}>X-ray</button>
    </div>}
    </div>
  );
}
