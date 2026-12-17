import {render,screen,fireEvent,cleanup} from "@testing-library/react";
import {describe,it,expect,afterEach} from "vitest";
import {RegistrationLayoutDemo} from "./RegistrationLayoutDemo";
afterEach(cleanup);
describe("internal form layout demonstration",()=>{
 it("renders a fixed emblem and no editable response inputs or submission",()=>{
  const {container}=render(<RegistrationLayoutDemo/>);
  expect(screen.getAllByAltText("Emblema OJM")).toHaveLength(2);
  expect(container.querySelector("form")).toBeNull();
  expect(container.querySelector("input:not([type=checkbox])")).toBeNull();
  expect(screen.queryByRole("link")).toBeNull();
  expect(screen.getByText("DEMONSTRAÇÃO — SEM RECOLHA DE DADOS")).toBeTruthy();
 });
 it("switches the preview size and restores its fixed settings",()=>{
  render(<RegistrationLayoutDemo/>);
  fireEvent.click(screen.getByRole("button",{name:"Telemóvel"}));
  expect(screen.getByRole("button",{name:"Telemóvel"}).getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(screen.getByRole("checkbox",{name:"Referência de exemplo"}));
  expect(screen.queryByText("Modelo A")).toBeNull();
  fireEvent.click(screen.getByRole("button",{name:"Repor modelo"}));
  expect(screen.getByText("Modelo A")).toBeTruthy();
 });
});
