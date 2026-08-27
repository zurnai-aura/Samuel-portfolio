import '@fontsource-variable/geist/wght.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '../css/tokens.css';
import '../css/reset.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/components.css';
import '../css/pages.css';
import { projects } from '../data/projects.js';
import { en } from '../i18n/en.js';
import { nl } from '../i18n/nl.js';
import { createTranslator } from './i18n.js';
import { initNavigation } from './navigation.js';
import { getFeaturedProjects, getPublishedProjects, renderProjectCards } from './project-renderer.js';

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

if (document.querySelector('[data-hero-sequence]')) {
  import('./hero-motion.js').then(({ initHeroMotion }) => initHeroMotion());
}

document.addEventListener('click', (event) => {
  const localeButton = event.target.closest('[data-locale]');
  if (!localeButton) return;

  translator.setLocale(localeButton.dataset.locale);
  updatePage();
});
