import {render,screen,fireEvent,cleanup,within} from "@testing-library/react";
import {describe,it,expect,vi,afterEach} from "vitest";
import {LayoutDashboard,FileText,Settings} from "lucide-react";
import {FloatingNavigation, type NavigationItem} from "./FloatingNavigation";
import {GlobalSearch} from "./GlobalSearch";
import {NotificationCenter} from "./NotificationCenter";

const items:NavigationItem[]=[
 {key:"painel",label:"Visão geral",icon:LayoutDashboard},
 {key:"documentos",label:"Documentos",icon:FileText},
 {key:"administracao",label:"Administração",icon:Settings}
];
afterEach(cleanup);
describe("demo navigation interactions",()=>{
 it("opens a module and closes the mobile menu with Escape",()=>{
  const onNavigate=vi.fn(),onClose=vi.fn();
  render(<FloatingNavigation items={items} active="painel" district="Distrito fictício" mobile={true} collapsed={false} onClose={onClose} onCollapse={vi.fn()} onNavigate={onNavigate}/>);
  expect(screen.getByRole("button",{name:"Visão geral"}).getAttribute("aria-current")).toBe("page");
  fireEvent.click(screen.getByRole("button",{name:"Documentos"}));
  expect(onNavigate).toHaveBeenCalledWith("documentos");
  fireEvent.keyDown(window,{key:"Escape"});
  expect(onClose).toHaveBeenCalledTimes(1);
 });
 it("collapses and expands an inactive navigation group",()=>{
  render(<FloatingNavigation items={items} active="painel" district="Distrito fictício" mobile={true} collapsed={false} onClose={vi.fn()} onCollapse={vi.fn()} onNavigate={vi.fn()}/>);
  const group=screen.getByRole("button",{name:"Sistema"});
  fireEvent.click(group);
  expect(group.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("button",{name:"Administração"})).toBeNull();
  fireEvent.click(group);
  expect(screen.getByRole("button",{name:"Administração"})).toBeTruthy();
 });
 it("searches modules with accent-insensitive input and opens with Enter",()=>{
  const onNavigate=vi.fn();
  render(<GlobalSearch items={items} onNavigate={onNavigate}/>);
  fireEvent.keyDown(window,{key:"k",ctrlKey:true});
  const input=screen.getByRole("textbox",{name:"Pesquisar módulos"});
  fireEvent.change(input,{target:{value:"administracao"}});
  const results=within(screen.getByLabelText("Resultados da pesquisa"));
  expect(results.getByRole("button",{name:"Administração"})).toBeTruthy();
  expect(results.queryByRole("button",{name:"Visão geral"})).toBeNull();
  fireEvent.keyDown(input,{key:"Enter"});
  expect(onNavigate).toHaveBeenCalledWith("administracao");
 });
 it("marks notifications as read and shows the empty unread state",()=>{
  render(<NotificationCenter/>);
  fireEvent.click(screen.getByRole("button",{name:"Notificações: 3 não lidas"}));
  fireEvent.click(screen.getByRole("button",{name:/Aniversário próximo/}));
  expect(screen.getByText("2 por ler · Demonstração")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Ler todas"}));
  fireEvent.click(screen.getByRole("button",{name:/^Por ler$/}));
  expect(screen.getByText("Não existem notificações por ler.")).toBeTruthy();
 });
});
