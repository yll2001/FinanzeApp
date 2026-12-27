import { describe, expect, it } from 'vitest';
import { DICTIONARIES, LANGUAGES, type TKey } from '@/i18n/languages';
import { translateBilingual } from '@/i18n/translate';

const keys = Object.keys(DICTIONARIES.de) as TKey[];
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join();

describe.each(LANGUAGES.map((l) => l.code))('Gjuha %s', (lang) => {
  it('ka çdo tekst dhe të njëjtat vende për vlera', () => {
    for (const key of keys) {
      expect(DICTIONARIES[lang][key], key).toBeTruthy();
      expect(placeholders(DICTIONARIES[lang][key]), key).toBe(placeholders(DICTIONARIES.de[key]));
    }
  });
});

describe('Gjermanishtja në kllapa', () => {
  it('shfaqet pranë përkthimit', () => {
    expect(translateBilingual('sq', 'hw', 'f.street')).toMatchObject({ de: DICTIONARIES.de['f.street'] });
  });
  it('mbetet te shkurtimet që mbarojnë me pikë', () => {
    expect(translateBilingual('sq', 'hw', 'f.vatId')).toMatchObject({ de: 'USt-IdNr.' });
  });
  it('mungon kur aplikacioni është në gjermanisht', () => {
    expect(translateBilingual('de', 'hw', 'f.street').de).toBeUndefined();
  });
});
