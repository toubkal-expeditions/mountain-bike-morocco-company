"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import { useState } from "react";
import type { Article } from "@/data/types";
import { ArticleCard } from "@/generated-i18n/fr/components/cards";
export function ArticleGrid({ articles }: {
    articles: Article[];
}) {
    const [limit, setLimit] = useState(12);
    return <><div className="journal-grid">{MBMT(articles.slice(0, limit).map(a => <ArticleCard key={a.source} article={a}/>))}</div>{MBMT(limit < articles.length && <div className="center-action"><button type="button" className="btn" onClick={() => setLimit(n => n + 12)}>{MBMT("Load more \u2193")}</button></div>)}</>;
}
