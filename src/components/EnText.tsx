import { ipaOf, splitEnglish } from '../data/ipa';

export function EnText({ text }: { text: string }) {
  const segments = splitEnglish(text);

  return (
    <span className="entext">
      {segments.map((segment, index) => {
        if (index % 2 === 0) return <span key={index}>{segment}</span>;
        const ipa = ipaOf(segment);
        return (
          <span className="w" key={index}>
            <span className="w-en">{segment}</span>
            {ipa && <span className="w-ipa">{ipa}</span>}
          </span>
        );
      })}
    </span>
  );
}
