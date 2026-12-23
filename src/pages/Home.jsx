import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import Research from '../components/home/Research';
import About from '../components/home/About';
import Experience from '../components/home/Experience';
import CTA from '../components/home/CTA';
import FeaturedProjects from '../components/projects/FeaturedProjects';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Hirakjyoti Talukdar | M.Tech CSE Student | AI/ML & Distributed Systems</title>
        <meta name="description" content="M.Tech CSE Student at NIT Delhi. AI/ML & Distributed Systems Enthusiast. Experience in Python, C++, Machine Learning, Deep Learning, Distributed Systems, Federated Learning, and Edge/Fog Computing." />
        <meta property="og:title" content="Hirakjyoti Talukdar | M.Tech CSE Student | AI/ML & Distributed Systems" />
        <meta property="og:description" content="M.Tech CSE Student at NIT Delhi. AI/ML & Distributed Systems Enthusiast. Experience in Python, C++, Machine Learning, Deep Learning, Distributed Systems, Federated Learning, and Edge/Fog Computing." />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <div className="min-h-screen">
        <Hero />
        <FeaturedProjects />
        <Research />
        <About />
        <Experience />
        <CTA />
      </div>
    </>
  );
}
