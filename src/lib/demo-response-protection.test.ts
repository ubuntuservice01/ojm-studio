import {describe,it,expect} from "vitest";
import {protectDemoResponse} from "./demo-response-protection";
describe("generic demo HTTP response protection",()=>{
 it("protects HTML without blocking preview frames",async()=>{
  const input=new Response("<h1>Exemplo</h1>",{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=60","X-Custom":"keep"}});
  const result=protectDemoResponse(input);
  expect(result.headers.get("Cache-Control")).toBe("no-store");
  expect(result.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
  expect(result.headers.get("X-Content-Type-Options")).toBe("nosniff");
  expect(result.headers.get("Referrer-Policy")).toBe("no-referrer");
  expect(result.headers.get("Permissions-Policy")).toContain("camera=()");
  expect(result.headers.get("X-Custom")).toBe("keep");
  expect(result.headers.has("X-Frame-Options")).toBe(false);
  expect(await result.text()).toBe("<h1>Exemplo</h1>");
 });
 it("keeps asset cache settings",()=>{
  const result=protectDemoResponse(new Response("example",{headers:{"content-type":"text/css","cache-control":"public, max-age=3600"}}));
  expect(result.headers.get("cache-control")).toBe("public, max-age=3600");
 });
 it("prevents caching JSON and errors",()=>{
  expect(protectDemoResponse(new Response("{}",{headers:{"content-type":"application/json"}})).headers.get("cache-control")).toBe("no-store");
  const error=protectDemoResponse(new Response("Erro",{status:500}));
  expect(error.status).toBe(500);
  expect(error.headers.get("cache-control")).toBe("no-store");
 });
 it("preserves redirects and empty responses",()=>{
  const result=protectDemoResponse(new Response(null,{status:302,headers:{Location:"/"}}));
  expect(result.status).toBe(302);
  expect(result.headers.get("location")).toBe("/");
  expect(protectDemoResponse(new Response(null,{status:204})).status).toBe(204);
 });
});
