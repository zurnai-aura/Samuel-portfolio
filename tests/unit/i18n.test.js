import { describe, expect, it } from 'vitest';
import { en } from '../../src/i18n/en.js';
import { nl } from '../../src/i18n/nl.js';
import { createTranslator } from '../../src/js/i18n.js';

const locales = {
  en: { nav: { work: 'Work' } },
  nl: { nav: { work: 'Werk' } }
};

function collectKeys(source, prefix = '') {
  return Object.entries(source).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'object' ? collectKeys(value, path) : path;
  });
}

describe('translator', () => {
  it('falls back to English for an unsupported locale', () => {
    const translator = createTranslator({ locales, defaultLocale: 'en' });

    translator.setLocale('fr');

    expect(translator.getLocale()).toBe('en');
    expect(translator.translate('nav.work')).toBe('Work');
  });

  it('returns the key when a translation is missing in all locales', () => {
    const translator = createTranslator({ locales, defaultLocale: 'en' });

    expect(translator.translate('missing.key')).toBe('missing.key');
  });

  it('starts with a supported locale stored by an earlier visit', () => {
    const storage = {
      getItem: () => 'nl',
      setItem: () => {}
    };

    const translator = createTranslator({ locales, defaultLocale: 'en', storage });

    expect(translator.getLocale()).toBe('nl');
    expect(translator.translate('nav.work')).toBe('Werk');
  });

  it('translates image alternative text', () => {
    const image = {
      dataset: { i18nAlt: 'project.alt' },
      setAttribute: (name, value) => {
        image[name] = value;
      }
    };
    const root = {
      documentElement: { setAttribute: () => {} },
      querySelectorAll: (selector) => selector === '[data-i18n-alt]' ? [image] : []
    };
    const translator = createTranslator({
      locales: {
        en: { project: { alt: 'English description' } },
        nl: { project: { alt: 'Nederlandse beschrijving' } }
      },
      defaultLocale: 'en'
    });

    translator.setLocale('nl');
    translator.apply(root);

    expect(image.alt).toBe('Nederlandse beschrijving');
  });

  it('keeps the English and Dutch locale structures aligned', () => {
    expect(collectKeys(nl).sort()).toEqual(collectKeys(en).sort());
  });
});
