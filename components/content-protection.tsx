"use client";

import { useEffect } from "react";
import "@/app/content-protection.css";

// CSS protects text immediately. After hydration, add ordinary DOM listeners
// without rendering a script tag, injecting HTML or changing the page markup.
const allowed = [
  "form","input","textarea","select","[contenteditable]:not([contenteditable='false'])",
  "[role='textbox']","[role='combobox']","[role='searchbox']","[role='spinbutton']",
  "nav","address",".contact-channel",".localized-contact-details",
  "a[href^='mailto:']","a[href^='tel:']","a[href*='wa.me/']","a[href*='api.whatsapp.com/']","a[download]",
  ".route-figure",".osm-canvas",".osm-tiles","[data-allow-copy]",
].join(",");
const controls = "a,button,summary,[role='button'],[role='link']";

function element(node: EventTarget | Node | null): Element | null {
  return node instanceof Element ? node : node instanceof Node ? node.parentElement : null;
}
function editorial(target: Element | null): target is Element {
  return !!target && !!target.closest("main#main") && !target.closest(allowed);
}
function protectedSelection(): boolean {
  const selection = window.getSelection();
  const main = document.querySelector("main#main");
  if (!selection || selection.isCollapsed || !main) return false;
  for (let i = 0; i < selection.rangeCount; i++) {
    const range = selection.getRangeAt(i);
    if (!range.collapsed && range.intersectsNode(main) &&
        !element(range.commonAncestorContainer)?.closest(allowed)) return true;
  }
  return false;
}
function overPhoto(target: Element, event: MouseEvent): boolean {
  if (target.closest("img, picture")) return true;
  // Card links/buttons may overlap their images, so also inspect the clicked area.
  const card = target.closest("a,button,[role='button'],[role='link']");
  if (!card) return false;
  for (const image of card.querySelectorAll("img")) {
    const box = image.getBoundingClientRect();
    if (box.width && box.height && event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom) return true;
  }
  return false;
}

export function ContentProtection() {
  useEffect(() => {
    const onCopy = (event: ClipboardEvent) => {
      if (element(event.target)?.closest(allowed)) return;
      if (protectedSelection()) event.preventDefault();
    };
    const onContextMenu = (event: MouseEvent) => {
      const target = element(event.target);
      if (editorial(target) && (overPhoto(target, event) || !target.closest(controls))) {
        event.preventDefault();
      }
    };
    const onDrag = (event: DragEvent) => {
      const target = element(event.target);
      if (editorial(target) && (overPhoto(target, event) || protectedSelection())) {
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
