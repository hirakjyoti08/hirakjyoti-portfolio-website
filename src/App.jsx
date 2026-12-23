import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import NotFound from './pages/NotFound';
import ProjectModal from './components/ProjectModal';
import ProjectDetail from './pages/ProjectDetail';
import ScrollToTop from './components/ui/ScrollToTop';

const Resume = lazy(() => import('./pages/Resume'));
const Contact = lazy(() => import('./pages/Contact'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="resume" element={<Suspense fallback={<p role="status">Loading résumé…</p>}><Resume /></Suspense>} />
          <Route path="contact" element={<Suspense fallback={<p role="status">Loading contact form…</p>}><Contact /></Suspense>} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ScrollToTop />
      <ProjectModal />
      <Analytics />
    </MotionConfig>
  );
}
