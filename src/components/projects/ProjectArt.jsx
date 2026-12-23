import { useId } from 'react';

// Small vector illustrations keep the large project images off the home page.
const palette = {
  1: ['#e5efff', '#173be7', '#83d7ff'],
  2: ['#eeeaff', '#6630df', '#bfa6ff'],
  3: ['#dcf6f6', '#00728e', '#60e5cb'],
  4: ['#e5f6ff', '#144aba', '#53cff7'],
  5: ['#e1ebff', '#4338ca', '#8cbaff'],
  6: ['#ffede3', '#e94e26', '#ffc78d'],
  7: ['#dcf8f2', '#006c67', '#44e2bf'],
};
const nodes = [[114,100],[158,49],[248,44],[287,111],[240,178],[157,173]];

function Shape({ id, fill, shine }) {
  switch (id) {
    case 1:
      return [146,111,76].map(y =>
        <g key={y} transform={`translate(200 ${y})`}>
          <path d="M-65 0v21a65 21 0 0 0 130 0V0" fill={fill} />
          <ellipse rx="65" ry="21" fill={shine} stroke="white" strokeWidth="1.5" />
          <circle cx="41" cy="27" r="3" fill="white" />
        </g>
      );
    case 2:
      return [144,116,88].map(y =>
        <g key={y} transform={`translate(200 ${y}) scale(1 .53) rotate(-38)`}>
          <rect x="-78" y="-59" width="156" height="118" rx="11" fill={fill} />
          <rect x="-78" y="-68" width="156" height="118" rx="11" fill={shine} stroke="white" strokeWidth="2" />
          <path d="M-50 -36h46M-50 -11h97M-50 9h72" stroke="white" strokeWidth="7" strokeLinecap="round" />
        </g>
      );
    case 3:
      return <>
        <path d="M101 74H300M101 113H300M101 152H300" stroke="white" strokeWidth="22" strokeLinecap="round" />
        {[0,1,2].map(i =>
          <g key={i} transform={`translate(${90+i*44} ${60+i*39})`}>
            <rect width={90+i*10} height="28" rx="14" fill={fill} />
            <circle cx="14" cy="14" r="5" fill="white" />
          </g>
        )}
      </>;
    case 4:
      return <>
        {[[0,4],[1,4],[2,4],[2,3],[2,2],[3,2],[4,2],[4,1],[4,0],[5,0]].map(([x,y]) =>
          <rect key={x+'-'+y} x={106+x*24} y={54+y*24} width="22" height="22" rx="5" fill={fill} />
        )}
        <circle cx="241" cy="61" r="3" fill="white" />
        <circle cx="281" cy="116" r="10" fill="#ff7445" />
      </>;
    case 5:
      return <>
        <polygon points={nodes.join(' ')} stroke={fill} strokeWidth="2" fill="none" />
        {nodes.map(([x,y]) => <line key={x} x1={x} y1={y} x2="200" y2="112" stroke={fill} strokeWidth="3" />)}
        {[...nodes,[200,112]].map(([x,y]) => <circle key={x} cx={x} cy={y} r={x===200 ? 26 : 14} fill={shine} stroke="white" strokeWidth="2" />)}
      </>;
    case 7: {
      const shield = 'M200 34Q231 52 266 57V104Q266 159 200 190Q134 159 134 104V57Q169 52 200 34Z';
      return <>
        <path d={shield} fill={fill} transform="translate(0 6)" />
        <path d={shield} fill={shine} stroke="white" strokeWidth="2" />
        <path d={shield} transform="translate(200 111) scale(.83) translate(-200 -111)"
          fill="#004f59" fillOpacity=".48" stroke="white" strokeOpacity=".7" />
        <path d="M167 88l23 20-23 20m37 0h27" fill="none" stroke="white"
          strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </>;
    }
    default:
      return <g transform="rotate(-10 200 112)">
        <rect x="112" y="55" width="176" height="122" rx="14" fill={fill} />
        <rect x="112" y="48" width="176" height="122" rx="14" fill={shine} stroke="white" strokeWidth="2" />
        <path d="M112 77h176" stroke="white" strokeWidth="2" />
        {[130,142,154].map(x => <circle key={x} cx={x} cy="63" r="3" fill="white" />)}
        <path d="M172 107l-16 16 16 16m56-32 16 16-16 16m-19-44-18 56" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>;
  }
}

export default function ProjectArt({ id }) {
  const key = useId();
  const [bg, deep, light] = palette[id] || palette[6];
  return (
    <svg className="cover" viewBox="0 0 400 225" aria-hidden="true" style={{ background: bg }}>
      <defs>
        <linearGradient id={key} x2="1" y2=".1">
          <stop stopColor={deep} /><stop offset=".36" stopColor={light} /><stop offset="1" stopColor={deep} />
        </linearGradient>
        <linearGradient id={key+'s'} x2=".8" y2="1">
          <stop stopColor="white" /><stop offset=".34" stopColor={light} /><stop offset="1" stopColor={deep} />
        </linearGradient>
        <pattern id={key+'p'} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r=".85" fill={deep} opacity=".16" />
        </pattern>
      </defs>
      <rect width="400" height="225" fill={'url(#'+key+'p)'} />
      <g className="illustration" style={{ color: deep }}>
        <Shape id={id} fill={'url(#'+key+')'} shine={'url(#'+key+'s)'} />
      </g>
    </svg>
  );
}
