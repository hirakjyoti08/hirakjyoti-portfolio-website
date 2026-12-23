import { useState } from 'react';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';

// Table 1, paper 1136. Both methods use YOLOv4 detections.
const results = [
  { condition: 'Correct tracking', baseline: 1.4170, proposed: 0.4935 },
  { condition: 'Tracking failures', baseline: 16.7710, proposed: 1.7241 },
];

function MotionResults() {
  const [selected, setSelected] = useState(results[0]);
  const { baseline, proposed } = selected;
  const reduction = (100 * (1 - proposed / baseline)).toFixed(1);

  return (
    <figure className="motion-results">
      <figcaption>Vehicle motion estimation</figcaption>
      <div className="tracking-options" role="group" aria-label="Tracking condition">
        {results.map(result => (
          <button key={result.condition} type="button" aria-pressed={selected === result}
            onClick={() => setSelected(result)}>
            {result.condition}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="error-reduction"><strong>{reduction}%</strong> lower error</p>
        <p>Mean absolute displacement error in pixels per frame</p>
        <dl>
          {[
            ['Baseline · FBBS + OF', baseline],
            ['Our method · PC-ROF', proposed],
          ].map(([label, value]) => (
            <div key={label} style={{ '--error-width': (value / baseline) * 100 + '%' }}>
              <dt>{label}</dt>
              <dd>{value.toFixed(4)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="study-data">100 UA-DETRAC videos · YOLOv4 · Table 1</p>
    </figure>
  );
}

export default function Research() {
  return (
    <section className="wrap chapter research" id="research" aria-labelledby="research-heading">
      <h2 id="research-heading">Research<span>.</span></h2>
      <article className="study">
        <div>
          <p className="study-venue"><BadgeCheck size={20} aria-hidden="true" /> Accepted at CVIP 2026 · NIT Calicut</p>
          <h3>Physically-Constrained Optical Flow and Attention-Weighted Spatial Aggregation for Vision-Based Traffic Congestion Detection</h3>
          <p className="study-authors"><strong>Hirakjyoti Talukdar</strong>, Nisha Singh Chauhan, Kumar Shubham Singh</p>
          <p className="study-summary">
            A queue in one lane can disappear in the average speed of an entire road.
            We developed a method that filters out implausible vehicle movements in
            traffic camera footage and gives more weight to slow, crowded areas
            when estimating congestion in each lane.
          </p>
          <a className="view-all" href="https://cvip2026.nitc.ac.in/assets/CVIP2026FinalProgram.pdf#page=8"
            target="_blank" rel="noopener noreferrer">
            CVIP program · Poster #1136 <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
        <MotionResults />
      </article>
    </section>
  );
}
