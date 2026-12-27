import sq from './locales/sq.json';
import de from './locales/de.json';
import ar from './locales/ar.json';
import bs from './locales/bs.json';
import zh from './locales/zh.json';
import en from './locales/en.json';
import fr from './locales/fr.json';
import el from './locales/el.json';
import it from './locales/it.json';
import hr from './locales/hr.json';
import fa from './locales/fa.json';
import pl from './locales/pl.json';
import pt from './locales/pt.json';
import ro from './locales/ro.json';
import ru from './locales/ru.json';
import es from './locales/es.json';
import tr from './locales/tr.json';
import uk from './locales/uk.json';

/** Gjermanishtja është referenca: çelësat e saj janë lista e lejuar e çelësave. */
export type TKey = keyof typeof de;
export type Dictionary = Record<TKey, string>;

export const DICTIONARIES = { sq, de, ar, bs, zh, en, fr, el, it, hr, fa, pl, pt, ro, ru, es, tr, uk } satisfies Record<string, Dictionary>;
export type Lang = keyof typeof DICTIONARIES;

export interface LanguageInfo {
  code: Lang;
  german: string;
  native: string;
  rtl: boolean;
}

/** Shqipja del e para: përdoruesit kryesorë janë shqiptarët në Gjermani. */
export const LANGUAGES: LanguageInfo[] = [
  { code: 'sq', german: 'Albanisch', native: 'Shqip', rtl: false },
  { code: 'de', german: 'Deutsch', native: 'Deutsch', rtl: false },
  { code: 'ar', german: 'Arabisch', native: 'العربية', rtl: true },
  { code: 'bs', german: 'Bosnisch', native: 'Bosanski', rtl: false },
  { code: 'zh', german: 'Chinesisch (vereinfacht)', native: '简体中文', rtl: false },
  { code: 'en', german: 'Englisch', native: 'English', rtl: false },
  { code: 'fr', german: 'Französisch', native: 'Français', rtl: false },
  { code: 'el', german: 'Griechisch', native: 'Ελληνικά', rtl: false },
  { code: 'it', german: 'Italienisch', native: 'Italiano', rtl: false },
  { code: 'hr', german: 'Kroatisch', native: 'Hrvatski', rtl: false },
  { code: 'fa', german: 'Persisch (Farsi)', native: 'فارسی', rtl: true },
  { code: 'pl', german: 'Polnisch', native: 'Polski', rtl: false },
  { code: 'pt', german: 'Portugiesisch', native: 'Português', rtl: false },
  { code: 'ro', german: 'Rumänisch', native: 'Română', rtl: false },
  { code: 'ru', german: 'Russisch', native: 'Русский', rtl: false },
  { code: 'es', german: 'Spanisch', native: 'Español', rtl: false },
  { code: 'tr', german: 'Türkisch', native: 'Türkçe', rtl: false },
  { code: 'uk', german: 'Ukrainisch', native: 'Українська', rtl: false },
];

export const DEFAULT_LANG: Lang = 'sq';
export const languageInfo = (code: Lang) => LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
