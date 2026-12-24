import { useLayoutEffect, useRef, useState } from 'react';

// Keep the first card aligned as the page settles on the Projects anchor.
const leadIn = 40;

export default function useProjectScroll() {
  const section = useRef(null);
  const rail = useRef(null);
  const geometry = useRef({ travel: 0, top: 0, step: 0 });
  const [range, setRange] = useState({ start: 1, end: 1 });

  useLayoutEffect(() => {
    const wrapper = section.current;
    const strip = rail.current;
    const stage = wrapper.querySelector('.gallery-stage');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    let lastLeft = strip.scrollLeft;

    function updateRange() {
      const { step } = geometry.current;
      const total = strip.children.length;
      const count = Math.min(total, Math.max(1, Math.round(strip.clientWidth / step)));
      const max = strip.scrollWidth - strip.clientWidth;
      const left = Math.max(0, Math.min(strip.scrollLeft, max));
      const start = Math.min(total - count + 1, Math.round(left / step) + 1);
      const end = start + count - 1;
      const atStart = left <= 2;
      const atEnd = left >= max - 2;
      const progress = max ? left / max : 0;
      wrapper.style.setProperty('--rail-shift', (progress * (total - count) / count * 100) + '%');
      setRange(old => old.start === start && old.end === end && old.atStart === atStart && old.atEnd === atEnd
        ? old : { start, end, atStart, atEnd });
    }

    // The extra space after the sticky stage gives the page one vertical
    // pixel of travel for each horizontal pixel, including the last card.
    function sync() {
      frame = 0;
      const { top, travel } = geometry.current;
      if (!travel) return;
      const distance = top - wrapper.getBoundingClientRect().top;
      const left = Math.min(travel, Math.max(0, distance));
      if (Math.abs(strip.scrollLeft - left) > .5) {
        strip.scrollLeft = left;
        lastLeft = strip.scrollLeft;
      }
    }

    function schedule() {
      if (!frame && geometry.current.travel) frame = requestAnimationFrame(sync);
    }

    function onRailScroll() {
      updateRange();
      const { top, travel } = geometry.current;
      const left = strip.scrollLeft;
      if (!travel || Math.abs(left - lastLeft) < 1) return;
      lastLeft = left;
      // Keep native horizontal swipes and keyboard focus in step with the
      // page while pinned, so the next downward scroll doesn't jump back.
      const distance = top - wrapper.getBoundingClientRect().top;
      if (distance >= -leadIn - 1 && distance <= travel + 1 && left >= 0 && left <= travel) {
        window.scrollBy({ top: left - distance, behavior: 'instant' });
      }
    }

    function measure() {
      const cards = strip.children;
      const step = cards.length > 1
        ? (cards[cards.length - 1].offsetLeft - cards[0].offsetLeft) / (cards.length - 1)
        : strip.clientWidth;
      const travel = motion.matches ? strip.scrollWidth - strip.clientWidth : 0;
      wrapper.classList.toggle('scroll-gallery', travel > 0);
      wrapper.style.setProperty('--travel', (travel + leadIn) + 'px');
      wrapper.style.setProperty('--stage-height', stage.offsetHeight + 'px');
      const top = travel ? parseFloat(getComputedStyle(stage).top) - leadIn : 0;
      geometry.current = { travel, top, step: step || 1 };
      sync();
      updateRange();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(strip);
    strip.addEventListener('scroll', onRailScroll, { passive: true });
    measure();
    motion.addEventListener('change', measure);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      observer.disconnect();
      strip.removeEventListener('scroll', onRailScroll);
      motion.removeEventListener('change', measure);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function slide(direction) {
    const strip = rail.current;
    const { top, travel, step } = geometry.current;
    if (!travel) {
      strip.scrollBy({ left: direction * step });
      return;
    }
    const position = strip.scrollLeft / step;
    const index = direction > 0 ? Math.floor(position + .02) + 1 : Math.ceil(position - .02) - 1;
    const target = Math.min(travel, Math.max(0, index * step));
    window.scrollBy({ top: section.current.getBoundingClientRect().top - top + target, behavior: 'smooth' });
  }

  return { section, rail, slide, range };
}
