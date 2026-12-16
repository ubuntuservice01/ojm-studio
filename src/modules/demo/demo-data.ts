// Synthetic, non-identifying examples only. Never insert production data here.
export type DemoRow = { id: string; title: string; detail: string; date: string; status: string };
export type Section = "painel" | "membros" | "estrutura" | "processos" | "actividades" | "quotas" | "documentos" | "comunicacao" | "relatorios" | "administracao";
export const sections: Record<Exclude<Section, "painel">, { title: string; description: string; columns: [string,string,string,string]; rows: DemoRow[] }> = {
  membros: {title:"Membros",description:"Exemplos de fichas de cadastro, sem nomes ou documentos reais.",columns:["Identificador","Unidade","Data de registo","Estado"],rows:[
    {id:"M-001",title:"Membro de teste 01",detail:"Base fictícia A",date:"02/12/2026",status:"Activo"},
    {id:"M-002",title:"Membro de teste 02",detail:"Base fictícia B",date:"04/12/2026",status:"Activo"},
    {id:"M-003",title:"Membro de teste 03",detail:"Base fictícia C",date:"06/12/2026",status:"Inactivo"},
    {id:"M-004",title:"Membro de teste 04",detail:"Base fictícia A",date:"09/12/2026",status:"Activo"},
    {id:"M-005",title:"Membro de teste 05",detail:"Base fictícia B",date:"12/12/2026",status:"Transferido"},
    {id:"M-006",title:"Membro de teste 06",detail:"Base fictícia C",date:"14/12/2026",status:"Activo"},
  ]},
  estrutura:{title:"Estrutura organizativa",description:"Representação de unidades e níveis organizativos.",columns:["Unidade","Nível","Unidade superior","Estado"],rows:[
    {id:"U-01",title:"Distrito de demonstração",detail:"Distrito",date:"—",status:"Activo"},
    {id:"U-02",title:"Posto fictício 01",detail:"Posto administrativo",date:"Distrito de demonstração",status:"Activo"},
    {id:"U-03",title:"Bairro fictício 01",detail:"Bairro",date:"Posto fictício 01",status:"Activo"},
    ...["A","B","C"].map((letter,i)=>({id:"U-0"+(i+4),title:"Base fictícia "+letter,detail:"Base",date:"Bairro fictício 01",status:"Activo"}))
  ]},
  processos:{title:"Processos internos",description:"Exemplos de estados e tramitação de processos administrativos.",columns:["Processo","Tipo","Data","Estado"],rows:[
    {id:"P-001",title:"Processo de teste 01",detail:"Admissão",date:"03/12/2026",status:"Em análise"},
    {id:"P-002",title:"Processo de teste 02",detail:"Transferência",date:"08/12/2026",status:"Submetido"},
    {id:"P-003",title:"Processo de teste 03",detail:"Pedido interno",date:"11/12/2026",status:"Concluído"}
  ]},
  actividades:{title:"Actividades e presenças",description:"Agenda administrativa de exemplo.",columns:["Actividade","Tipo","Data","Estado"],rows:[
    {id:"A-01",title:"Reunião de demonstração",detail:"Reunião interna",date:"18/12/2026",status:"Agendado"},
    {id:"A-02",title:"Sessão de teste",detail:"Formação interna",date:"10/12/2026",status:"Concluído"}
  ]},
  quotas:{title:"Quotas e finanças",description:"Registos financeiros simulados, sem transacções reais.",columns:["Registo","Período","Montante","Estado"],rows:[
    {id:"Q-01",title:"Quota de teste 01",detail:"Dezembro 2026",date:"100 MT",status:"Pago"},
    {id:"Q-02",title:"Quota de teste 02",detail:"Dezembro 2026",date:"100 MT",status:"Em atraso"}
  ]},
  documentos:{title:"Documentos e actas",description:"Estrutura de arquivo. Nenhum ficheiro pessoal foi carregado.",columns:["Documento","Tipo","Data","Estado"],rows:[
    {id:"D-01",title:"Acta de demonstração",detail:"Acta",date:"07/12/2026",status:"Exemplo"},
    {id:"D-02",title:"Relatório de demonstração",detail:"Relatório",date:"12/12/2026",status:"Exemplo"}
  ]},
  comunicacao:{title:"Comunicação",description:"Área reservada para comunicação administrativa. O envio está desactivado nesta demonstração.",columns:["Registo","Canal","Data","Estado"],rows:[]},
  relatorios:{title:"Relatórios",description:"Catálogo de relatórios administrativos a implementar.",columns:["Relatório","Categoria","Período","Estado"],rows:[
    {id:"R-01",title:"Resumo de cadastro",detail:"Membros",date:"Dezembro 2026",status:"Exemplo"},
    {id:"R-02",title:"Resumo financeiro",detail:"Quotas",date:"Dezembro 2026",status:"Exemplo"},
    {id:"R-03",title:"Resumo de actividades",detail:"Actividades",date:"Dezembro 2026",status:"Exemplo"}
  ]},
  administracao:{title:"Administração",description:"Perfis previstos no PRD; não existem contas nem permissões reais nesta demonstração.",columns:["Perfil","Âmbito","Acesso previsto","Estado"],rows:[
    {id:"T-01",title:"Administrador",detail:"Direcção distrital",date:"Administração",status:"Exemplo"},
    {id:"T-02",title:"Secretariado",detail:"Operacional",date:"Gestão de registos",status:"Exemplo"},
    {id:"T-03",title:"Tesoureiro",detail:"Financeiro",date:"Quotas e finanças",status:"Exemplo"},
    {id:"T-04",title:"Chefe de base",detail:"Unidade própria",date:"Cadastro local",status:"Exemplo"},
    {id:"T-05",title:"Consulta",detail:"Relatórios",date:"Leitura",status:"Exemplo"}
  ]}
};
