// Offline test: transpile the route, substitute fetch and dummy environment values.
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createRequire} from "node:module";
import ts from "typescript";
const source=await readFile(new URL("../app/api/contact/route.ts",import.meta.url),"utf8");
const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const mod={exports:{}};
new Function("require","module","exports",compiled)(createRequire(import.meta.url),mod,mod.exports);
const {POST}=mod.exports;
const names=["BOOKING_EMAIL_FROM","BOOKING_EMAIL_TO","RESEND_API_KEY"];
const original=Object.fromEntries(names.map(n=>[n,process.env[n]]));
const realFetch=globalThis.fetch;
const calls=[];
let mode="success";
globalThis.fetch=async(url,init)=>{
 assert.equal(url,"https://api.resend.com/emails");
 calls.push({init,body:JSON.parse(init.body)});
 if(mode==="network")throw new Error("mock network failure");
 if(mode==="rejected")return Response.json({message:"mock failure"},{status:403});
 if(mode==="malformed")return Response.json({},{status:200});
 return Response.json({id:"mock-id"});
};
const good={name:"Test Rider",email:"rider@example.invalid",departureDate:"2027-09-12",cyclingType:"Mountain Bike",groupSize:"3–4 riders",destination:"High Atlas",tour:"Atlas Tour",message:"TEST only — no email will be sent.\nBonjour!"};
let ip=0;
const request=(body=good,headers={},raw=false)=>new Request("http://localhost:3000/api/contact",{method:"POST",headers:{"Content-Type":"application/json",Origin:"http://localhost:3000","x-forwarded-for":"192.0.2."+(++ip),...headers},body:raw?body:JSON.stringify(body)});
const run=async(req,status,success=false)=>{const res=await POST(req);assert.equal(res.status,status);assert.equal((await res.json()).success,success);return res};
try{
 for(const n of names)delete process.env[n];
 await run(request(),503);assert.equal(calls.length,0);
 process.env.BOOKING_EMAIL_FROM="Mountain Bike Morocco <test@example.invalid>";process.env.BOOKING_EMAIL_TO="office@example.invalid";process.env.RESEND_API_KEY="mock-secret";
 await run(request({...good,email:"invalid"}),400);
 await run(request({...good,message:""}),400);
 await run(request({...good,cyclingType:"unknown"}),400);
 await run(request({...good,departureDate:"2027-02-30"}),400);
 await run(request({...good,name:"Name\nBcc: attacker@example.invalid"}),400);
 await run(request(good,{Origin:"https://other.example.invalid"}),403);
 await run(request(good,{"Sec-Fetch-Site":"cross-site"}),403);
 await run(request(good,{"Content-Type":"text/plain"}),415);
 await run(request("{bad",{},true),400);
 await run(request({...good,message:"x".repeat(33000)}),413);
 assert.equal(calls.length,0);
 await run(request(),200,true);assert.deepEqual(calls[0].body.to,["office@example.invalid"]);assert.equal(calls[0].body.from,process.env.BOOKING_EMAIL_FROM);assert.equal(calls[0].body.reply_to,good.email);assert.equal(calls[0].init.headers.Authorization,"Bearer mock-secret");
 for(const value of Object.values(good))assert.ok(calls[0].body.text.includes(value));
 await run(request(),200,true);assert.equal(calls[0].init.headers["Idempotency-Key"],calls[1].init.headers["Idempotency-Key"]);
 mode="rejected";await run(request(),502);mode="network";await run(request(),502);mode="malformed";await run(request(),502);
 mode="success";
 for(let i=0;i<8;i++)await run(request({...good,message:"Test cap "+i},{"x-forwarded-for":"192.0.2.200"}),200,true);
 const count=calls.length;
 await run(request(good,{"x-forwarded-for":"192.0.2.200"}),429);assert.equal(calls.length,count);
 console.log("✓ Booking API: configuration, validation, payload, reply-to, idempotency, bounded request body, request limits and provider errors passed (mocked; no email sent).");
}finally{
 globalThis.fetch=realFetch;
 for(const n of names)if(original[n]===undefined)delete process.env[n];else process.env[n]=original[n];
}
