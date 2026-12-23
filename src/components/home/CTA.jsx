import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="reach">
      <div className="wrap">
        <div>
          <h2>Let’s work together<span>.</span></h2>
          <p>I’m open to research internships, engineering roles and collaborations.</p>
        </div>
        <Link className="action primary" to="/contact">Get in touch <ArrowUpRight /></Link>
      </div>
    </section>
  );
}
