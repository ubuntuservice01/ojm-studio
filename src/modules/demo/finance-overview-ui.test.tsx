import {render,screen,fireEvent,cleanup} from "@testing-library/react";
import {afterEach,describe,it,expect,vi} from "vitest";
import {FinanceOverviewDemo} from "./FinanceOverviewDemo";
afterEach(cleanup);
describe("finance visual examples",()=>{
 it("filters the existing financial series",()=>{render(<FinanceOverviewDemo onLog={vi.fn()}/>);fireEvent.change(screen.getByRole("combobox",{name:"Período financeiro"}),{target:{value:"Outubro 2026"}});expect(screen.queryByText("Dezembro", {exact:true})).toBeNull();expect(screen.getByRole("img",{name:"Gráfico de entradas e saídas fictícias"})).toBeTruthy();});
 it("does not enable collection or payment",()=>{render(<FinanceOverviewDemo onLog={vi.fn()}/>);fireEvent.click(screen.getByRole("button",{name:"Nova cobrança (modelo)"}));expect(screen.getByRole<HTMLButtonElement>("button",{name:"Emitir cobrança"}).disabled).toBe(true);expect(screen.getByRole("dialog").querySelector("input")).toBeNull();});
 it("shows payment methods without a payment action",()=>{render(<FinanceOverviewDemo onLog={vi.fn()}/>);fireEvent.click(screen.getByRole("button",{name:"Pagamentos",exact:true}));expect(screen.getByText("M-Pesa")).toBeTruthy();expect(screen.getByRole<HTMLButtonElement>("button",{name:"Confirmar pagamento"}).disabled).toBe(true);});
});
