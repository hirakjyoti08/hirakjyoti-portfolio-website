import { useCallback, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import Snake from './Snake';
import Console from './Console';
import Workbench from './Workbench';
import { coordinator, days, jobs, labs, scores, targets, toggle, topics, visit } from './experiments';
import './demo.css';
import './lab.css';

function Options({ labels, value, choose }) {
  return <div className="demo-options">
    {labels.map((label, i) =>
      <button key={label} aria-pressed={i === value} onClick={() => choose(i)}>{label}</button>)}
  </div>;
}

function DatabaseStack({ name }) {
  return <span><span className="disk-stack" aria-hidden="true"><b /><b /><b /></span>{name}</span>;
}

function Migration({ state: {target,moved}, update }) {
  return <>
    <Options labels={targets} value={target} choose={i=>update({target:i,moved:false})} />
    <div className={'migration' + (moved ? ' moved' : '')}>
      <DatabaseStack name="SQL" />
      <div><i /><i /><i /></div>
      <DatabaseStack name={targets[target]} />
    </div>
    <pre className="demo-records" aria-live="polite">{!moved
      ? 'customers\n  id 7    Mira\norders\n  #42     customer 7\n  #43     customer 7'
      : target === 0
        ? '{\n  "id": 7,\n  "name": "Mira",\n  "orders": [42, 43]\n}'
        : 'orders_by_customer\n\ncustomer   name   order\n7          Mira   42\n7          Mira   43'}</pre>
    <button className="demo-run" onClick={()=>update({moved:!moved})}>
      {moved ? <>Reset <RotateCcw /></> : <>Migrate sample <ArrowRight /></>}
    </button>
  </>;
}

const clusters = [[27,30],[73,34],[50,77]];

function Constellation({ state, update }) {
  const { selected,paper } = state;
  function select(i,j) { update(visit(state,i,j)); }
  const topic = topics[selected];
  return <>
    <div className="node-map constellation-map">
      {clusters.map(([x,y],i) =>
        [0,1,2].map(j => <button key={i+'-'+j} style={{ left: (x+[0,-14,14][j])+'%', top: (y+[0,-14,7][j])+'%' }}
          aria-label={topics[i][j+1]} aria-pressed={selected===i && paper===j}
          className={selected===i ? 'nearby' : ''} onClick={()=>select(i,j)}><span /></button>))}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M27 30L73 34L50 77Z" strokeDasharray="2 2" />
        {clusters.map(([x,y],i) => <path key={x} d={'M'+x+' '+y+'l-14 -14 28 21Z'} className={i===selected ? 'connected' : ''} />)}
      </svg>
    </div>
    <div className="paper-matches" aria-live="polite">
      <strong>{topic[paper+1]}</strong>
      <p>Related · {topic.slice(1).filter((_,i)=>i!==paper).join(' / ')}</p>
    </div>
    <Options labels={topics.map(t=>t[0])} value={selected} choose={i=>select(i,0)} />
  </>;
}

function Scheduler({ state: {policy,count}, update }) {
  const queues = [[],[],[]];
  jobs.slice(0,count).forEach((seconds,i) => {
    const loads = queues.map(queue => queue.reduce((sum,t)=>sum+t.seconds,0));
    queues[loads.indexOf(Math.min(...loads))].push({ id: i, seconds });
  });
  return <>
    <Options labels={['First come, first served','Shortest job first']} value={policy} choose={policy=>update({policy})} />
    <div className="job-queues" aria-live="polite">
      {queues.map((queue,i) => <div key={i}>
        Worker {i+1}
        <div>{(policy ? queue.sort((a,b)=>a.seconds-b.seconds) : queue).map(job=>
          <span key={policy+'-'+job.id} style={{ flexGrow: job.seconds }}>{job.seconds}s</span>)}</div>
      </div>)}
    </div>
    <div className="queue-actions">
      <button className="demo-run" onClick={()=>update({count:count===jobs.length ? 0 : count+1})}>
        {count===9 ? 'Reset' : 'Send next job'} · {count}/9
      </button>
      {count<9 && <button onClick={()=>update({count:jobs.length})}>Send all <ArrowRight /></button>}
    </div>
  </>;
}

const positions = [[50,18],[82,40],[70,80],[30,80],[18,40]];
function Federation({ state: {offline}, update }) {
  const live = scores.map((n,i)=>offline.includes(i) ? 0 : n);
  const leader = coordinator(offline);
  function switchNode(i) { update({ offline:toggle(offline,i) }); }
  return <>
    <div className="node-map election-map">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {positions.map(([x,y],i) => live[i] > 0 && i!==leader &&
          <line key={leader+'-'+i} x1={positions[leader][0]} y1={positions[leader][1]} x2={x} y2={y} className="connected" />)}
      </svg>
      {positions.map(([x,y],i) => <button key={i} style={{left:x+'%',top:y+'%'}}
        disabled={live[i]!==0 && offline.length===4} aria-pressed={live[i]>0}
        aria-label={'Node '+(i+1)+' score '+scores[i]} className={leader===i ? 'elected' : ''}
        onClick={()=>switchNode(i)}>{live[i] || 'Off'}</button>)}
    </div>
    <p aria-live="polite">Coordinator {leader+1} · Score {scores[leader]} · {5-offline.length} online</p>
    <div className="queue-actions">
      <button className="demo-run" disabled={offline.length===4} onClick={()=>switchNode(leader)}>Fail coordinator</button>
      <button onClick={()=>update({offline:[]})}><RotateCcw /> Restore all</button>
    </div>
  </>;
}

function Festival({ state: {day,saved}, update }) {
  return <>
    <Options labels={['Day 1','Day 2','Day 3']} value={day} choose={day=>update({day})} />
    {days[day].map((event,i)=><button key={event} aria-pressed={saved.includes(event)} className="festival-ticket"
      onClick={()=>update({saved:toggle(saved,event)})}>
      <span>{i ? '14:00' : '10:00'}<strong>{event}</strong></span>
      {saved.includes(event) ? <><Check /> Saved</> : '+ Save'}
    </button>)}
    <p aria-live="polite">My lineup · {saved.join(' / ') || 'No events saved yet'}</p>
  </>;
}

const demos = { 1: Migration, 2: Constellation, 3: Scheduler, 4: Snake, 5: Federation, 6: Festival, 7: Workbench };
// Start the console with a short illustrative trace, then append real interactions.
function trace(lab, state) {
  const [label,value] = lab.read(state);
  if (!lab.unit) return Array(11).fill(value);
  if (label==='CPU') return [12,16,21,14,18,27,46,28,16,15,18,20,13,19,17,15,22,26,31,48,88,55,64,52,42,58,61,56,64,68,72,value];
  return Array.from({length:32},(_,i)=>Math.round(value*(.63+.37*i/31)));
}

export default function Demo({ id, story, title, play }) {
  const Example = demos[id];
  const lab = labs[id];
  const initial = (round=0) => ({state:lab.initial, samples:trace(lab,lab.initial), round});
  const [{state,samples,round},setSession] = useState(initial);
  const update = useCallback(patch=>{
    setSession(previous=>{
      const next = {...previous.state,...patch};
      const [label,value] = lab.read(next);
      const samples = lab.read(previous.state)[0]===label
        ? [...previous.samples.slice(1),value] : trace(lab,next);
      return {state:next,samples,round:previous.round};
    });
  },[lab]);
  return <>
    <Console title={title} lab={lab} state={state} samples={samples} update={update}
      play={play} reset={()=>setSession(initial(round+1))} />
    <section className={'tour-demo lab-'+id} tabIndex={-1}>
      <div className="wrap tour-grid">
        <div className="tour-copy">
          <p className="tour-kicker">Playground · Simulation</p>
          <h2>{story.demo}<span>.</span></h2>
          <p>{story.guide}</p>
        </div>
        <div className="demo-stage">
          <Example key={round} state={state} update={update} />
        </div>
      </div>
    </section>
  </>;
}
