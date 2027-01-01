import { PageHero } from "../components/PageHero";
import { LegalText } from "../components/LegalText";
import { LEGAL_UPDATED, TEXT_TERMS } from "../lib/legal";
import { pageMeta } from "../lib/seo";

export const metadata = pageMeta({ title: "Text Message Terms", description: "How text messages from The Gym Nest Nampa work, including how to opt out and get help.", path: "/sms-terms" });

export default function Page() {
  return (
    <>
      <PageHero title="Text Message Terms" intro={`Last updated ${LEGAL_UPDATED}`} crumbs={[{ name: "Home", path: "/" }, { name: "Text Message Terms", path: "/sms-terms" }]} />
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-4 sm:px-6">
        <LegalText sections={TEXT_TERMS} current="/sms-terms" />
      </section>
    </>
  );
}
