import { ContentProtection } from "@/components/content-protection";
import { FooterAssociations } from "@/components/localized-associations";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/de/translation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/generated-i18n/de/components/header";
import { Footer } from "@/generated-i18n/de/components/footer";
import { SavedProvider } from "@/generated-i18n/de/components/saved-provider";
import { destinations } from "@/data/catalog";
import { siteUrl } from "@/lib/seo";
import "@/app/globals.css";
import "@/app/premium-tours.css";
import "@/app/refinement.css";
import "@/app/expedition.css";
import "@/app/luxury-design.css";
import "@/app/editorial-enhancement.css";
import "@/app/hero-refinement.css";
import "@/app/bike-identity.css";
import "@/app/atlas-landscape.css";
import "@/app/collection-premium.css";
import "@/app/planning-seo.css";
import "@/app/language-editions.css";
export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: "Mountain Bike Morocco | Private Cycling Adventures", template: "%s | Mountain Bike Morocco" },
    description: "Discover Morocco by mountain bike, E-MTB, road and gravel. Private guided cycling journeys in the Atlas Mountains, desert and Atlantic coast.",
    applicationName: "Mountain Bike Morocco",
    icons:{icon:[{url:"/favicon-96x96.png",sizes:"96x96",type:"image/png"}],apple:[{url:"/apple-touch-icon.png",sizes:"180x180",type:"image/png"}]},manifest:"/site.webmanifest",
};
export default function RootLayout({ children }: {
    children: ReactNode;
}) {
    return <html lang="de"><body><SavedProvider><a className="skip" href={MBMH("#main")}>{MBMT("Skip to content")}</a><Header destinations={destinations.map(({ id, name }) => ({ id, name }))}/><main id="main" tabIndex={-1}>{MBMT(children)}</main><ContentProtection/><FooterAssociations/><Footer /></SavedProvider></body></html>;
}
