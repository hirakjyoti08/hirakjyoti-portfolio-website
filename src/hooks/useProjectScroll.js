import { useLayoutEffect, useRef, useState } from 'react';

// Give each horizontal pixel a matching vertical scroll distance while
// the gallery fits under the header. Touch and short screens keep native swiping.
export default function useProjectScroll() {
  const section = useRef(null);
  const rail = useRef(null);
  const travel = useRef(0);
  const [range, setRange] = useState({ start: 1, end: 1 });
  function updateRange() {
    const strip = rail.current;
    const cards = strip.children;
    if (cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const count = Math.max(1, Math.round(strip.clientWidth / step));
    const start = Math.min(cards.length - count + 1, Math.max(1, Math.round(strip.scrollLeft / step) + 1));
    const end = Math.min(cards.length, start + count - 1);
    const atStart = strip.scrollLeft <= 2;
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
    setRange(old => old.start === start && old.end === end && old.atStart === atStart && old.atEnd === atEnd
      ? old : { start, end, atStart, atEnd });
  }

  useLayoutEffect(() => {
    const wrapper = section.current;
    const strip = rail.current;
    const content = strip.parentElement;
    const desktop = matchMedia('(min-width: 741px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let header = 0, frame = 0;

    function sync() {
      frame = 0;
      if (!travel.current) return;
      const distance = header - wrapper.getBoundingClientRect().top;
      strip.scrollLeft = Math.min(travel.current, Math.max(0, distance));
    }
    function schedule() {
      if (!frame && travel.current) frame = requestAnimationFrame(sync);
    }
    function measure() {
      header = parseFloat(getComputedStyle(wrapper).getPropertyValue('--head'));
      const fits = content.offsetHeight <= innerHeight - header;
      travel.current = desktop.matches && fits ? strip.scrollWidth - strip.clientWidth : 0;
      wrapper.style.setProperty('--travel', travel.current + 'px');
      wrapper.classList.toggle('scroll-gallery', travel.current > 0);
      updateRange();
      schedule();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(content);
    observer.observe(strip);
    strip.addEventListener('scroll', updateRange, { passive: true });
    measure();
    desktop.addEventListener('change', measure);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      observer.disconnect();
      strip.removeEventListener('scroll', updateRange);
      desktop.removeEventListener('change', measure);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function slide(direction) {
    const strip = rail.current;
    if (strip.children.length < 2) return;
    const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
    if (!travel.current) {
      strip.scrollBy({ left: direction * step });
      return;
    }
    const position = strip.scrollLeft / step;
    const index = direction > 0 ? Math.floor(position + .02) + 1 : Math.ceil(position - .02) - 1;
    const target = Math.min(travel.current, Math.max(0, index * step));
    const wrapper = section.current;
    const header = parseFloat(getComputedStyle(wrapper).getPropertyValue('--head'));
    window.scrollBy({ top: wrapper.getBoundingClientRect().top - header + target, behavior: 'smooth' });
  }

  return { section, rail, slide, range };
}
