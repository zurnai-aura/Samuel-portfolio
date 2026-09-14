function supportsWebGL(documentRoot) {
  try {
    const probe = documentRoot.createElement('canvas');
    return Boolean(probe.getContext('webgl2') || probe.getContext('webgl'));
  } catch {
    return false;
  }
}

function waitUntilNearViewport(container) {
  if (typeof IntersectionObserver !== 'function') return Promise.resolve(() => {});

  return new Promise((resolve) => {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      resolve(() => observer.disconnect());
    }, { rootMargin: '35% 0px' });
    observer.observe(container);
  });
}

export async function initStarController({ container, preferences }) {
  const documentRoot = container?.ownerDocument;
  const view = documentRoot?.defaultView;
  const constrainedMemory = Number(view?.navigator?.deviceMemory || 4) <= 2;

  if (!container || !documentRoot || !view || preferences.reduce || constrainedMemory || !supportsWebGL(documentRoot)) {
    return () => {};
  }

  const stopObserving = await waitUntilNearViewport(container);
  const { createOrganicStar } = await import('./organic-star.js');

  const canvas = documentRoot.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  container.append(canvas);

  const mobile = view.matchMedia('(max-width: 47.99rem)').matches;
  const star = createOrganicStar({ canvas, mobile });
  let frame = 0;
  let scrollProgress = 0;
  let pointerX = 0;
  let pointerY = 0;
  let currentX = 0;
  let currentY = 0;
  let isVisible = true;
  let visibilityObserver;

  const resize = () => {
    const bounds = container.getBoundingClientRect();
    star.resize(bounds.width, bounds.height);
  };
  const updateScroll = () => {
    const hero = container.closest('[data-hero]');
    if (!hero) return;
    const bounds = hero.getBoundingClientRect();
    scrollProgress = Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height - view.innerHeight)));
  };
  const updatePointer = (event) => {
    pointerX = (event.clientX / view.innerWidth - 0.5) * 0.18;
    pointerY = (event.clientY / view.innerHeight - 0.5) * 0.12;
  };
  const tick = () => {
    if (!isVisible || documentRoot.hidden) {
      frame = 0;
      return;
    }
    currentX += (pointerX - currentX) * 0.045;
    currentY += (pointerY - currentY) * 0.045;
    star.mesh.rotation.y = -0.34 + scrollProgress * 0.62 + currentX;
    star.mesh.rotation.x = -0.14 + scrollProgress * 0.14 - currentY;
    star.mesh.rotation.z = -0.08 + scrollProgress * 0.2;
    star.mesh.scale.set(
      1 + scrollProgress * 0.035,
      1 - scrollProgress * 0.025,
      1 + scrollProgress * 0.015
    );
    star.render();
    frame = view.requestAnimationFrame(tick);
  };
  const resume = () => {
    if (!frame && isVisible && !documentRoot.hidden) frame = view.requestAnimationFrame(tick);
  };

  if (typeof IntersectionObserver === 'function') {
    visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) resume();
    }, { rootMargin: '10% 0px' });
    visibilityObserver.observe(container);
  }

  resize();
  updateScroll();
  star.render();
  container.setAttribute('data-star-ready', '');
  view.addEventListener('resize', resize, { passive: true });
  view.addEventListener('scroll', updateScroll, { passive: true });
  documentRoot.addEventListener('visibilitychange', resume);
  if (preferences.finePointer) view.addEventListener('pointermove', updatePointer, { passive: true });
  frame = view.requestAnimationFrame(tick);

  return () => {
    stopObserving();
    view.cancelAnimationFrame(frame);
    view.removeEventListener('resize', resize);
    view.removeEventListener('scroll', updateScroll);
    documentRoot.removeEventListener('visibilitychange', resume);
    view.removeEventListener('pointermove', updatePointer);
    visibilityObserver?.disconnect();
    star.dispose();
    canvas.remove();
    container.removeAttribute('data-star-ready');
  };
}
