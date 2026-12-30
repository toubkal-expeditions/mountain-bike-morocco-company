import type {ReactNode} from "react";

type Chapter={id:string;title:string};
// Keep the shared wrapper used by every language edition, without the chapter menu.
export function GuideChapterLayout({children}:{locale:string;chapters:Chapter[];children:ReactNode}){
 return <div className="guide-premium-main"><div className="wrap guide-premium-layout">
  <div className="guide-premium-content">{children}</div>
 </div></div>;
}
