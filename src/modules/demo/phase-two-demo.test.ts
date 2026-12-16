import {describe,it,expect} from "vitest";
import {initialProcesses,transitionProcess} from "./phase-two-demo";
describe("generic synthetic process workflow",()=>{
 it("prevents skipping review",()=>{const p=initialProcesses()[0]!;expect(transitionProcess(p,"Aprovado","test")).toBe(p);});
 it("records each allowed stage and author",()=>{let p=initialProcesses()[0]!;for(const s of ["Submetido","Em análise","Aprovado","Concluído"] as const)p=transitionProcess(p,s,"test");expect(p.stage).toBe("Concluído");expect(p.history).toHaveLength(4);expect(p.history[0]?.author).toBe("Utilizador de demonstração");});
 it("does not reopen rejected example",()=>{const p=transitionProcess(initialProcesses()[2]!,"Rejeitado","test");expect(transitionProcess(p,"Concluído","test")).toBe(p);});
});
