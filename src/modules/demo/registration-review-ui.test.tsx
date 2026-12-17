import {render,screen,fireEvent,cleanup,within} from "@testing-library/react";
import {afterEach,describe,it,expect} from "vitest";
import {RegistrationDashboardDemo} from "./RegistrationDashboardDemo";
afterEach(cleanup);
describe("demo review appearance",()=>{
 it("highlights the selected card and retains filtering",()=>{
  render(<RegistrationDashboardDemo/>);
  const card=screen.getByRole("button",{name:/Pendentes/});
  fireEvent.click(card);
  expect(card.getAttribute("aria-pressed")).toBe("true");
  expect(card.className).toContain("bg-red-800 text-white");
  expect(screen.queryByText("DEMO-004")).toBeNull();
 });
 it("saves a sample observation and shows it in the local response preview",()=>{
  render(<RegistrationDashboardDemo/>);
  fireEvent.click(screen.getAllByRole("button",{name:"Consultar"})[0]!);
  const dialog=screen.getByRole("dialog");
  fireEvent.click(within(dialog).getByRole("button",{name:/Documentos ilustrativos/}));
  fireEvent.change(within(dialog).getByRole("combobox",{name:/Observação — Documentos ilustrativos/}),{target:{value:"Rever apresentação do campo"}});
  fireEvent.click(within(dialog).getByRole("button",{name:"Guardar observação"}));
  fireEvent.click(screen.getAllByRole("button",{name:"Consultar"})[0]!);
  fireEvent.click(screen.getByRole("button",{name:"Resposta simulada"}));
  expect(screen.getByText("Rever apresentação do campo")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Conta ilustrativa"}));
  expect(screen.getByText("Não recolhida")).toBeTruthy();
  expect(screen.getByRole("dialog").querySelector("input[type=password]")).toBeNull();
 });
});
