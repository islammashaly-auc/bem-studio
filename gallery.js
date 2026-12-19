const lensStage = document.getElementById('w-lens-stage');
const canvas = document.getElementById('w-particle-canvas');
const context = canvas?.getContext('2d', { alpha:true });
const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const MODES = {
  carbon:{label:'Carbon',color:'#3de8b0',rgb:[61,232,176]},
  energy:{ label:'Energy', color:'#3de8b0', rgb:[61, 232, 176] },
  daylight:{ label:'Daylight', color:'#f0a832', rgb:[240, 168, 50] },
  wind:{ label:'Wind', color:'#4a9ef0', rgb:[74, 158, 240] },
  solar:{ label:'Solar', color:'#ffd34e', rgb:[255, 211, 78] },
};
const SOLAR_PANEL_PATHS = [
  'M11 2h2',
  'm14.28 14-4.56 8',
  'm21 22-1.558-4H4.558',
  'M3 10v2',
  'M6.245 15.04A2 2 0 0 1 8 14h12a1 1 0 0 1 .864 1.505l-3.11 5.457A2 2 0 0 1 16 22H4a1 1 0 0 1-.863-1.506z',
  'M7 2a4 4 0 0 1-4 4',
  'm8.66 7.66 1.41 1.41',
];
const SVG_NS = 'http://www.w3.org/2000/svg';
// The particle field occupies 73% of the 440-unit lens. This ratio maps its
// canvas radius precisely to the innermost SVG circle at r=126.
const GRID_RADIUS_RATIO = 126 / (440 * .73);

let morph, currentMode='energy',canvasSide=0,particles=[],particleGridSize=0,tickerAttached=false;
const pointer = { x:0, y:0, active:false };
// Numeric channels are tweened explicitly. GSAP otherwise treats `color` on a
// plain canvas state object inconsistently across builds, which could leave the
// particle grid on the initial Energy green while the SVG lens changed mode.
const particleState = {
  morph:1, pulse:0, entryProgress:1,
  red:MODES.energy.rgb[0], green:MODES.energy.rgb[1], blue:MODES.energy.rgb[2],
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (from, to, progress) => from + (to - from) * progress;

function buildLensTicks() {
  const group = document.getElementById('w-lens-ticks');
  if (!group || group.childElementCount) return;
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 120; index++) {
    const angle = (index / 120) * Math.PI * 2 - Math.PI / 2;
    const major = index % 10 === 0;
    const medium = index % 5 === 0;
    const innerRadius = major ? 183 : medium ? 187 : 191;
    const outerRadius = major ? 203 : 200;
    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', String(220 + Math.cos(angle) * innerRadius));
    line.setAttribute('y1', String(220 + Math.sin(angle) * innerRadius));
    line.setAttribute('x2', String(220 + Math.cos(angle) * outerRadius));
    line.setAttribute('y2', String(220 + Math.sin(angle) * outerRadius));
    fragment.appendChild(line);
  }
  group.appendChild(fragment);
}

function drawModeMask(maskContext, mode, side) {
  const center = side / 2;
  // The expanded field restores the original on-lens icon footprint at this
  // scale while supplying more grid samples for the glyph's fine detail.
  const iconScale = side / 60;
  maskContext.clearRect(0, 0, side, side);
  maskContext.save();
  maskContext.translate(center, center);
  maskContext.scale(iconScale, iconScale);
  maskContext.translate(-12, -12);
  maskContext.fillStyle = '#fff';
  maskContext.strokeStyle = '#fff';
  maskContext.lineWidth = 2;
  maskContext.lineCap = 'round';
  maskContext.lineJoin = 'round';

  if (mode === 'energy') {
    maskContext.fill(new Path2D('M13.2 1.8 3.8 13.4a1 1 0 0 0 .78 1.63h6.05l-1.1 6.02a1 1 0 0 0 1.75.82l9.03-11.28A1 1 0 0 0 19.53 9h-5.86l1.28-6.38a1 1 0 0 0-1.75-.82Z'));
  } else if (mode === 'daylight') {
    maskContext.beginPath();
    maskContext.arc(12, 12, 4, 0, Math.PI * 2);
    maskContext.stroke();
    maskContext.stroke(new Path2D('M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41'));
  } else if (mode === 'carbon') {
    lensStage.querySelectorAll('.carbon svg path').forEach(path => maskContext.stroke(new Path2D(path.getAttribute('d'))));
  } else if (mode === 'solar') {
    SOLAR_PANEL_PATHS.forEach(path => maskContext.stroke(new Path2D(path)));
  } else {
    maskContext.stroke(new Path2D('M3 8h10.5a2.5 2.5 0 1 0-2.45-3M3 12h15.5a2.5 2.5 0 1 1-2.45 3M3 16h7'));
  }
  maskContext.restore();
}

