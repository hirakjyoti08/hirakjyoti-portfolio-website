import { Helmet } from 'react-helmet-async';
import { ProjectGrid } from '../components/projects/FeaturedProjects';

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>Projects | Hirakjyoti Talukdar</title>
        <meta name="description" content="Explore my work in AI, distributed systems, data migration and web development." />
      </Helmet>
      <ProjectGrid />
    </>
  );
}
