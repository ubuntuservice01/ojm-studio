// Synthetic, non-identifying examples only. Never insert production data here.
export type DemoRow = { id: string; title: string; detail: string; date: string; status: string; gender?: "Mulher" | "Homem"; unitId?: string };
export type Section = "painel" | "membros" | "estrutura" | "processos" | "actividades" | "quotas" | "documentos" | "comunicacao" | "relatorios" | "administracao" | "merito" | "registos";
export const organisationLevels = ["Província","Distrito","Zona","Localidade","Círculo","Célula"] as const;
export type OrganisationLevel = typeof organisationLevels[number];
export type DemoUnit = {id:string;name:string;level:OrganisationLevel;parentId:string|null};
export const demoUnits: DemoUnit[] = [
  {id:"PRO-01",name:"Província de demonstração",level:"Província",parentId:null},
  {id:"DIS-01",name:"Distrito de demonstração",level:"Distrito",parentId:"PRO-01"},
  {id:"ZON-01",name:"Zona fictícia A",level:"Zona",parentId:"DIS-01"},
  {id:"ZON-02",name:"Zona fictícia B",level:"Zona",parentId:"DIS-01"},
  {id:"LOC-01",name:"Localidade fictícia A",level:"Localidade",parentId:"ZON-01"},
  {id:"LOC-02",name:"Localidade fictícia B",level:"Localidade",parentId:"ZON-02"},
  {id:"CIR-01",name:"Círculo fictício A",level:"Círculo",parentId:"LOC-01"},
  {id:"CIR-02",name:"Círculo fictício B",level:"Círculo",parentId:"LOC-01"},
  {id:"CIR-03",name:"Círculo fictício C",level:"Círculo",parentId:"LOC-02"},
  {id:"CEL-01",name:"Célula fictícia A",level:"Célula",parentId:"CIR-01"},
  {id:"CEL-02",name:"Célula fictícia B",level:"Célula",parentId:"CIR-02"},
  {id:"CEL-03",name:"Célula fictícia C",level:"Célula",parentId:"CIR-03"},
];
export const sections: Record<Exclude<Section, "painel">, { title: string; description: string; columns: [string,string,string,string]; rows: DemoRow[] }> = {
  registos:{title:"Registos",description:"Área interna de pré-visualização de formulários fictícios, sem recolha ou publicação.",columns:["Modelo","Tipo","Data","Situação"],rows:[]},
  membros: {title:"Membros",description:"Exemplos de fichas de registo, sem nomes ou documentos reais.",columns:["Identificador","Unidade","Data de registo","Situação"],rows:[
    {id:"M-001",title:"Membro de teste 01",detail:"Célula fictícia A",gender:"Mulher",unitId:"CEL-01",date:"02/12/2026",status:"Activo"},
    {id:"M-002",title:"Membro de teste 02",detail:"Célula fictícia B",gender:"Homem",unitId:"CEL-02",date:"04/12/2026",status:"Activo"},
    {id:"M-003",title:"Membro de teste 03",detail:"Célula fictícia C",gender:"Mulher",unitId:"CEL-03",date:"06/12/2026",status:"Inactivo"},
    {id:"M-004",title:"Membro de teste 04",detail:"Célula fictícia A",gender:"Homem",unitId:"CEL-01",date:"09/12/2026",status:"Activo"},
    {id:"M-005",title:"Membro de teste 05",detail:"Célula fictícia B",gender:"Mulher",unitId:"CEL-02",date:"12/12/2026",status:"Transferido"},
    {id:"M-006",title:"Membro de teste 06",detail:"Célula fictícia C",gender:"Homem",unitId:"CEL-03",date:"14/12/2026",status:"Activo"},
  ]},
  estrutura:{title:"Estrutura organizativa",description:"Hierarquia: Província → Distrito → Zona → Localidade → Círculo → Célula. Unidades exclusivamente fictícias.",columns:["Unidade","Nível","Unidade superior","Situação"],rows:demoUnits.map(u=>({id:u.id,title:u.name,detail:u.level,date:demoUnits.find(p=>p.id===u.parentId)?.name??"—",status:"Activo"}))},
  processos:{title:"Processos internos",description:"Exemplos de estados e tramitação de processos administrativos.",columns:["Processo","Tipo","Data","Situação"],rows:[
    {id:"P-001",title:"Processo de teste 01",detail:"Admissão",date:"03/12/2026",status:"Em análise"},
    {id:"P-002",title:"Processo de teste 02",detail:"Transferência",date:"08/12/2026",status:"Submetido"},
    {id:"P-003",title:"Processo de teste 03",detail:"Pedido interno",date:"11/12/2026",status:"Concluído"}
  ]},
  actividades:{title:"Actividades e presenças",description:"Agenda administrativa de exemplo.",columns:["Actividade","Tipo","Data","Situação"],rows:[
    {id:"A-01",title:"Reunião de demonstração",detail:"Reunião interna",date:"18/12/2026",status:"Agendado"},
    {id:"A-02",title:"Sessão de teste",detail:"Formação interna",date:"10/12/2026",status:"Concluído"}
  ]},
  merito:{title:"Reconhecimento e Mérito",description:"Reconhecimento voluntário de contributos comunitários, em demonstração independente.",columns:["Contributo","Categoria","Data","Situação"],rows:[]},
  quotas:{title:"Quotas e finanças",description:"Registos financeiros simulados, sem transacções reais.",columns:["Registo","Período","Montante","Situação"],rows:[
    {id:"Q-01",title:"Quota de teste 01",detail:"Dezembro 2026",date:"100 MT",status:"Pago"},
    {id:"Q-02",title:"Quota de teste 02",detail:"Dezembro 2026",date:"100 MT",status:"Em atraso"}
  ]},
  documentos:{title:"Documentos e actas",description:"Estrutura de arquivo. Nenhum ficheiro pessoal foi carregado.",columns:["Documento","Tipo","Data","Situação"],rows:[
    {id:"D-01",title:"Acta de demonstração",detail:"Acta",date:"07/12/2026",status:"Exemplo"},
    {id:"D-02",title:"Relatório de demonstração",detail:"Relatório",date:"12/12/2026",status:"Exemplo"}
  ]},
  comunicacao:{title:"Comunicação",description:"Área reservada para comunicação administrativa. O envio está desactivado nesta demonstração.",columns:["Registo","Canal","Data","Situação"],rows:[]},
  relatorios:{title:"Relatórios",description:"Catálogo de relatórios administrativos a implementar.",columns:["Relatório","Categoria","Período","Situação"],rows:[
    {id:"R-01",title:"Resumo de registo",detail:"Membros",date:"Dezembro 2026",status:"Exemplo"},
    {id:"R-02",title:"Resumo financeiro",detail:"Quotas",date:"Dezembro 2026",status:"Exemplo"},
    {id:"R-03",title:"Resumo de actividades",detail:"Actividades",date:"Dezembro 2026",status:"Exemplo"}
  ]},
  administracao:{title:"Administração",description:"Perfil distrital definido na entrada da demonstração; não existem contas nem permissões reais.",columns:["Perfil","Âmbito","Acesso previsto","Situação"],rows:[
    {id:"T-01",title:"Administrador",detail:"Direcção distrital",date:"Administração",status:"Exemplo"},
    {id:"T-02",title:"Secretariado",detail:"Operacional",date:"Gestão de registos",status:"Exemplo"},
    {id:"T-03",title:"Tesoureiro",detail:"Financeiro",date:"Quotas e finanças",status:"Exemplo"},
    {id:"T-04",title:"Chefe de célula",detail:"Unidade própria",date:"Registo local",status:"Exemplo"},
    {id:"T-05",title:"Consulta",detail:"Relatórios",date:"Leitura",status:"Exemplo"}
  ]}
};