function backgroundParticleStyle(distance) {
  const edgeDistance = canvasSide * GRID_RADIUS_RATIO;
  const radialStrength = Math.pow(clamp(1 - distance / edgeDistance, 0, 1), .7);
  return {
    radius:canvasSide * (.0024 + .0071 * radialStrength),
    opacity:.08 + .67 * radialStrength,
  };
}

function modeTargets(mode) {
  if (!canvasSide || !particles.length) return [];
  const maskCanvas = document.createElement('canvas');
  const maskSize = Math.max(1, Math.round(canvasSide));
  maskCanvas.width = maskSize;
  maskCanvas.height = maskSize;
  const maskContext = maskCanvas.getContext('2d', { willReadFrequently:true });
  drawModeMask(maskContext, mode, maskSize);
  const pixels = maskContext.getImageData(0, 0, maskSize, maskSize).data;
  const center = canvasSide / 2;

  return particles.map(particle => {
    const sampleX = clamp(Math.round(particle.baseX), 0, maskSize - 1);
    const sampleY = clamp(Math.round(particle.baseY), 0, maskSize - 1);
    const alpha = pixels[(sampleY * maskSize + sampleX) * 4 + 3] / 255;
    const distance = Math.hypot(particle.baseX - center, particle.baseY - center);
    const backgroundStyle = backgroundParticleStyle(distance);
    const icon = alpha > .12 ? clamp(alpha * 1.15, 0, 1) : 0;
    return {
      radius:icon ? canvasSide * .01025 : backgroundStyle.radius,
      opacity:icon ? 1 : backgroundStyle.opacity,
      icon,
    };
  });
}

function rebuildParticles() {
  if (!canvasSide) return;
  // Extend the existing spacing with three new rows/columns on every side so
  // the grid reaches the first inner circle without stretching its dots.
  const count = canvasSide < 230 ? 25 : 27;
  particleGridSize = count;
  const padding = canvasSide * (.5 - GRID_RADIUS_RATIO);
  const span = canvasSide - padding * 2;
  const step = span / (count - 1);
  const center = canvasSide / 2;
  const previous = particles;
  particles = [];

  for (let row = 0; row < count; row++) {
    for (let column = 0; column < count; column++) {
      const baseX = padding + column * step;
      const baseY = padding + row * step;
      const distanceFromCenter = Math.hypot(baseX - center, baseY - center);
      if (distanceFromCenter > canvasSide * GRID_RADIUS_RATIO) continue;
      const old = previous[particles.length];
      // Every grid point begins on the circumference along its own radial
      // direction. The centre point uses a stable upward origin.
      const entryAngle = distanceFromCenter > .001
        ? Math.atan2(baseY - center, baseX - center)
        : -Math.PI / 2;
      const entryRadius = canvasSide * (GRID_RADIUS_RATIO - .004);
      particles.push({
        baseX, baseY,
        entryX:center + Math.cos(entryAngle) * entryRadius,
        entryY:center + Math.sin(entryAngle) * entryRadius,
        x:old?.x ?? baseX, y:old?.y ?? baseY,
        vx:0, vy:0,
        fromRadius:old?.targetRadius ?? 1, targetRadius:1,
        fromOpacity:old?.targetOpacity ?? .2, targetOpacity:.2,
        fromIcon:old?.targetIcon ?? 0, targetIcon:0,
      });
    }
  }
}

