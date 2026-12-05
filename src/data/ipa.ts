import { BASE } from './ipa/base';
import { beeIpa } from './ipa/bee';
import { cornIpa } from './ipa/corn';
import { eiffelIpa } from './ipa/eiffel';
import { jeansIpa } from './ipa/jeans';
import { princeIpa } from './ipa/prince';
import { rainbowIpa } from './ipa/rainbow';

export const IPA: Record<string, string> = {
  ...BASE,
  ...beeIpa,
  ...cornIpa,
  ...eiffelIpa,
  ...jeansIpa,
  ...princeIpa,
  ...rainbowIpa
};

export const WORD_PATTERN = /([A-Za-z0-9']+)/;

export function splitEnglish(text: string): string[] {
  return text.split(WORD_PATTERN);
}

export function extractWords(text: string): string[] {
  return splitEnglish(text)
    .filter((_, index) => index % 2 === 1)
    .map((word) => word.toLowerCase());
}

export function ipaOf(word: string): string | undefined {
  return IPA[word.toLowerCase()];
}
