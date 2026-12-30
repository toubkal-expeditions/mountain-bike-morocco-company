import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/de/translation";
/** An original, lightweight Atlas landscape illustration.
 * Flat-roofed adobe homes, kasbah towers, terraces and palms evoke mountain Morocco.
 * The four interactive cyclists are rendered separately above the foreground trail.
 */
function AdobeVillage({ x, y, scale = 1 }: {
    x: number;
    y: number;
    scale?: number;
}) {
    return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <g fill="#b5a58a">
   <path d="M0 56V35H34V56H42V18H81V56H92V43H120V56H135V26H163V56Z"/>
   <path d="M75 42V4H102V42H117V30H137V56H75Z"/>
  </g>
  <g fill="#978b73">
   <path d="M30 67V48H64V67H70V36H103V67H112V50H148V67H161V42H198V67Z"/>
   <path d="M115 57V11H121V6H127V11H133V6H139V11H145V6H151V57Z"/>
   <path d="M151 57V22H172V57Z" opacity=".85"/>
  </g>
  <g fill="#d9c9ae">
   <path d="M0 39H34V44H0ZM42 22H81V27H42ZM92 47H120V51H92ZM135 30H163V35H135ZM75 8H102V12H75Z"/>
   <path d="M30 51H64V55H30ZM70 40H103V44H70ZM112 53H148V57H112ZM161 45H198V49H161Z"/>
  </g>
  <g fill="#655f4e" opacity=".72">
   <path d="M10 47h6v8h-6zm14 0h5v8h-5zm29-15h6v9h-6zm16 0h5v9h-5zm15-14h6v9h-6zm65 22h6v9h-6zm-21-25h9v9h-9zm0 14h9v7h-9zm32 3h5v9h-5zm12 20h6v8h-6zm17 0h5v8h-5z"/>
   <path d="M42 67v-6a5 5 0 0 1 10 0v6zm40 0V55a5 5 0 0 1 10 0v12zm43 0v-5a5 5 0 0 1 10 0v5z"/>
  </g>
  <path d="M-14 68H205M-3 73H218" stroke="#8d8a75" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
 </g>;
}
function Palm({ x, y, scale = 1 }: {
    x: number;
    y: number;
    scale?: number;
}) {
    return <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#788a72">
   <path d="M-1 0H4L2-49H-1Z"/>
   <path d="M1-46C-12-65-25-61-34-48c16-7 23-5 35 2M1-46C-2-68 10-74 20-69 8-62 6-55 1-46M1-46C15-65 32-58 36-46 21-52 13-50 1-46M1-46C-16-52-30-43-31-33c12-9 22-13 32-13M1-46C14-54 30-41 29-29 17-40 12-45 1-46M1-46C-5-59-14-68-23-64-12-58-6-52 1-46"/>
 </g>;
}
export function FooterAtlasScene() {
    return <svg className="footer-atlas-scene" viewBox="0 0 1920 252" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  {/* Fine, overlapping mountain ridges, inspired by the Atlas rather than the shape of another site. */}
  <path fill="#e5e5dd" d="M0 190 60 152 116 166 194 83 236 110 281 51 318 22 354 51 401 105 463 154 517 134 584 169 652 113 706 125 775 69 821 36 864 60 921 111 986 157 1058 142 1145 63 1203 93 1241 44 1290 10 1334 56 1374 99 1417 74 1484 142 1534 112 1601 143 1682 54 1725 29 1770 70 1807 97 1847 82 1920 137V252H0Z"/>
  <g fill="#faf8f2" opacity=".93">
   <path d="M281 51 318 22 354 51 401 105 361 78 347 79 328 50 314 70 299 58 268 92Z"/>
   <path d="M775 69 821 36 864 60 921 111 879 88 855 81 832 55 817 72 801 68 771 91Z"/>
   <path d="M1241 44 1290 10 1334 56 1374 99 1339 77 1323 80 1303 41 1290 61 1274 44 1231 87Z"/>
   <path d="M1682 54 1725 29 1770 70 1807 97 1775 87 1745 61 1731 69 1716 52 1699 69 1667 87Z"/>
  </g>
  <g fill="none" stroke="#f9f8f1" strokeWidth="2" strokeLinecap="round" opacity=".8">
   <path d="m318 34-17 63-43 44m96-78 3 37 30 41m-202-14 41-22 19 22m575-79-25 50-46 36m89-56 53 57m398-111-18 80-45 49m95-99 36 55 42 29m318-102-12 52-41 37m78-76 44 56"/>
  </g>
  <path fill="#ccd4c6" d="M0 199 92 153 180 176 274 129 364 157 441 189 502 173 598 191 694 145 787 170 884 143 997 196 1067 168 1142 187 1233 143 1324 171 1400 139 1503 184 1603 157 1704 180 1791 143 1920 176V252H0Z"/>
  <path fill="#b2c0ad" d="M0 209C110 183 174 199 265 186S450 204 538 194 706 173 811 198 938 204 1052 189 1205 191 1313 204 1432 173 1545 197 1690 186 1775 204 1870 179 1920 188V252H0Z"/>
  <g fill="none" stroke="#e4e8dd" strokeWidth="1.7" opacity=".85">
   <path d="M4 194Q110 170 165 185T285 190M535 201q130-24 246-7m274 15q112-30 229-13m284 2q101-18 209 6"/>
   <path d="M65 205q94-15 150 0m370 5q111-22 192-8m360 8q83-19 152-6m375 7q88-19 174-10"/>
  </g>
  {/* Villages are deliberately spaced between the cycling links. */}
  <AdobeVillage x={25} y={145} scale={1.16}/>
  <Palm x={233} y={227} scale={.8}/>
  <AdobeVillage x={487} y={155} scale={1.02}/>
  <Palm x={480} y={225} scale={.66}/>
  <AdobeVillage x={953} y={143} scale={1.07}/>
  <Palm x={1178} y={227} scale={.83}/>
  <AdobeVillage x={1425} y={157} scale={1.01}/>
  <Palm x={1640} y={227} scale={.9}/>
  <Palm x={1855} y={232} scale={1.32}/>
  <Palm x={1899} y={231} scale={.96}/>
  <g stroke="#9aa99b" fill="none" strokeWidth="1.5" strokeLinecap="round">
   <path d="M430 60q7-7 14 0 7-7 14 0m12-15q6-5 12 0 6-5 12 0m1030 12q7-7 14 0 7-7 14 0m17-15q5-5 10 0 5-5 10 0"/>
  </g>
  {/* A pale winding foreground, with a single trail placing the bikes on the landscape. */}
  <path fill="#ece7d9" d="M0 231C157 222 294 241 462 229S776 220 952 233 1269 220 1454 231 1731 223 1920 231V252H0Z"/>
  <path fill="#f6f3ea" d="M0 241C171 234 301 243 462 240S779 235 954 244 1268 238 1454 242 1729 237 1920 242V252H0Z"/>
  <path d="M0 240C171 234 305 243 462 239S779 234 954 240 1268 236 1454 239 1729 234 1920 240" stroke="#9f927a" strokeWidth="1.8" fill="none" opacity=".64"/>
 </svg>;
}
