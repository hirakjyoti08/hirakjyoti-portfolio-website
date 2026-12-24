import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowRight, ArrowDown, ArrowLeft } from 'lucide-react';

const size = 12;
const start = { body: [77,76,75], food: 80, direction: 1, done: false };
const directions = ['Up','Right','Down','Left'];
const arrows = [ArrowUp,ArrowRight,ArrowDown,ArrowLeft];

function step(game, input, auto) {
  const { body, food, direction } = game;
  const head = body[0];
  const moves = [-size,1,size,-1].map(offset => head + offset);
  function valid(n) {
    return n>=0 && n<size*size && Math.abs(n%size-head%size)<=1 && !body.slice(0,-1).includes(n);
  }
  function distance(n) {
    return Math.abs(n%size-food%size) + Math.abs(Math.floor(n/size)-Math.floor(food/size));
  }
  const nextDir = auto
    ? [direction,(direction+1)%4,(direction+3)%4].filter(d=>valid(moves[d]))
      .sort((a,b)=>distance(moves[a])-distance(moves[b]))[0]
    : (input+2)%4===direction ? direction : input;
  const next = moves[nextDir];
  if (!valid(next)) return { ...game, done: true };
  const chain = [next,...body];
  if (next!==food) chain.pop();
  const free = Array.from({length:size*size},(_,i)=>i).filter(i=>!chain.includes(i));
  return {
    body: chain, direction: nextDir, done: !free.length,
    food: next===food ? free[(chain.length*53)%free.length] : food,
  };
}

export default function Snake({ state, update }) {
  const [game,setGame] = useState(start);
  const [mode,setMode] = useState(null);
  const input = useRef(1);
  const stage = useRef(null);
  const running = mode && !game.done;
  useEffect(() => {
    const points = game.body.length-3;
    if (points>0) update({points});
  },[game.body.length,update]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const turn = input.current;
      setGame(old => old.done ? old : step(old,turn,mode==='auto'));
    },mode==='auto' ? 180 : state.speed);
    return () => clearInterval(timer);
  },[running,mode,state.speed]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setMode(null);
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  },[]);

  function play(next) {
    update({points:0});
    input.current = 1;
    setGame(start);
    setMode(next);
    stage.current.focus({ preventScroll: true });
  }
  function turn(direction) {
    if (mode!=='manual' || game.done) play('manual');
    if ((direction+2)%4!==game.direction) input.current = direction;
  }
  return (
    <div className="snake-demo" ref={stage} tabIndex={0} aria-label="Snake game" onKeyDown={event=>{
      const key = directions.findIndex(dir=>'Arrow'+dir===event.key);
      if (key!==-1) { event.preventDefault(); turn(key); }
    }}>
      <div className="snake-status"><strong>Score {game.body.length-3}</strong>
        {game.done ? 'Game over' : mode==='auto' ? 'Auto play' : mode==='manual' ? 'Your turn' : 'Ready'}
      </div>
      <div className="snake-board">
        {Array.from({length:size*size},(_,i) => <div key={i}
          className={game.food===i ? 'food' : game.body.includes(i) ? (game.body[0]===i ? 'snake-head' : 'snake-body') : ''} />)}
      </div>
      <div className="snake-arrows">{arrows.map((Icon,i)=>
        <button key={directions[i]} aria-label={directions[i]} onClick={()=>turn(i)}><Icon /></button>)}</div>
      <div className="demo-options">
        <button onClick={()=>play('manual')}>{running ? 'Restart' : 'Play'}</button>
        <button onClick={()=>play('auto')}>Auto play</button>
        {running && <button onClick={()=>{setMode(null); setGame(start); update({points:0});}}>Stop</button>}
      </div>
    </div>
  );
}
