import {render,screen,fireEvent,cleanup} from "@testing-library/react";
import {describe,it,expect,afterEach} from "vitest";
import {RegistrationLayoutDemo} from "./RegistrationLayoutDemo";
afterEach(cleanup);
describe("internal form layout demonstration",()=>{
 it("shows only fixed account samples, preview stages and developer credit",()=>{
  const {container}=render(<RegistrationLayoutDemo/>);
  expect(screen.getByText("Participante fictício A")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Alternar exemplo"}));
  expect(screen.getByText("Participante fictício B")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Pré-visualizar Documentos"}));
  expect(screen.getByText("Documentos ilustrativos — sem carregamento de ficheiros")).toBeTruthy();
  expect(container.querySelector("input[type=file]")).toBeNull();
  expect(screen.getByText("Ubuntu Service, Limitada")).toBeTruthy();
 });
 it("renders a fixed emblem and no editable response inputs or submission",()=>{
  const {container}=render(<RegistrationLayoutDemo/>);
  expect(screen.getAllByAltText("Emblema OJM")).toHaveLength(2);
  expect(container.querySelector("form")).toBeNull();
  expect(container.querySelector("input:not([type=checkbox])")).toBeNull();
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(screen.getByRole("link",{name:"Ubuntu Service, Limitada"}).getAttribute("href")).toBe("https://ubuntuservice.digital/");
  expect(screen.getByRole("link",{name:"Ubuntu Service, Limitada"}).getAttribute("rel")).toBe("noopener noreferrer");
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
