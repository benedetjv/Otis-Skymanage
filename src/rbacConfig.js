// src/rbacConfig.js


export const FAKE_USERS = [
    { id: 'user_resp_geral', credential: 'ADMIN_00', username: 'ana.geral', password: '123', role: 'RESP_GERAL' },
    { id: 'user_resp_venda', credential: 'VENDAS_01', username: 'joao.vendas', password: '123', role: 'RESP_VENDA' },
    { id: 'user_resp_fab', credential: 'FAB_02', username: 'maria.fab', password: '123', role: 'RESP_FABRICACAO' },
    { id: 'user_resp_instal', credential: 'INSTAL_03', username: 'pedro.inst', password: '123', role: 'RESP_INSTALACAO' },
    { id: 'user_client', credential: 'CLIENTE_10', username: 'alfa.client', password: '123', role: 'CLIENTE' },
];

export const PERMISSIONS_MAP = {
  RESP_VENDA: [
    'VISUALIZAR_CONTRATO',
    'CRIAR_CONTRATO',
    'MARCAR_VENDA_CONCLUIDA',
    'VISUALIZAR_CLIENTES',
    'VISUALIZAR_CATALOGO',
  ],
  
  RESP_FABRICACAO: [
    'VISUALIZAR_CONTRATO',
    'VISUALIZAR_ESTOQUE',
    'VISUALIZAR_FORNECEDORES',
    'INICIAR_FABRICACAO',
    'VISUALIZAR_RASTREAMENTO', 
  ],

  RESP_INSTALACAO: [
    'VISUALIZAR_CONTRATO',
    'CONCLUIR_INSTALACAO',
    'VISUALIZAR_CORRETIVA',
    'VISUALIZAR_PREVENTIVA',
    'VISUALIZAR_RASTREAMENTO',
  ],
  
  RESP_GERAL: [
    'EDITAR_TUDO', 
    'VISUALIZAR_CONTRATO',
    'CRIAR_CONTRATO',
    'MARCAR_VENDA_CONCLUIDA',
    'VISUALIZAR_ESTOQUE',
    'VISUALIZAR_FORNECEDORES',
    'INICIAR_FABRICACAO',
    'CONCLUIR_INSTALACAO',
    'VISUALIZAR_RASTREAMENTO',
    'GERENCIAR_USUARIOS', 
    'GERENCIAR_FILIAIS', 
    'VISUALIZAR_CLIENTES',
    'VISUALIZAR_CATALOGO',
    'VISUALIZAR_CORRETIVA',
    'VISUALIZAR_PREVENTIVA',
  ],

  CLIENTE: [
    'VISUALIZAR_CONTRATO',
    'VISUALIZAR_RASTREAMENTO',
  ],
};


export const ROUTE_PERMISSIONS = {
  '/estoque': 'VISUALIZAR_ESTOQUE',
  '/fornecedores': 'VISUALIZAR_FORNECEDORES',
  '/rastreamento': 'VISUALIZAR_RASTREAMENTO',
  '/usuarios': 'GERENCIAR_USUARIOS',
  '/filiais': 'GERENCIAR_FILIAIS',
  '/clientes': 'VISUALIZAR_CLIENTES',
  '/catalogo': 'VISUALIZAR_CATALOGO',
  '/corretiva': 'VISUALIZAR_CORRETIVA',
  '/preventiva': 'VISUALIZAR_PREVENTIVA',
};