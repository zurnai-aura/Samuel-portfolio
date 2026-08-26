import '@fontsource-variable/geist/wght.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '../css/tokens.css';
import '../css/reset.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/components.css';
import { en } from '../i18n/en.js';
import { nl } from '../i18n/nl.js';
import { createTranslator } from './i18n.js';
import { initNavigation } from './navigation.js';

document.documentElement.classList.add('js');

const translator = createTranslator({ locales: { en, nl } });
translator.apply();
initNavigation();

document.addEventListener('click', (event) => {
  const localeButton = event.target.closest('[data-locale]');
  if (!localeButton) return;

  translator.setLocale(localeButton.dataset.locale);
  translator.apply();
});
