"use client";
import {useState} from "react";
import type {Article} from "@/data/types";
import {ArticleCard} from "./cards";
export function ArticleGrid({articles}:{articles:Article[]}){
 const [limit,setLimit]=useState(12);
 return <><div className="journal-grid">{articles.slice(0,limit).map(a=><ArticleCard key={a.source} article={a}/>)}</div>{limit<articles.length&&<div className="center-action"><button type="button" className="btn" onClick={()=>setLimit(n=>n+12)}>Load more ↓</button></div>}</>
}
