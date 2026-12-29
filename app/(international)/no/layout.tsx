import type {ReactNode} from "react";
import {LocalizedRootLayout} from "@/components/localized-site";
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
import "@/app/brand-editorial.css";
import "@/app/language-editions.css";
export default function Layout({children}:{children:ReactNode}){return <LocalizedRootLayout locale="no">{children}</LocalizedRootLayout>}
