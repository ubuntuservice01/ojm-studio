import {render,screen,fireEvent,cleanup} from "@testing-library/react";
import {describe,it,expect,vi,afterEach} from "vitest";
import {LoginPage} from "./LoginPage";
afterEach(cleanup);
describe("demo-only entry",()=>{
 it("does not accept real credentials",()=>{
  render(<LoginPage onDemo={vi.fn()}/>);
  expect((screen.getByPlaceholderText("Utilizador") as HTMLInputElement).disabled).toBe(true);
  expect((screen.getByPlaceholderText("Palavra-passe") as HTMLInputElement).disabled).toBe(true);
  expect((screen.getByRole("button",{name:/^Entrar$/}) as HTMLButtonElement).disabled).toBe(true);
 });
 it("enables email and password for account verification when configured",()=>{
  render(<LoginPage onDemo={vi.fn()} onAccount={vi.fn()}/>);
  expect((screen.getByPlaceholderText("Utilizador") as HTMLInputElement).disabled).toBe(false);
  expect((screen.getByPlaceholderText("Palavra-passe") as HTMLInputElement).disabled).toBe(false);
  expect((screen.getByRole("button",{name:/^Entrar$/}) as HTMLButtonElement).disabled).toBe(false);
 });
 it("requires acknowledgement before entering demo",()=>{
  const onDemo=vi.fn();render(<LoginPage onDemo={onDemo}/>);
  const button=screen.getByRole("button",{name:/Login de Desenvolvimento/}) as HTMLButtonElement;
  expect(button.disabled).toBe(true);
  fireEvent.click(screen.getByLabelText("Confirmo que utilizarei apenas exemplos fictícios."));
  expect(button.disabled).toBe(false);
  fireEvent.click(button);expect(onDemo).toHaveBeenCalledTimes(1);
 });
});
