"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
const SavedContext = createContext<{
    ids: string[];
    toggle: (id: string) => void;
    ready: boolean;
}>({ ids: [], toggle: () => { }, ready: false });
export function SavedProvider({ children }: {
    children: ReactNode;
}) {
    const [ids, setIds] = useState<string[]>([]);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        try {
            const stored: unknown = JSON.parse(localStorage.getItem("mbm-saved") || "[]");
            if (Array.isArray(stored))
                setIds(stored.filter((x): x is string => typeof x === "string"));
        }
        catch { }
        setReady(true);
    }, []);
    useEffect(() => { if (ready) {
        try {
            localStorage.setItem("mbm-saved", JSON.stringify(ids));
        }
        catch { }
    } }, [ids, ready]);
    const toggle = (id: string) => setIds(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
    return <SavedContext.Provider value={{ ids, toggle, ready }}>{MBMT(children)}</SavedContext.Provider>;
}
export const useSaved = () => useContext(SavedContext);
export function SaveButton({ id, name, detail = false, labels }: {
    id: string;
    name: string;
    detail?: boolean;
    labels?: {
        save: string;
        remove: string;
    };
}) {
    const { ids, toggle } = useSaved(), on = ids.includes(id);
    return <button type="button" className={detail ? "btn btn-outline" : `save-btn ${on ? "is-saved" : ""}`} aria-label={MBMF("[[V0]]: [[V1]]", [on ? (labels?.remove || "Remove saved tour") : (labels?.save || "Save tour"), name])} aria-pressed={on} onClick={() => toggle(id)}>{detail ? (on ? MBMT("♥ Remove saved tour") : MBMT("♡ Save this journey")) : (on ? MBMT("♥") : MBMT("♡"))}</button>;
}
