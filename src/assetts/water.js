function createAnimatedWater() {
  const SVG_NS = 'http://w3.org';
  const make = (tag, attrs = {}) => {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) {
      el.setAttribute(key, value);
    }
    return el;
  };

  const svg = make('svg', {
    viewBox: '0 0 400 400',
    preserveAspectRatio: 'xMidYMid slice',
  });
  Object.assign(svg.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    zIndex: '0',
    pointerEvents: 'none',
  });

  const defs = make('defs');
  const filter = make('filter', {
    id: 'water-ripple',
    x: '-10%',
    y: '-10%',
    width: '120%',
    height: '120%',
  });

  const turbulence = make('feTurbulence', {
    type: 'fractalNoise',
    baseFrequency: '0.02 0.06',
    numOctaves: '2',
    seed: '3',
    result: 'noise',
  });

  // Ping-pong baseFrequency so the loop has no hard jump
  turbulence.append(
    make('animate', {
      attributeName: 'baseFrequency',
      dur: '12s',
      keyTimes: '0;0.5;1',
      values: '0.02 0.06;0.035 0.09;0.02 0.06',
      repeatCount: 'indefinite',
    })
  );

  const displacement = make('feDisplacementMap', {
    in: 'SourceGraphic',
    in2: 'noise',
    scale: '16',
  });

  filter.append(turbulence, displacement);

  const gradient = make('linearGradient', {
    id: 'sea-depth',
    x1: '0',
    y1: '0',
    x2: '0',
    y2: '1',
  });
  gradient.append(
    make('stop', { offset: '0%', 'stop-color': '#1d6fa5' }),
    make('stop', { offset: '100%', 'stop-color': '#0b3954' })
  );

  defs.append(filter, gradient);

  // Oversize the rect so displaced edges never expose blank gaps
  const surface = make('rect', {
    x: '-20',
    y: '-20',
    width: '440',
    height: '440',
    fill: 'url(#sea-depth)',
    filter: 'url(#water-ripple)',
  });

  // Subtle light bands give feDisplacementMap visible texture to warp
  const glints = make('g', {
    filter: 'url(#water-ripple)',
    opacity: '0.22',
    stroke: '#b8e8ff',
    'stroke-width': '6',
    fill: 'none',
  });
  for (let y = 40; y < 400; y += 64) {
    glints.append(make('path', { d: `M -20 ${y} Q 100 ${y - 18} 200 ${y} T 420 ${y}` }));
  }

  svg.append(defs, surface, glints);
  return svg;
}

export {createAnimatedWater}