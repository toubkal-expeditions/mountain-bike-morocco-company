"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import { useEffect, useRef, useState, useCallback } from "react";
import { Photo } from "@/generated-i18n/fr/components/ui";
import type { RidePhoto } from "@/data/tour-photos";
export function TourGallery({ photos, title, copy }: {
    photos: RidePhoto[];
    title: string;
    copy?: {
        photos: string;
        collectionPhoto: string;
        close: string;
        previous: string;
        next: string;
    };
}) {
    const [active, setActive] = useState<number | null>(null);
    const dialog = useRef<HTMLDialogElement>(null), lastButton = useRef<HTMLButtonElement | null>(null);
    const close = useCallback(() => { dialog.current?.close(); setActive(null); lastButton.current?.focus({ preventScroll: true }); }, []);
    const move = useCallback((n: number) => setActive(i => i === null ? null : (i + n + photos.length) % photos.length), [photos.length]);
    useEffect(() => { if (active !== null && !dialog.current?.open)
        dialog.current?.showModal(); if (active === null && dialog.current?.open)
        dialog.current.close(); }, [active]);
    useEffect(() => { function key(e: KeyboardEvent) { if (active === null)
        return; if (e.key === "ArrowLeft")
        move(-1); if (e.key === "ArrowRight")
        move(1); } document.addEventListener("keydown", key); return () => document.removeEventListener("keydown", key); }, [active, move]);
    if (!photos.length)
        return null;
    const alt = (photo: RidePhoto, i: number) => photo.context === "tour" ? title + " — " + (copy?.photos || "ride photo") + " " + (i + 1) : (copy?.collectionPhoto || "Mountain Bike Morocco collection inspiration — photo") + " " + (i + 1);
    return <><div className="ride-photo-strip" aria-label={MBMT(title + " · " + (copy?.photos || "photos"))}>{MBMT(photos.map((photo, i) => <button key={photo.src} type="button" className="ride-photo-tile" aria-label={MBMT(alt(photo, i))} onClick={e => { lastButton.current = e.currentTarget; setActive(i); }}><Photo src={photo.src} alt={MBMT(alt(photo, i))} sizes="(max-width:600px) 30vw, 24vw"/>{MBMT(photo.context === "collection" && <span className="ride-photo-context">{MBMT(copy?.collectionPhoto || "Collection photo")}</span>)}<span className="ride-photo-expand" aria-hidden="true">↗</span></button>))}</div>
 <dialog ref={dialog} className="gallery-dialog" onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === dialog.current)
        close(); }} aria-label={MBMT(title + " · " + (copy?.photos || "photo gallery"))}>
 {MBMT(active !== null && <div className="gallery-modal-body"><div className="gallery-modal-top"><span>{MBMT(active + 1)} / {MBMT(photos.length)}</span><button type="button" aria-label={MBMT(copy?.close || "Close photo gallery")} onClick={close}>×</button></div><div className="gallery-modal-image"><Photo src={photos[active].src} alt={MBMT(alt(photos[active], active))} priority sizes="100vw"/></div><div className="gallery-modal-nav"><button type="button" onClick={() => move(-1)} aria-label={MBMT(copy?.previous || "Previous photo")}>←</button><span>{photos[active].context === "collection" ? (MBMT(copy?.collectionPhoto || "Collection photo · another ride in our programme")) : MBMT(title)}</span><button type="button" onClick={() => move(1)} aria-label={MBMT(copy?.next || "Next photo")}>→</button></div></div>)}
 </dialog></>;
}
