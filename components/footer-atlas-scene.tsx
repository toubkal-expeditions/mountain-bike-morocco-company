/** An original continuous Atlas panorama. Each settlement has its own skyline,
 * with terraced hillside homes, a fortified kasbah and an oasis village.
 * The four live cycling category links remain separate from this artwork. */
function Home({x,y,w,h,shade="#c5ad8b",side="#a58c6e"}:{x:number;y:number;w:number;h:number;shade?:string;side?:string}){
 const depth=Math.min(9,w*.22);
 return <g transform={`translate(${x} ${y})`}>
  <path d={`M${w} 0l${depth} -4v${h}l-${depth} 4Z`} fill={side}/>
  <rect width={w} height={h} fill={shade}/>
  <path d={`M-1 0l${depth} -4h${w+2}l-${depth} 5Z`} fill="#e2d3b9"/>
  <rect x={-1} y={0} width={w+2} height="3.5" fill="#e1d3ba"/>
  <g fill="#776b55" opacity=".84">
   <rect x={w*.21} y={h*.26} width={Math.min(5,w*.18)} height={Math.min(8,h*.23)} rx=".5"/>
   {w>24&&<rect x={w*.65} y={h*.26} width="5" height={Math.min(8,h*.23)} rx=".5"/>}
   <path d={`M${w*.46} ${h}v-${Math.min(11,h*.4)}a3.5 3.5 0 0 1 7 0V${h}Z`}/>
   {h>34&&<rect x={w*.23} y={h*.53} width="5" height="7" rx=".5"/>}
  </g>
 </g>
}
function Cypress({x,y,s=1}:{x:number;y:number;s?:number}){
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-1 0L0-38 2 0Z" fill="#897c61"/>
  <path d="M0-50C-6-40-12-28-10-16-9-9-5-6 0-6S11-12 11-20C11-31 5-43 0-50Z" fill="#778c70"/>
  <path d="M0-46C4-35 7-19 1-8 8-12 11-20 7-31Z" fill="#5b735e" opacity=".7"/>
 </g>
}
function Olive({x,y,s=1}:{x:number;y:number;s?:number}){
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M0 0L2-20-11-29M2-18 13-30" stroke="#85755a" strokeWidth="2.6" strokeLinecap="round" fill="none"/>
  <path d="M-23-25C-30-38-16-47-7-41-5-51 11-48 15-40 30-43 35-28 24-23 14-16 7-21 0-19-9-17-21-18-23-25Z" fill="#91a187"/>
  <path d="M-23-29c4-8 15-10 21-5 5-9 21-8 26 2-9 0-15 5-23 5-10-2-17 4-24-2Z" fill="#b0bca0"/>
 </g>
}
function Palm({x,y,s=1,bend=0}:{x:number;y:number;s?:number;bend?:number}){
 return <g transform={`translate(${x} ${y}) scale(${s}) skewX(${bend})`}>
  <path d="M-2 0L-1-48H2L3 0Z" fill="#92866a"/>
  <g fill="#728c74">
   <path d="M1-47C-15-70-31-61-36-48-20-57-9-54 1-47ZM1-47C-5-66 4-77 16-72 8-66 6-55 1-47ZM1-47C18-68 31-59 38-47 21-54 13-52 1-47Z"/>
   <path d="M1-47C-20-50-32-40-31-28-22-39-10-44 1-47ZM1-47C21-49 34-40 30-25 22-38 13-43 1-47Z"/>
  </g>
  <path d="M1-48C-4-56-9-61-15-59" fill="none" stroke="#a1b19a" strokeWidth="1.7" strokeLinecap="round"/>
 </g>
}
function Tower({x,y,w=28,h=55,shade="#b49c7b"}:{x:number;y:number;w?:number;h?:number;shade?:string}){
 return <g transform={`translate(${x} ${y})`}>
  <path d={`M${w} 0l8 -4v${h}l-8 4Z`} fill="#9c896d"/>
  <path d={`M0 ${h}V0H5V-5H10V0H15V-5H20V0H${w-5}V-5H${w}V${h}Z`} fill={shade}/>
  <path d={`M4 9h${w-8}m-${w-8} 4h${w-8}`} stroke="#d8c9ac" strokeWidth="1.5"/>
  <g fill="#766650">
   <rect x="6" y="21" width="5" height="8" rx="1"/>
   <rect x={w-11} y="21" width="5" height="8" rx="1"/>
   <path d={`M${w/2-4} ${h}v-10a4 4 0 0 1 8 0v10Z`}/>
  </g>
 </g>
}
export function FooterAtlasScene(){
 return <svg className="footer-atlas-scene" viewBox="0 0 1920 252" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  {/* Distant mountains: a single irregular skyline, not four repeated backdrops. */}
  <path fill="#edeae0" d="M0 135 53 94 111 117 168 68 224 102 281 56 310 78 370 30 400 47 444 8 483 51 532 76 589 136 631 99 690 121 736 82 784 102 861 29 899 51 945 0 970 29 998 18 1031 57 1095 100 1151 69 1194 115 1267 147 1340 78 1398 104 1437 63 1490 117 1551 110 1615 55 1662 83 1720 41 1778 97 1831 78 1920 125V252H0Z"/>
  <path fill="#dce0d5" d="M0 170 68 124 120 142 169 98 223 137 274 94 329 48 365 70 410 23 444 9 477 57 518 78 581 143 627 119 701 159 747 116 809 129 865 55 900 66 945 0 970 30 999 19 1035 72 1097 111 1152 86 1208 134 1260 144 1321 107 1369 125 1429 85 1494 137 1568 118 1624 76 1664 101 1724 54 1764 92 1811 122 1870 104 1920 148V252H0Z"/>
  <g fill="#f8f6ef" opacity=".95">
   <path d="M329 48l36 22 45-47 34-14 33 48 41 21-43-13-16 4-12-32-18 29-14-14-28 28-21 8-9-11-28 19Z"/>
   <path d="M865 55l35 11L945 0l25 30 29-11 36 53 62 39-47-19-25 2-29-45-17 16-21-26-10 30-16-14-20 31-19-11-22 15Z"/>
   <path d="m1724 54 40 38 47 30-43-19-16 5-25-29-15 21-24-8-27 9Z" opacity=".75"/>
  </g>
  <g fill="#c7cfc1" opacity=".7">
   <path d="m444 15 12 62 61 65 64 1-63-65-41-21Z"/>
   <path d="m945 5 11 60-40 60-75 17 58-75Z"/>
   <path d="m999 20 17 77 81 37 55-48-55 25-62-39Z"/>
   <path d="m1724 56 14 70 73-4-47-30Z"/>
  </g>
  <g fill="none" stroke="#f7f5ee" strokeWidth="1.7" opacity=".8" strokeLinecap="round">
   <path d="m434 38-18 40-40 38m70-57 10 28 39 42m455-83-17 46-31 29m95-70 35 51 34 24m647-45-13 34-34 23"/>
  </g>
  {/* Lower slopes form a broad valley. The right side becomes more arid. */}
  <path fill="#d1d6c7" d="M0 176L90 142 178 157 275 116 342 132 433 165 505 151 593 180 664 143 738 161 815 141 883 170 974 160 1050 127 1130 150 1204 132 1302 163 1400 132 1478 166 1562 135 1640 157 1725 123 1818 153 1920 134V252H0Z"/>
  <path fill="#b5c3ac" d="M0 185C122 146 207 138 291 154S439 206 552 181 726 153 817 178 994 200 1086 164 1207 157 1306 182 1470 156 1556 180 1752 170 1920 176V252H0Z"/>
  <path fill="#d1c4a8" d="M1310 201c67-29 149-31 218-17 87 18 127 7 200-13 70-20 127-7 192-1v82h-610Z"/>
  <path fill="#a8b8a0" d="M0 214c115-15 207-10 300-4 95 5 139-29 231-24 117 6 182 32 281 21 112-13 211-28 330-7 119 21 196-10 279 5 127 23 255 12 363-20 60-17 99-10 136 1v66H0Z"/>
  {/* Terraced agricultural slopes and a slender valley stream. */}
  <g fill="none" strokeLinecap="round">
   <g stroke="#e3e5d6" strokeWidth="2" opacity=".85">
    <path d="M5 180Q90 139 195 153T355 172M11 191Q94 150 194 164T331 182M15 202Q103 166 198 177T303 193"/>
    <path d="M385 191q97-28 171-10t157 0M405 202q89-25 162-11t136 2M427 211q85-19 170-8"/>
    <path d="M1135 170q64-25 124-12t122 14M1120 182q81-23 140-10t109 11"/>
    <path d="M1498 194q83 17 159-11t193-8M1508 207q88 13 166-14t191-6"/>
   </g>
   <path d="M958 172C1000 184 1019 178 1053 191S1136 208 1214 205 1347 222 1450 221" stroke="#e0e7d9" strokeWidth="7" opacity=".92"/>
   <path d="M958 172C1000 184 1019 178 1053 191S1136 208 1214 205 1347 222 1450 221" stroke="#95b0a7" strokeWidth="3.5" opacity=".88"/>
  </g>
  {/* A. Stepped hillside village at the far left, with varied roof levels. */}
  <g>
   <path d="M19 214 32 202 118 182 225 190 286 213Z" fill="#b8b09a"/>
   <Cypress x={28} y={211} s={.77}/>
   <Home x={45} y={172} w={30} h={33} shade="#cbb89d"/>
   <Home x={78} y={154} w={40} h={43} shade="#c4b397"/>
   <Home x={119} y={140} w={33} h={40} shade="#b99e7f"/>
   <Home x={151} y={154} w={31} h={48}/>
   <Home x={183} y={166} w={45} h={36} shade="#b8a188"/>
   <Home x={61} y={194} w={38} h={23}/>
   <Home x={109} y={179} w={52} h={36} shade="#d0bea1"/>
   <Home x={169} y={190} w={34} h={27} shade="#c1a989"/>
   <Home x={208} y={195} w={38} h={22} shade="#cfb99b"/>
   <Olive x={258} y={221} s={.72}/><Cypress x={278} y={220} s={.94}/>
   <path d="M31 216Q136 211 271 219" stroke="#9c9780" strokeWidth="1.7" fill="none"/>
  </g>
  {/* B. A little hamlet set higher into the terraces. */}
  <g opacity=".93">
   <Olive x={455} y={194} s={.59}/>
   <Home x={479} y={150} w={31} h={27} shade="#d1c0a5"/>
   <Home x={513} y={139} w={24} h={38} shade="#baa58a"/>
   <Home x={540} y={153} w={37} h={28} shade="#c5b49a"/>
   <Home x={490} y={175} w={33} h={17} shade="#ceb99a"/>
   <Home x={528} y={173} w={42} h={20} shade="#b9a486"/>
   <Cypress x={589} y={197} s={.76}/><Olive x={611} y={205} s={.67}/>
  </g>
  {/* C. A compact village built around a tall communal tower. */}
  <g>
   <Olive x={746} y={216} s={.77}/><Cypress x={766} y={212} s={.85}/>
   <Home x={792} y={167} w={32} h={38} shade="#c7b49a"/>
   <Tower x={827} y={130} w={30} h={72} shade="#baa284"/>
   <Home x={861} y={157} w={45} h={41} shade="#cbb89d"/>
   <Home x={911} y={176} w={33} h={33} shade="#bcaa8a"/>
   <Home x={801} y={195} w={44} h={20} shade="#d3c0a2"/>
   <Home x={856} y={191} w={48} h={25} shade="#bda587"/>
   <Cypress x={963} y={219} s={1.05}/><Olive x={986} y={221} s={.65}/>
  </g>
  {/* D. An independent fortified kasbah, with a long courtyard wall. */}
  <g>
   <path d="M1164 205 1190 190 1327 195 1353 209Z" fill="#b6ae96"/>
   <Tower x={1195} y={137} w={31} h={69} shade="#b89e7d"/>
   <path d="M1225 164h87v42h-87Z" fill="#c5ad8e"/>
   <path d="M1222 163h93v4h-93Z" fill="#d9c5a5"/>
   <path d="M1235 177h6v9h-6zm18 0h6v9h-6zm19 0h6v9h-6zm19 0h6v9h-6z" fill="#827359"/>
   <Tower x={1310} y={126} w={29} h={81} shade="#b49e7e"/>
   <path d="M1255 207v-13a10 10 0 0 1 20 0v13Z" fill="#8a7559"/>
   <Home x={1167} y={189} w={26} h={22} shade="#d8c4a7"/>
   <Home x={1339} y={184} w={36} h={28} shade="#cbb393"/>
   <Olive x={1394} y={218} s={.86}/><Cypress x={1411} y={214} s={.88}/>
  </g>
  {/* E. A lower oasis settlement, framed by several distinct palms. */}
  <g>
   <Palm x={1538} y={220} s={1.04} bend={-4}/><Palm x={1573} y={215} s={.73} bend={3}/>
   <Home x={1600} y={177} w={29} h={25} shade="#d3b999"/>
   <Home x={1634} y={166} w={34} h={38} shade="#c6ac8c"/>
   <Home x={1672} y={185} w={47} h={28} shade="#d4bfa0"/>
   <Home x={1720} y={163} w={27} h={43} shade="#bba182"/>
   <Home x={1751} y={178} w={43} h={36} shade="#cab18f"/>
   <Home x={1600} y={202} w={43} h={16} shade="#c3a887"/>
   <Home x={1654} y={202} w={36} h={17} shade="#d6c2a3"/>
   <Palm x={1810} y={225} s={.89} bend={-7}/>
   <Palm x={1842} y={225} s={1.2} bend={4}/>
   <Palm x={1880} y={224} s={.84} bend={-1}/>
   <Olive x={1909} y={227} s={.68}/>
  </g>
  {/* Trees along the route connect the settlements, rather than dividing them. */}
  <g>
   <Olive x={346} y={223} s={.83}/><Cypress x={373} y={225} s={.65}/>
   <Olive x={659} y={224} s={.65}/><Cypress x={679} y={225} s={.9}/>
   <Olive x={1094} y={225} s={.8}/><Cypress x={1120} y={225} s={1.04}/>
   <Olive x={1470} y={227} s={.8}/><Cypress x={1496} y={224} s={.63}/>
  </g>
  <g fill="none" stroke="#879b89" strokeWidth="1.5" strokeLinecap="round" opacity=".8">
   <path d="M225 64q8-8 16 0 8-8 16 0m13-12q5-5 10 0 5-5 10 0m1139 1q7-7 14 0 7-7 14 0"/>
  </g>
  {/* One gently curving trail, aligned with the four live bike icons. */}
  <path fill="#eae5d7" d="M0 228C186 219 339 233 498 227S788 217 958 229 1252 219 1451 229 1732 218 1920 229V252H0Z"/>
  <path fill="#f6f3ea" d="M0 241C216 232 339 245 498 238S788 229 958 239 1252 231 1451 240 1732 232 1920 240V252H0Z"/>
  <path d="M0 240C216 233 339 243 498 237S788 229 958 239 1252 231 1451 239 1732 230 1920 239" stroke="#9f927a" strokeWidth="1.6" opacity=".72" fill="none"/>
 </svg>
}
