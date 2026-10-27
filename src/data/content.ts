import { ceb } from './content-ceb';
import { fil } from './content-fil';
import { en } from './content-en';

export type Lang = 'ceb' | 'fil' | 'en';
export type { Content } from './content-ceb';

export function getContent(lang: Lang) {
  if (lang === 'en') return en;
  if (lang === 'fil') return fil;
  return ceb;
}

export { ceb, fil, en };
