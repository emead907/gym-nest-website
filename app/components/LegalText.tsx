import Link from "next/link";
import type { LegalSection } from "../lib/legal";

const LINKS: Record<string, string> = { "Privacy Policy": "/privacy-policy", "Text Message Terms": "/sms-terms" };

/** Turns the names of the two legal pages into links, except on the page itself. */
function withLinks(text: string, current: string) {
  return text.split(/(Privacy Policy|Text Message Terms)/).map((part, i) =>
    LINKS[part] && LINKS[part] !== current ? <Link key={i} href={LINKS[part]} className="font-bold text-navy underline">{part}</Link> : part,
  );
}

export function LegalText({ sections, current }: { sections: LegalSection[]; current: string }) {
  return (
    <>
      {sections.map((s, i) => (
        <div key={i}>
          {s.title && <h2 className="mt-10 font-display text-2xl font-bold text-navy">{s.title}</h2>}
          {s.text.map((t) => <p key={t} className="mt-3 leading-relaxed text-ink">{withLinks(t, current)}</p>)}
          {s.list.length > 0 && <ul className="mt-3 list-disc space-y-1.5 pl-6 text-ink">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
        </div>
      ))}
    </>
  );
}
