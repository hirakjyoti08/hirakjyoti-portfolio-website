import { useId, useState } from 'react';
import { ArrowRight, CornerDownLeft, Terminal } from 'lucide-react';

function Trace({ samples, label, max, unit }) {
  const gradient = useId();
  const [cursor,setCursor] = useState(null);
  const index = Math.min(cursor ?? samples.length-1,samples.length-1);
  const x = i=>i*600/(samples.length-1);
  const y = value=>152-value/max*140;
  const points = samples.map((v,i)=>{
    const end = x(i)+','+y(v);
    if (unit || !i || v===samples[i-1]) return end;
    const mid = x(i-.5);
    return mid+','+y(samples[i-1])+' '+mid+','+y(v)+' '+end;
  }).join(' ');
  return <div className="signal">
    <svg viewBox="0 0 600 164" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".46" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={'0,164 '+points+' 600,164'} fill={'url(#'+gradient+')'} />
      <polyline points={points} vectorEffect="non-scaling-stroke" />
      <line x1={x(index)} x2={x(index)} y1="0" y2="164" stroke="currentColor" strokeDasharray="4 5" />
    </svg>
    <i style={{left:x(index)/6+'%',top:y(samples[index])/1.64+'%'}} />
    <input aria-label={'Inspect '+label+' history'} type="range" aria-valuetext={samples[index]+unit} min="0" max={samples.length-1} value={index}
      onPointerMove={e=>{
        const bounds=e.currentTarget.getBoundingClientRect();
        setCursor(Math.max(0,Math.round((e.clientX-bounds.left)/bounds.width*(samples.length-1))));
      }} onPointerLeave={()=>setCursor(null)} onBlur={()=>setCursor(null)} onChange={e=>setCursor(e.target.valueAsNumber)} />
    <span style={{left:'clamp(36px,'+x(index)/6+'%,100% - 36px)'}}>{samples[index]}{unit}</span>
  </div>;
}

export default function Console({ title, lab, state, samples, update, reset, play }) {
  const [input,setInput]=useState('');
  const [error,setError]=useState('');
  const [label,value,max]=lab.read(state);
  const unit=lab.unit || '';
  const commands=Object.keys(lab.commands);
  function run(text) {
    const command=text.trim().toLowerCase();
    const name=commands.find(c=>c.toLowerCase()===command)
      || (command.length>=3 && commands.find(c=>c.toLowerCase().split(' ').includes(command)));
    if(command==='reset') reset();
    else if(name) update(lab.commands[name](state));
    else {
      setError('Try '+commands.join(', ')+' or Reset.');
      return;
    }
    setInput('');setError('');
  }
  return (
    <section className="lab-console" tabIndex={-1}>
      <div className="wrap">
        <div className="console-meta"><Terminal size={18} /> {title} <span>Simulation</span></div>
        <h2>{lab.question}</h2>
        <div className="telemetry">
          <Trace key={label} samples={samples} unit={unit} max={max} label={label} />
          <div className="dial">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="50" pathLength="100" strokeDasharray="76 100" />
              <circle cx="60" cy="60" r="50" pathLength="100" strokeDasharray={76*value/max+' 100'} />
            </svg>
            <strong>{value}{unit || <small> / {max}</small>}</strong><span>{label}</span>
          </div>
        </div>
        <p role="status">{error || lab.report(state)}</p>
        <div className="quick-commands">
          {commands.map(name=><button key={name} onClick={()=>run(name)}>{name}</button>)}
          <button onClick={()=>run('reset')}>Reset</button>
        </div>
        <form onSubmit={event=>{event.preventDefault();run(input);}}>
          <Terminal size={19} />
          <input aria-label="Simulation command" value={input} maxLength={60} autoComplete="off" spellCheck="false"
            placeholder={'Try “'+commands[0]+'”'} onChange={e=>setInput(e.target.value)} />
          <button aria-label="Run command"><CornerDownLeft size={18} /></button>
          <button type="button" onClick={play}>Playground <ArrowRight size={16} /></button>
        </form>
      </div>
    </section>
  );
}