function resizeParticleCanvas() {
  if (!canvas || !context) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const nextSide = Math.min(rect.width, rect.height);
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(rect.width * pixelRatio));
  canvas.height = Math.max(1, Math.round(rect.height * pixelRatio));
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  canvasSide = nextSide;
  rebuildParticles();
  setParticleTargets(currentMode, true);
  renderParticles();

}

function particleValue(particle, fromKey, targetKey) {
  return mix(particle[fromKey], particle[targetKey], particleState.morph);
}

function renderParticles() {
  if (!context || !canvasSide) return;
  context.clearRect(0, 0, canvasSide, canvasSide);
  const activeColor = `rgb(${Math.round(particleState.red)},${Math.round(particleState.green)},${Math.round(particleState.blue)})`;

  const entryProgress = clamp(particleState.entryProgress, 0, 1);
  for (const particle of particles) {
    if (entryProgress >= 1) {
      const dxHome = particle.baseX - particle.x;
      const dyHome = particle.baseY - particle.y;
      particle.vx += dxHome * .045;
      particle.vy += dyHome * .045;

      if (pointer.active && !reduceMotionQuery.matches) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const influence = clamp(1 - distance / (canvasSide * .28), 0, 1);
        if (influence > 0) {
          const force = influence * influence * 1.45;
          particle.vx += dx / distance * force;
          particle.vy += dy / distance * force;
        }
      }

      particle.vx *= .82;
      particle.vy *= .82;
      particle.x += particle.vx;
      particle.y += particle.vy;
    }

    const icon = particleValue(particle, 'fromIcon', 'targetIcon');
    const entryScale = mix(.16, 1, entryProgress);
    const radius = particleValue(particle, 'fromRadius', 'targetRadius') *
      (1 + particleState.pulse * .18 * icon) * entryScale;
    particle.renderIcon = icon;
    particle.renderRadius = radius;
    particle.renderOpacity = particleValue(particle, 'fromOpacity', 'targetOpacity') * entryProgress;
    particle.renderEntryOpacity = entryProgress;
    particle.renderX = mix(particle.entryX, particle.x, entryProgress);
    particle.renderY = mix(particle.entryY, particle.y, entryProgress);
  }

  // Keep the field circular even while pointer repulsion displaces particles.
  // The SVG inner ring is layered above this clipped edge for a clean bezel.
  context.save();
  context.beginPath();
  context.arc(canvasSide / 2, canvasSide / 2, canvasSide * GRID_RADIUS_RATIO, 0, Math.PI * 2);
  context.clip();

  // The selected icon gets an additive emission pass before its crisp core.
  // This gives the small canvas dots the same apparent intensity as the thick
  // active SVG quarter without washing out the lower-opacity analysis grid.
  context.save();
  context.globalCompositeOperation = 'lighter';
  context.fillStyle = activeColor;
  context.shadowColor = activeColor;
  // A tight halo keeps the active dots as luminous as the quarter ring while
  // preserving the smaller simulation icon's silhouette between grid points.
  context.shadowBlur = Math.max(4, canvasSide * .018);
  for (const particle of particles) {
    if (particle.renderIcon < .12) continue;
    context.globalAlpha = (.42 + particle.renderIcon * .4) * particle.renderEntryOpacity;
    context.beginPath();
    context.arc(particle.renderX, particle.renderY, Math.max(.6, particle.renderRadius * 1.08), 0, Math.PI * 2);
    context.fill();
  }
  context.restore();

  context.fillStyle = activeColor;
  for (const particle of particles) {
    context.globalAlpha = particle.renderIcon > .12 ? particle.renderEntryOpacity : particle.renderOpacity;
    context.beginPath();
    context.arc(particle.renderX, particle.renderY, Math.max(.45, particle.renderRadius), 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
  context.restore();
}

function attachTicker() {
  if (tickerAttached || reduceMotionQuery.matches) return;
  gsap.ticker.add(renderParticles);
  tickerAttached = true;
}

function detachTicker() {
  if (!tickerAttached) return;
  gsap.ticker.remove(renderParticles);
  tickerAttached = false;
}

function setParticleTargets(mode, immediate = false) {
  const targets = modeTargets(mode);
  if (!targets.length) return;
  morph?.kill();
  targets.forEach((target, index) => {
    const particle = particles[index];
    const progress = particleState.morph;
    particle.fromRadius = mix(particle.fromRadius, particle.targetRadius, progress);
    particle.fromOpacity = mix(particle.fromOpacity, particle.targetOpacity, progress);
    particle.fromIcon = mix(particle.fromIcon, particle.targetIcon, progress);
    particle.targetRadius = target.radius;
    particle.targetOpacity = target.opacity;
    particle.targetIcon = target.icon;
  });
  particleState.morph = immediate ? 1 : 0;
  if (immediate || reduceMotionQuery.matches) {
    renderParticles();
    return;
  }
  morph = gsap.to(particleState, {
    morph:1, duration:.86, ease:'power3.inOut', overwrite:'auto',
    onComplete:() => { morph = null; },
  });
}

function bindParticleInteraction() {
  if (!canvas) return;
  canvas.addEventListener('pointermove', event => {
    if (reduceMotionQuery.matches) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) * canvasSide / rect.width;
    pointer.y = (event.clientY - rect.top) * canvasSide / rect.height;
    pointer.active = true;
  }, { passive:true });
  canvas.addEventListener('pointerleave', () => { pointer.active = false; });
  canvas.addEventListener('pointercancel', () => { pointer.active = false; });
}

