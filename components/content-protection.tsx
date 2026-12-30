"use client";

import { useEffect } from "react";
import "@/app/content-protection.css";

// Do not interfere with input, booking, contact, navigation, downloads or map tools.
const allowed = [
  "form", "input", "textarea", "select", "button",
  "[contenteditable]:not([contenteditable='false'])",
  "[role='textbox']", "[role='combobox']", "[role='listbox']",
  "[role='searchbox']", "[role='spinbutton']",
  "nav", "address", ".contact-channel", ".localized-contact-details",
  "a[href^='mailto:']", "a[href^='tel:']", "a[href*='wa.me/']",
  "a[href*='api.whatsapp.com/']", "a[download]",
  ".route-figure", ".osm-canvas", ".osm-tiles",
  "[data-allow-copy]",
].join(",");

function element(node: EventTarget | Node | null): Element | null {
  return node instanceof Element ? node : node instanceof Node ? node.parentElement : null;
}

function inEditorialContent(target: Element | null): target is Element {
  return !!target?.closest("main#main") && !target.closest(allowed);
}

function protectedSelection(): boolean {
  const selection = window.getSelection();
  const main = document.querySelector("main#main");
  if (!selection || selection.isCollapsed || !main) return false;

  for (let i = 0; i < selection.rangeCount; i++) {
    const range = selection.getRangeAt(i);
    if (range.collapsed || !range.intersectsNode(main)) continue;
    // Entirely within an allowed control/contact region: leave normal copying intact.
    if (element(range.commonAncestorContainer)?.closest(allowed)) continue;
    return true;
  }
  return false;
}

/** A casual copying deterrent, not DRM. Does not alter server-rendered content. */
export function ContentProtection() {
  useEffect(() => {
    const onCopy = (event: ClipboardEvent) => {
      if (element(event.target)?.closest(allowed)) return;
      if (protectedSelection()) event.preventDefault();
    };
    const onContextMenu = (event: MouseEvent) => {
      const target = element(event.target);
      if (!inEditorialContent(target)) return;
      // Protect photographs on image cards too, but keep link navigation menus.
      if (target.closest("img, picture") || !target.closest("a, summary, [role='button'], [role='link']")) {
        event.preventDefault();
      }
    };
    const onDrag = (event: DragEvent) => {
      const target = element(event.target);
      if (inEditorialContent(target) && (target.closest("img, picture") || protectedSelection())) {
        event.preventDefault();
      }
    };

    document.addEventListener("copy", onCopy, true);
    document.addEventListener("contextmenu", onContextMenu, true);
    document.addEventListener("dragstart", onDrag, true);

    return () => {
      document.removeEventListener("copy", onCopy, true);
      document.removeEventListener("contextmenu", onContextMenu, true);
      document.removeEventListener("dragstart", onDrag, true);
    };
  }, []);
  return null;
}
