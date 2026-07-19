// ============ Interactive Hero Robot ============
// The robot's head tilts and its eyes track the pointer anywhere in the hero.
// Click-and-drag the robot itself to relocate it within the hero stage.

document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  const stage = document.querySelector('.robot-stage');
  const wrap = document.querySelector('.robot-wrap');
  if (!hero || !stage || !wrap) return;

  const head = wrap.querySelector('.r-head');
  const pupilL = wrap.querySelector('.r-pupil-l');
  const pupilR = wrap.querySelector('.r-pupil-r');
  const antenna = wrap.querySelector('.r-antenna-tip');
  const armL = wrap.querySelector('.r-arm-l');
  const armR = wrap.querySelector('.r-arm-r');
  const body = wrap.querySelector('.r-body');

  let target = { x: 0, y: 0 };   // normalized -1..1 pointer offset from robot center
  let current = { x: 0, y: 0 };  // eased value
  let dragging = false;
  let dragStart = { x: 0, y: 0 };
  let pos = { x: 0, y: 0 };      // px offset of robot from its default rest position
  let waveTimer = null;

  function heroCenter() {
    const w = wrap.getBoundingClientRect();
    return {
      x: w.left + w.width / 2,
      y: w.top + w.height / 2,
    };
  }

  function onPointerMove(e) {
    const p = 'touches' in e ? e.touches[0] : e;
    if (dragging) {
      const heroRect = hero.getBoundingClientRect();
      const nx = pos.dragBaseX + (p.clientX - dragStart.x);
      const ny = pos.dragBaseY + (p.clientY - dragStart.y);
      const maxX = heroRect.width * 0.32;
      const maxY = heroRect.height * 0.26;
      pos.x = Math.max(-maxX, Math.min(maxX, nx));
      pos.y = Math.max(-maxY, Math.min(maxY, ny));
      wrap.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      return;
    }
    const c = heroCenter();
    const dx = p.clientX - c.x;
    const dy = p.clientY - c.y;
    const dist = Math.max(Math.hypot(dx, dy), 1);
    const clampedDist = Math.min(dist, 420);
    target.x = (dx / dist) * (clampedDist / 420);
    target.y = (dy / dist) * (clampedDist / 420);
  }

  function animate() {
    current.x += (target.x - current.x) * 0.08;
    current.y += (target.y - current.y) * 0.08;

    const tilt = current.x * 10;      // head tilt degrees
    const lift = current.y * 6;
    if (head) head.style.transform = `rotate(${tilt}deg) translateY(${lift}px)`;
    if (body) body.style.transform = `rotate(${tilt * 0.35}deg)`;

    const eyeRange = 3.2;
    if (pupilL) pupilL.setAttribute('cx', String(128 + current.x * eyeRange));
    if (pupilL) pupilL.setAttribute('cy', String(112 + current.y * eyeRange));
    if (pupilR) pupilR.setAttribute('cx', String(172 + current.x * eyeRange));
    if (pupilR) pupilR.setAttribute('cy', String(112 + current.y * eyeRange));

    if (antenna) antenna.style.transform = `translate(${current.x * 8}px, ${current.y * 4}px)`;

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('touchmove', onPointerMove, { passive: true });

  // Drag to reposition (relative to wherever the robot currently rests)
  function startDrag(e) {
    const p = 'touches' in e ? e.touches[0] : e;
    dragStart.x = p.clientX;
    dragStart.y = p.clientY;
    pos.dragBaseX = pos.x;
    pos.dragBaseY = pos.y;
    dragging = true;
    wrap.style.transition = 'none';
  }
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    wrap.style.transition = 'transform 0.6s cubic-bezier(.34,1.56,.64,1)';
    pos = { x: 0, y: 0 };
    wrap.style.transform = 'translate(0,0)';
  }
  wrap.addEventListener('mousedown', startDrag);
  wrap.addEventListener('touchstart', startDrag, { passive: true });
  window.addEventListener('mouseup', endDrag);
  window.addEventListener('touchend', endDrag);

  // Click = wave + bounce
  wrap.addEventListener('click', () => {
    if (waveTimer) clearTimeout(waveTimer);
    wrap.classList.add('waving');
    waveTimer = setTimeout(() => wrap.classList.remove('waving'), 900);
  });
});