const aspects = {
  energy:['Energy demand','Compare monthly heating and cooling loads with EnergyPlus. Change insulation or glazing to see when the building needs the most cooling.','energy'],
  daylight:['Daylight','Map daylight with Radiance. Check whether a deeper overhang reduces direct sunlight while keeping the back of the room bright.','daylight'],
  solar:['Solar exposure','Inspect annual irradiation across walls and roofs. Identify shaded surfaces and screen potential locations for photovoltaics.','solar'],
  wind:['Airflow','Explore natural ventilation by changing the position of openings. The 2D airflow patterns are qualitative and cannot establish ventilation rates.','wind-dark'],
  carbon:['Embodied carbon','Explore the carbon footprint of materials and assemblies. This experimental assessment covers product stages A1–A3. Missing factors leave the total incomplete.','carbon']
};
const controls = lensStage.querySelectorAll('[data-lens-select]');
const arcs = lensStage.querySelectorAll('[data-lens-arc]');
const screenLink = document.querySelector('#screen');
function select(mode) {
  currentMode = mode;
  const [title,copy,file] = aspects[mode];
  const {color,rgb} = MODES[mode];
  lensStage.dataset.mode = mode;
  lensStage.style.setProperty('--lens-color',color);
  controls.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.lensSelect===mode));
  arcs.forEach(arc=>arc.classList.toggle('is-active',arc.dataset.lensArc===mode));
  document.querySelector('#aspect-title').textContent=title;
  document.querySelector('#aspect-text').textContent=copy;
  screenLink.href='images/'+file+'.webp';
  screenLink.firstElementChild.src=screenLink.href;
  screenLink.firstElementChild.alt='ENV Studio — '+title;
  [particleState.red,particleState.green,particleState.blue]=rgb;
  setParticleTargets(mode,reduceMotionQuery.matches);
}
let pinned=false, visible=false, interval;
function animate(){
  clearInterval(interval);
  detachTicker();
  if(!visible || reduceMotionQuery.matches) return;
  attachTicker();
  if(!pinned) interval=setInterval(()=>{
    const names=Object.keys(aspects);
    select(names[(names.indexOf(currentMode)+1)%names.length]);
  },8500);
}
for(const el of [...controls,...arcs]){
  const activate=()=>{
    pinned=true;
    clearInterval(interval);
    select(el.dataset.lensSelect || el.dataset.lensArc);
  };
  el.onclick=activate;
  el.onpointerenter=e=>{if(e.pointerType==='mouse')activate()};
}
buildLensTicks();
bindParticleInteraction();
resizeParticleCanvas();
select('energy');
new ResizeObserver(resizeParticleCanvas).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;animate()}).observe(lensStage);
reduceMotionQuery.onchange=()=>{select(currentMode);animate()};
