// src/sidebarConfig.js

export const MENU_ITEMS = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Rastreamento",
    path: "/rastreamento",
    requiredPermission: "VISUALIZAR_RASTREAMENTO",
  },

  {
    label: "Estoque",
    path: "/estoque",
    requiredPermission: "VISUALIZAR_ESTOQUE",
  },
  {
    label: "Fornecedores",
    path: "/fornecedores",
    requiredPermission: "VISUALIZAR_FORNECEDORES",
  },
  {
    label: "Instalação",
    path: "/instalacao", 
  },

  {
    label: "Clientes",
    path: "/clientes",
    requiredPermission: "VISUALIZAR_CLIENTES",
  },
  {
    label: "Catálogo",
    path: "/catalogo",
    requiredPermission: "VISUALIZAR_CATALOGO",
  },

  {
    label: "Corretiva",
    path: "/corretiva",
    requiredPermission: "VISUALIZAR_CORRETIVA",
  },
  {
    label: "Preventiva",
    path: "/preventiva",
    requiredPermission: "VISUALIZAR_PREVENTIVA",
  },


  {
    label: "Filiais",
    path: "/filiais",
    requiredPermission: "GERENCIAR_FILIAIS",
  },
  {
    label: "Usuários",
    path: "/usuarios",
    requiredPermission: "GERENCIAR_USUARIOS",
  },
];
