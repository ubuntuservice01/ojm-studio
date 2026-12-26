// Generic response protections for the demonstration environment.
// No authentication, access control or storage is implemented here.
export function protectDemoResponse(response:Response):Response{
 // Preserve special responses such as WebSocket upgrades.
 if(response.status<200||response.status>599)return response;
 const headers=new Headers(response.headers);
 headers.set("X-Content-Type-Options","nosniff");
 headers.set("Referrer-Policy","no-referrer");
 const contentType=(headers.get("content-type")??"").toLowerCase();
 const isHtml=contentType.includes("text/html");
 const isJson=contentType.includes("json");
 if(isHtml||isJson||response.status>=400){
  headers.set("Cache-Control","no-store");
 }
 if(isHtml){
  headers.set("X-Robots-Tag","noindex, nofollow");
  headers.set("Permissions-Policy","camera=(self), microphone=(), geolocation=()");
 }
 // Do not change the application's framing policy: Lovable's editor uses a preview iframe.
 // CSP, frame-ancestors and HSTS require validation against the actual hosting environment.
 return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}

