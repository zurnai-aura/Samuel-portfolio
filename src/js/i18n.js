const STORAGE_KEY = 'portfolio-locale';

function lookup(source, path) {
  return path.split('.').reduce((value, key) => value?.[key], source);
}

export function createTranslator({
  locales,
  defaultLocale = 'en',
  storage = globalThis.localStorage
} = {}) {
  let locale = defaultLocale;

  try {
    const storedLocale = storage?.getItem(STORAGE_KEY);
    if (Object.hasOwn(locales, storedLocale)) locale = storedLocale;
  } catch {
    locale = defaultLocale;
  }

  const translator = {
    getLocale: () => locale,

    setLocale(nextLocale) {
      locale = Object.hasOwn(locales, nextLocale) ? nextLocale : defaultLocale;

      try {
        storage?.setItem(STORAGE_KEY, locale);
      } catch {
        // The page remains translatable when browser storage is unavailable.
      }

      return locale;
    },

    translate(key) {
      return lookup(locales[locale], key) ?? lookup(locales[defaultLocale], key) ?? key;
    },

    apply(root = document) {
      root.documentElement?.setAttribute('lang', locale);

      root.querySelectorAll?.('[data-i18n]').forEach((element) => {
        element.textContent = translator.translate(element.dataset.i18n);
      });

      root.querySelectorAll?.('[data-i18n-aria-label]').forEach((element) => {
        element.setAttribute('aria-label', translator.translate(element.dataset.i18nAriaLabel));
      });

      root.querySelectorAll?.('[data-i18n-alt]').forEach((element) => {
        element.setAttribute('alt', translator.translate(element.dataset.i18nAlt));
      });

      root.querySelectorAll?.('[data-i18n-open-label]').forEach((element) => {
        element.dataset.openLabel = translator.translate(element.dataset.i18nOpenLabel);
      });

      root.querySelectorAll?.('[data-i18n-close-label]').forEach((element) => {
        element.dataset.closeLabel = translator.translate(element.dataset.i18nCloseLabel);
      });

      root.querySelectorAll?.('[data-locale]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.locale === locale));
      });
    }
  };

  return translator;
}
