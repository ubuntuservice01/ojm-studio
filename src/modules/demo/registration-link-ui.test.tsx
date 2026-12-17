import {render,screen,fireEvent,cleanup} from "@testing-library/react";
import {afterEach,describe,it,expect} from "vitest";
import {RegistrationDashboardDemo} from "./RegistrationDashboardDemo";
afterEach(cleanup);
describe("internal registration link preview",()=>{
 it("shows unpublished link controls and opens only the internal preview",()=>{
  render(<RegistrationDashboardDemo/>);
  expect(screen.getByRole("region",{name:"Link de pré-registo"})).toBeTruthy();
  expect(screen.getByRole<HTMLButtonElement>("button",{name:"Copiar link"}).disabled).toBe(true);
  expect(screen.getByRole<HTMLButtonElement>("button",{name:"Abrir formulário"}).disabled).toBe(true);
  fireEvent.click(screen.getByRole("button",{name:"Pré-visualizar"}));
  expect(screen.getByText("Cabeçalho de exemplo")).toBeTruthy();
 });
});
