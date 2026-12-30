import Script from "next/script";
import "@/app/content-protection.css";

/** Load protection before Next's hydration; CSS is included in initial styles. */
export function ContentProtection() {
  return <Script id="mbm-content-protection-v2" src="/mbm-content-protection-v2.js" strategy="beforeInteractive"/>;
}
