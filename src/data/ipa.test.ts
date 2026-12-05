import { describe, expect, it } from 'vitest';
import { CARDS } from './cards';
import { DEBATES } from './debates';
import { extractWords, IPA } from './ipa';
import { ITEMS } from './items';

function englishStrings(): string[] {
  const out: string[] = [];
  for (const item of ITEMS) {
    out.push(item.titleEn, item.referenceEn);
    for (const part of item.parts) out.push(part.labelEn, part.noteEn);
    for (const chunk of [...item.chunks, ...item.advancedChunks]) out.push(chunk.en);
    for (const fact of item.science) out.push(fact.en);
  }
  for (const card of CARDS) out.push(card.exampleEn);
  return out;
}

describe('ipa coverage', () => {
  it('every English word in the content has an IPA entry', () => {
    const missing = new Set<string>();
    for (const text of englishStrings()) {
      for (const word of extractWords(text)) {
        if (!IPA[word]) missing.add(word);
      }
    }
    expect([...missing]).toEqual([]);
  });

  it('debates stay in Chinese so no IPA is required', () => {
    const latin = DEBATES.flatMap((debate) =>
      [debate.topicZh, debate.claimZh, debate.conclusionZh].flatMap((text) =>
        extractWords(text)
      )
    );
    expect(latin).toEqual([]);
  });
});
