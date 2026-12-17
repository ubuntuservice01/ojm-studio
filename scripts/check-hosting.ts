// Generic, read-only deployment header check. Supply an authorised HTTPS preview URL.
const target=process.argv[2];
if(!target){console.error("Utilização: bun scripts/check-hosting.ts https://<alojamento-autorizado>/");process.exit(2);}
const url=new URL(target);
if(url.protocol!=="https:"||url.username||url.password||url.search||url.hash){throw new Error("Utilize um URL HTTPS sem credenciais, parâmetros ou fragmentos.");}
const response=await fetch(url,{method:"GET",redirect:"manual",signal:AbortSignal.timeout(15000),headers:{Accept:"text/html"}});
const checks=[
 ["HTTP 200",response.status===200],
 ["HTML",(response.headers.get("content-type")??"").includes("text/html")],
 ["nosniff",response.headers.get("x-content-type-options")==="nosniff"],
 ["no-referrer",response.headers.get("referrer-policy")==="no-referrer"],
 ["no-store",/(^|,\s*)no-store(,|$)/i.test(response.headers.get("cache-control")??"")],
 ["noindex/nofollow",["noindex","nofollow"].every(v=>(response.headers.get("x-robots-tag")??"").toLowerCase().includes(v))],
 ["Permissões limitadas",["camera=()","microphone=()","geolocation=()"].every(v=>(response.headers.get("permissions-policy")??"").includes(v))]
] as const;
await response.body?.cancel();
for(const [label,ok] of checks)console.log((ok?"OK ":"FALHOU ")+label);
console.log("HSTS: "+(response.headers.has("strict-transport-security")?"presente; rever configuração":"ausente"));
console.log("CSP: "+(response.headers.has("content-security-policy")?"presente; rever configuração":"ausente"));
if(checks.some(([,ok])=>!ok))process.exitCode=1;
