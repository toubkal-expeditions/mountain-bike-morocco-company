import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
export type HeroFact = {
    label: string;
    value: string;
};
/** A compact definition list, rendered as part of the photograph rather than a separate section. */
export function HeroFacts({ facts, label = "At a glance" }: {
    facts: readonly HeroFact[];
    label?: string;
}) {
    const items = facts.filter(f => f.label.trim() && f.value.trim());
    if (!items.length)
        return null;
    return <dl className="hero-facts" aria-label={MBMT(label)}>{MBMT(items.map((f, i) => <div key={i}><dt>{MBMT(f.label)}</dt><dd>{MBMT(f.value)}</dd></div>))}</dl>;
}
