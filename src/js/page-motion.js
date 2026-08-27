import { gsap as defaultGsap } from 'gsap';
import { ScrollTrigger as defaultScrollTrigger } from 'gsap/ScrollTrigger';

const registeredInstances = new WeakSet();

function registerScrollTrigger(gsap, ScrollTrigger) {
  if (registeredInstances.has(gsap)) return;

  gsap.registerPlugin(ScrollTrigger);
  registeredInstances.add(gsap);
}

export function initPageMotion({
  root = document,
  gsap = defaultGsap,
  ScrollTrigger = defaultScrollTrigger,
  preferences = { reduce: true, finePointer: false }
} = {}) {
  const documentRoot = root.documentElement ? root : root.ownerDocument;

  if (!documentRoot || preferences.reduce) return () => {};

  registerScrollTrigger(gsap, ScrollTrigger);

  const createdTriggers = new Set();
  const track = (animation) => {
    if (animation?.scrollTrigger) createdTriggers.add(animation.scrollTrigger);
    return animation;
  };

  const context = gsap.context(() => {
    const revealTargets = gsap.utils.toArray(
      '[data-profile-intro], [data-contact-cta], .case-summary, .case-chapter, .case-process, .case-outcome, .next-project',
      root
    );

    revealTargets.forEach((element) => {
      track(gsap.from(element, {
        y: 36,
        opacity: 0.35,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true
        }
      }));
    });

    gsap.utils.toArray('.project-card__media', root).forEach((media) => {
      track(gsap.fromTo(
        media,
        { scale: 0.96 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: media,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5
          }
        }
      ));
    });

    gsap.utils.toArray('.case-media, .portrait-placeholder', root).forEach((media) => {
      track(gsap.fromTo(
        media,
        { yPercent: 2 },
        {
          yPercent: -2,
          ease: 'none',
          scrollTrigger: {
            trigger: media,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7
          }
        }
      ));
    });

  }, root);

  documentRoot.documentElement.dataset.motion = 'enhanced';

  return () => {
    createdTriggers.forEach((trigger) => trigger.kill());
    createdTriggers.clear();
    context.revert();
    documentRoot.documentElement.removeAttribute('data-motion');
  };
}
