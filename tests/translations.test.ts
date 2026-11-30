import { describe, it, expect } from 'vitest';
import { translations } from '../src/i18n/translations';

describe('Translations Dictionary Completeness', () => {
  it('contains hi, hinglish, and en dictionaries', () => {
    expect(translations.hi).toBeDefined();
    expect(translations.hinglish).toBeDefined();
    expect(translations.en).toBeDefined();
  });

  it('has identical keys across languages', () => {
    const enKeys = Object.keys(translations.en);
    const hiKeys = Object.keys(translations.hi);
    const hinglishKeys = Object.keys(translations.hinglish);

    enKeys.forEach((key) => {
      expect(hiKeys).toContain(key);
      expect(hinglishKeys).toContain(key);
    });
  });

  it('has essential voice and emergency keys defined', () => {
    expect(translations.hi.tapToSpeak).toBeTruthy();
    expect(translations.hi.confirmMedicine).toBeTruthy();
    expect(translations.hi.medicalDisclaimer).toBeTruthy();
    expect(translations.hinglish.tapToSpeak).toBeTruthy();
    expect(translations.en.tapToSpeak).toBeTruthy();
  });
});
