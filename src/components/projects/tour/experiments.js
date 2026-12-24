// These scenarios use local sample data. Nothing entered in the console is executed.
export const processes = [
  { name: 'Python', cpu: 58, ram: 22, disk: 4 },
  { name: 'Browser', cpu: 16, ram: 26, disk: 2 },
  { name: 'Build', cpu: 12, ram: 12, disk: 6 },
];
export const topics = [
  ['Vision', 'Traffic flow estimation', 'Vehicle tracking', 'Optical flow'],
  ['Learning', 'Learning to navigate', 'Deep Q-learning', 'Reward design'],
  ['Networks', 'Distributed training', 'Federated learning', 'Client selection'],
];
export const jobs = [8,6,9,2,4,1,3,5,7];
export const scores = [94,78,88,72,83];
export const days = [['Robo race','Design sprint'],['Code jam','Drone lab'],['Tech quiz','Project expo']];
export const targets = ['MongoDB','Cassandra'];
export const toggle = (list,item) => list.includes(item) ? list.filter(x=>x!==item) : [...list,item];
export function usage(state, metric) {
  const key = metric.toLowerCase();
  return state.running.reduce((sum,i)=>sum+processes[i][key],{ cpu: 14, ram: 23, disk: 80 }[key]);
}
export function coordinator(offline) {
  const active = scores.map((score,i)=>offline.includes(i) ? 0 : score);
  return active.indexOf(Math.max(...active));
}

export const labs = {
  7: {
    initial: {running:[0], metric:'CPU'},
    unit: '%',
    question: 'Why is my Mac slow?',
    read: s=>[s.metric,usage(s,s.metric),100],
    report: s=>{
      const top = s.running.map(i=>processes[i]).sort((a,b)=>b.cpu-a.cpu)[0];
      if(s.metric==='Disk') return usage(s,'Disk')*5+' GB of 500 GB used. The sample drive starts with 400 GB of files.';
      if(s.metric==='RAM') return (usage(s,'RAM')*.16).toFixed(1)+' GB of 16 GB in use, including background apps.';
      return top ? top.name+' is the busiest process at '+top.cpu+'% CPU. Background tasks use 14%.' : 'Only background tasks are running. Add a process in the playground.';
    },
    commands: {
      'Inspect CPU': ()=>({metric:'CPU'}),
      'Check memory': ()=>({metric:'RAM'}),
      'Check disk space': ()=>({metric:'Disk'}),
      'Toggle Python': s=>({running:toggle(s.running,0),metric:'CPU'}),
    },
  },
  1: {
    initial: {target:0,moved:false},
    question: 'How much data has moved?',
    read: s=>['Records',s.moved ? 3 : 0,3],
    report: s=>s.moved ? 'One customer and two orders migrated to '+targets[s.target]+'. Inspect the record layout in Playground.' : 'Three source records ready. Select a migration target.',
    commands: {
      'Run MongoDB': ()=>({target:0,moved:true}),
      'Run Cassandra': ()=>({target:1,moved:true}),
    },
  },
  2: {
    initial: {selected:0,paper:0,visited:[0]},
    question: 'Which ideas are connected?',
    read: s=>['Explored',s.visited.length,9],
    report: s=>'Selected '+topics[s.selected][s.paper+1]+'. Related ideas include '+topics[s.selected].slice(1).filter((_,i)=>i!==s.paper).join(' and ')+'.',
    commands: Object.fromEntries(topics.map(([name],i)=>[name,s=>visit(s,i,0)])),
  },
  3: {
    initial: {policy:0,count:0},
    question: 'How busy are the workers?',
    read: s=>['Jobs queued',s.count,jobs.length],
    report: s=>jobs.slice(0,s.count).reduce((a,b)=>a+b,0)+' seconds of work queued across three workers. Policy is '+(s.policy?'shortest job first.':'first come, first served.'),
    commands: {
      'Send job': s=>({count:Math.min(jobs.length,s.count+1)}),
      'Send all': ()=>({count:jobs.length}),
      'Switch policy': s=>({policy:1-s.policy}),
    },
  },
  4: {
    initial: {points:0,speed:320},
    question: 'How far can you get?',
    read: s=>['Food eaten',s.points,Math.max(10,s.points)],
    report: s=>'One point per bite. Move every '+s.speed+' ms in manual play. Choose a speed, then open Playground to start a round.',
    commands: {'Relaxed':()=>({speed:440}),'Normal':()=>({speed:320}),'Fast':()=>({speed:190})},
  },
  5: {
    initial: {offline:[]},
    question: 'Which node is in charge?',
    read: s=>['Online',scores.length-s.offline.length,scores.length],
    report: s=>'Node '+(coordinator(s.offline)+1)+' leads with a score of '+scores[coordinator(s.offline)]+'. '+(s.offline.length===4?'Restore a client before failing the last node.':'The best available client takes over after a failure.'),
    commands: {
      'Fail coordinator': s=>({offline:s.offline.length<4 ? [...s.offline,coordinator(s.offline)] : s.offline}),
      'Restore all': ()=>({offline:[]}),
    },
  },
  6: {
    initial: {day:0,saved:[]},
    question: 'What’s on your schedule?',
    read: s=>['Events saved',s.saved.length,6],
    report: s=>'Day '+(s.day+1)+' offers '+days[s.day].join(' and ')+'. '+(s.saved.length ? 'Saved · '+s.saved.join(' / ') : 'Select events to build your lineup.'),
    commands: {
      'Next day': s=>({day:(s.day+1)%3}),
      'Save day': s=>({saved:[...new Set([...s.saved,...days[s.day]])]}),
    },
  },
};

export function visit(state,selected,paper) {
  return { selected,paper,visited:[...new Set([...state.visited,selected*3+paper])] };
}
