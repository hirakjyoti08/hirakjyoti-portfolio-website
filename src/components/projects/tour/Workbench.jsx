import { useRef, useState } from 'react';
import { Check, GripVertical, RotateCcw } from 'lucide-react';
import { processes, toggle, usage } from './experiments';

// All paths are laid out in the same isometric projection as the drop target.
function Board({ load, armed }) {
  return <svg className="motherboard" viewBox="0 0 800 290" aria-hidden="true">
    <defs>
      <linearGradient id="deck" x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#fff" /><stop offset="1" stopColor="#e7e7f4" />
      </linearGradient>
      <linearGradient id="chip" x1=".1" y1=".1" x2=".8" y2="1">
        <stop stopColor="#8abfff"/><stop offset=".55" stopColor="#3765ff"/><stop offset="1" stopColor="#102ac6"/>
      </linearGradient>
      <linearGradient id="copper">
        <stop stopColor="#ff6c13"/><stop offset=".3" stopColor="#ffba4c"/><stop offset=".76" stopColor="#ff7100"/><stop offset="1" stopColor="#d74903"/>
      </linearGradient>
      <linearGradient id="green" x2="1" y2=".5">
        <stop stopColor="#31c79b"/><stop offset="1" stopColor="#006553"/>
      </linearGradient>
      <path id="baseboard" d="M40 116 Q15 132 42 145 L355 269 Q399 282 445 269 L758 145 Q785 132 760 116 L440 15 Q400 4 360 15Z"/>
      <path id="processor" d="M287 126 Q269 117 287 107 L382 65 Q400 58 418 65 L513 107 Q531 117 513 126 L418 172 Q400 180 382 172Z"/>
      <path id="traces" d="M182 108L287 73H347M170 111L236 142H336M149 129L262 177H334L364 159M222 123L259 107H322" />
    </defs>
    <use href="#baseboard" y="13" fill="#b4b5cc" />
    <use href="#baseboard" y="6" fill="#dadaea" />
    <use href="#baseboard" fill="url(#deck)" stroke="white" strokeWidth="3" />
    {[1,-1].map(dir=><g key={dir} transform={dir===1?'':'translate(800 0) scale(-1 1)'} fill="none" strokeLinejoin="round">
      <use href="#traces" stroke="white" strokeWidth="10" />
      <use href="#traces" stroke="#a0a9c5" strokeWidth="5" />
      <use href="#traces" stroke={armed?'#ff801e':'#396dff'} strokeWidth="4" strokeDasharray="10 28" className="charge" />
    </g>)}
    {[0,1,2].map(i=><g key={i} transform={'translate('+(100+i*22)+' '+(90+i*10)+') skewY(-19)'}>
      <rect width="89" height="65" rx="5" fill="#005142"/>
      <rect x="4" width="88" height="62" rx="4" fill="url(#green)" stroke="#89ffcd" strokeWidth="3"/>
      {[0,1,2,3].map(j=><rect key={j} x={11+j*20} y="11" width="15" height="33" rx="2" fill="#112035"/>)}
      <path d="M12 56H85" stroke="#ffcf79" strokeDasharray="5 2" strokeWidth="5" />
    </g>)}
    {[0,1,2].map(i=><g key={i} transform={'translate(623 '+(135-i*28)+')'}>
      <ellipse rx="55" ry="21" fill="#b95116" />
      <path d="M-55 0V-24H55V0A55 21 0 0 1 -55 0Z" fill="url(#copper)"/>
      <ellipse cy="-24" rx="55" ry="21" fill="#ffb144" stroke="#ffe1ac" strokeWidth="3"/>
      <circle cx="32" cy="-1" r="3" fill="white" />
    </g>)}
    <g className="cpu" data-armed={armed}>
      <use href="#processor" y="38" fill="#151c6b" stroke="#101957" strokeWidth="13"/>
      <use href="#processor" y="28" fill="#668aff" stroke="#b1d4ff" strokeWidth="8"/>
      {[22,16,10,4].map(y=><use key={y} href="#processor" y={y} fill="#112cbe" />)}
      <use href="#processor" fill="url(#chip)" stroke="white" strokeWidth="3"/>
      <text x="400" y="128" textAnchor="middle" fill="white" fontWeight="800" fontSize="36">CPU</text>
    </g>
    <g fill="#38446b" fontSize="17" fontWeight="800" textAnchor="middle">
      <text transform="translate(171 183) rotate(21)">RAM</text>
      <text transform="translate(631 183) rotate(-21)">SSD</text>
      <text x="400" y="246">{load}% load</text>
    </g>
  </svg>;
}

export default function Workbench({ state, update }) {
  const [drag,setDrag] = useState(null);
  const board = useRef(null);
  const load = usage(state,'CPU');

  function change(i) {
    update({running:toggle(state.running,i), metric:'CPU'});
  }
  function move(e) {
    if (!drag) return;
    const r = board.current.getBoundingClientRect();
    const x=e.clientX-r.left, y=e.clientY-r.top;
    const moved=drag.moved || Math.hypot(x-drag.x,y-drag.y)>6;
    const over=Math.abs(x/r.width-.5)<.18 && y/r.height>.15 && y/r.height<.76;
    setDrag({...drag,x,y,over,moved});
  }
  return (
    <div className="workbench">
      <div className="processes">
        {processes.map(({name,cpu},i)=>
          <button key={name} aria-pressed={state.running.includes(i)}
            onClick={e=>{if (e.detail===0) change(i);}}
            onPointerDown={e=>{
              if (e.button!==0 || !e.isPrimary) return;
              const bounds=board.current.getBoundingClientRect();
              e.currentTarget.setPointerCapture(e.pointerId);
              setDrag({i,x:e.clientX-bounds.left,y:e.clientY-bounds.top});
            }}
            onPointerMove={move} onPointerCancel={()=>setDrag(null)}
            onPointerUp={()=>{
              if (drag && (!drag.moved || drag.over)) change(i);
              setDrag(null);
            }}>
            {state.running.includes(i)?<Check />:<GripVertical />} {name} <small>{cpu}%</small>
          </button>)}
      </div>
      <div ref={board} className="board-space">
        <Board load={load} armed={Boolean(drag?.over)} />
        {drag?.moved && <span className="drag-process" style={{left:drag.x,top:drag.y}}>{processes[drag.i].name}</span>}
      </div>
      <div className="power-bar">
        <strong aria-live="polite">CPU {load}%</strong>
        <meter value={load} min="0" max="100" aria-label="Simulated CPU load" />
        <button onClick={()=>update({running:[],metric:'CPU'})}><RotateCcw /> Clear processes</button>
      </div>
    </div>
  );
}
