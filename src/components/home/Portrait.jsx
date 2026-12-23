import { useEffect, useRef } from 'react';

// Coordinates shared by the SVG fallback and the WebGL scene.
const photo = { x: -187, y: -447, width: 1303, height: 1427 };
const source = '/profile.png';

export default function Portrait({ interactive = true }) {
  const host = useRef(null);

  useEffect(() => {
    if (!interactive) return;
    const node = host.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let dispose, version = 0;
    async function update() {
      const current = ++version;
      dispose?.();
      dispose = undefined;
      if (motion.matches) return;

      const image = new Image();
      image.src = source;
      try {
        const [{ mountOrbit }] = await Promise.all([import('./orbit'), image.decode()]);
        if (current === version) dispose = mountOrbit(node, image, photo);
      } catch {
        // The static illustration also works offline or if WebGL is blocked.
      }
    }
    update();
    motion.addEventListener('change', update);
    return () => {
      version++;
      motion.removeEventListener('change', update);
      dispose?.();
    };
  }, [interactive]);

  return (
    <div className="portrait" ref={host} role="img" aria-label="Hirakjyoti Talukdar">
      <svg viewBox="0 0 1000 1000" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x2=".7" y2="1">
            <stop stopColor="var(--sky-top)" /><stop offset="1" stopColor="var(--sky-bottom)" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2=".3">
            {['#366dff','#c8f0ff','#164af7','#99d5ff','#2d6bfe','#b4e1ff','#153fcf'].map((color,i) =>
              <stop key={color} offset={i/6} stopColor={color} />)}
          </linearGradient>
          <clipPath id="frame">
            <circle cx="500" cy="550" r="428" />
            <rect width="1000" height="550" />
          </clipPath>
          <clipPath id="subject">
            <ellipse cx="509" cy="250" rx="105" ry="134" />
          </clipPath>
          {/* Key the solid coral backdrop out of the original photo at display time. */}
          <filter id="coral-key" colorInterpolationFilters="sRGB" x="0" y="0" width="1" height="1">
            <feFlood floodColor="#f08080" />
            <feBlend in2="SourceGraphic" mode="difference" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  8 8 8 0 -.07" />
            <feMorphology operator="erode" radius="2.5" />
            <feComposite in="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <circle cx="500" cy="550" r="428" fill="url(#sky)" />
        {interactive && (
          <g className="constellation" fill="none" stroke="var(--blue)">
            <circle cx="500" cy="550" r="462" opacity=".23" strokeDasharray="2 10" strokeWidth="2.5" />
            <circle cx="500" cy="550" r="492" opacity=".12" />
            <path d="M815 102 Q815 137 847 137 Q815 137 815 172 Q815 137 783 137 Q815 137 815 102Z" fill="var(--blue)" />
            <circle cx="35" cy="475" r="7" fill="var(--blue)" />
          </g>
        )}
        <g className="still-ring" transform="translate(500 599) rotate(-28)" fill="none">
          <path d="M-513 0 A513 155 0 0 1 513 0" stroke="url(#glass)" strokeWidth="43" />
          <path d="M-527 0 A527 169 0 0 1 527 0" stroke="white" strokeWidth="5" opacity=".65" />
        </g>
        <g clipPath="url(#frame)">
          <image href={source} {...photo} filter="url(#coral-key)" />
          <image href={source} {...photo} clipPath="url(#subject)" />
        </g>
        <g className="still-ring" transform="translate(500 599) rotate(-28)" fill="none">
          <path d="M-513 0 A513 155 0 0 0 513 0" stroke="url(#glass)" strokeWidth="43" />
          <path d="M-527 0 A527 169 0 0 0 527 0" stroke="white" strokeWidth="5" opacity=".65" />
        </g>
      </svg>
    </div>
  );
}
