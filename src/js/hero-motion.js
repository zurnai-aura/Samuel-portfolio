import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initHeroMotion(root = document) {
  const hero = root.querySelector('[data-hero-sequence]');
  const identity = hero?.querySelector('[data-hero-identity]');
  const object = hero?.querySelector('[data-hero-object]');
  const message = hero?.querySelector('[data-hero-message]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!hero || !identity || !object || !message || reducedMotion) return;

  hero.setAttribute('data-motion-ready', '');

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.65
    }
  });

  timeline
    .to(identity, { autoAlpha: 0, y: -32, duration: 0.22, ease: 'none' }, 0.08)
    .to(object, { scale: 0.72, yPercent: -30, rotation: 18, duration: 0.58, ease: 'none' }, 0.18)
    .fromTo(
      message,
      { autoAlpha: 0, y: 48 },
      { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' },
      0.58
    );
}
