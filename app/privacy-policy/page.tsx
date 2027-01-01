import { PageHero } from "../components/PageHero";
import { LegalText } from "../components/LegalText";
import { LEGAL_UPDATED, PRIVACY } from "../lib/legal";
import { pageMeta } from "../lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: "What The Gym Nest Nampa collects, how we use it, and how we handle text message consent.", path: "/privacy-policy" });

export default function Page() {
  return (
    <>
      <PageHero title="Privacy Policy" intro={`Last updated ${LEGAL_UPDATED}`} crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }]} />
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-4 sm:px-6">
        <LegalText sections={PRIVACY} current="/privacy-policy" />
      </section>
    </>
  );
}
