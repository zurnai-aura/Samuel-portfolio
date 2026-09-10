import '@fontsource-variable/geist/wght.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '../css/tokens.css';
import '../css/reset.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/components.css';
import '../css/pages.css';
import '../css/motion.css';
import { projects } from '../data/projects.js';
import { en } from '../i18n/en.js';
import { nl } from '../i18n/nl.js';
import { createTranslator } from './i18n.js';
import { initNavigation } from './navigation.js';
import { getFeaturedProjects, getPublishedProjects, renderProjectCards } from './project-renderer.js';
import { getMotionPreference } from './motion-preferences.js';

document.documentElement.classList.add('js');

const translator = createTranslator({ locales: { en, nl } });

function updatePage() {
  translator.apply();

  document.querySelectorAll('[data-project-list]').forEach((container) => {
    const projectList = container.dataset.projectList === 'featured'
      ? getFeaturedProjects(projects)
      : getPublishedProjects(projects);

    renderProjectCards({ container, projects: projectList, locale: translator.getLocale() });
  });
}

updatePage();
initNavigation();

const motionPreferences = getMotionPreference(globalThis.matchMedia?.bind(globalThis));
document.documentElement.dataset.motion = motionPreferences.reduce ? 'reduced' : 'standard';

if (!motionPreferences.reduce) {
  import('./page-motion.js').then(({ initPageMotion }) => {
    const cleanup = initPageMotion({ root: document, preferences: motionPreferences });
    window.addEventListener('pagehide', cleanup, { once: true });
  });
}

if (document.querySelector('[data-hero-sequence]')) {
  import('./hero-motion.js').then(({ initHeroMotion }) => initHeroMotion());
}

const starStage = document.querySelector('[data-star-stage]');
if (starStage) {
  import('./three/star-controller.js')
    .then(({ initStarController }) => initStarController({
      container: starStage,
      preferences: motionPreferences
    }))
    .then((cleanup) => window.addEventListener('pagehide', cleanup, { once: true }))
    .catch(() => starStage.removeAttribute('data-star-ready'));
}

document.addEventListener('click', (event) => {
  const localeButton = event.target.closest('[data-locale]');
  if (!localeButton) return;

  translator.setLocale(localeButton.dataset.locale);
  updatePage();
});
