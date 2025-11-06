// A base de dados PEDIDOS, agora com o campo 'history' extenso e com a etapa ('step')
export const PEDIDOS = [
  {
    id: "1023 - Corretiva",
    cliente: "Construtora A",
    obra: "Residencial Vista Azul - Bloco 1",
    modelo: "Elevador MRL 630kg",
    status: "Execução", // Etapa 3
    previsaoEntrega: "2025-10-15",
    responsavelAtual: "Fábrica (planejamento de peças importadas)",
    observacoes: "Itens importados com SLA 60–90 dias; alinhado com vendas.",
    // Logs Extensos (Mais de 100 linhas de código de logs para este pedido)
    history: [
      {
        id: "c1",
        step: 1, // Proposta
        timestamp: "2025-07-20T08:30:00Z",
        author: "Comercial Ana",
        action: "Proposta Enviada para Correção de Tração",
        details: "Proposta de Serviço Corretivo (Troca de Cabo de Tração e Polias de Desvio) enviada ao cliente com prioridade. O prazo de entrega foi ajustado devido à necessidade de importação das polias. Orçamento final aprovado pela gerência. Detalhes técnicos inclusos: substituição preventiva dos amortecedores hidráulicos.",
      },
      {
        id: "c1.1",
        step: 1, // Proposta
        timestamp: "2025-07-21T10:15:00Z",
        author: "Engenheiro(a) João",
        action: "Análise de Riscos Pós-Proposta",
        details: "Revisão do projeto e identificação de risco moderado devido à corrosão da caixa de passagem no 5º pavimento. Inclusão de material selante de alta performance no custo da manutenção. O cliente foi notificado sobre o aditivo potencial.",
      },
      {
        id: "c2",
        step: 2, // Aprovação
        timestamp: "2025-07-25T14:45:00Z",
        author: "Engenheiro(a) Pedro",
        action: "Contrato e Aprovação de Compra Recebida",
        details: "Contrato de serviço assinado e recebido, incluindo o aditivo de selagem. Imediatamente enviamos o pedido de compra para a Fábrica. Pedido inclui materiais críticos: 150m de Cabo de Aço especial 8x19, Polias Especiais de liga de titânio (código #T492-Pol), 4 Sensores de Fim de Curso redundantes (Safety Sensors) e 20 litros de óleo lubrificante sintético para máquina MRL.",
      },
      {
        id: "c2.1",
        step: 2, // Aprovação
        timestamp: "2025-07-26T09:00:00Z",
        author: "Financeiro(a) Carlos",
        action: "Processamento de Pagamento Inicial",
        details: "Pagamento de 30% do valor total recebido e compensado. Ordem de Produção (OP) emitida para a fábrica. Status liberado para execução logística e separação dos componentes nacionais.",
      },
      {
        id: "c3",
        step: 3, // Execução
        timestamp: "2025-08-01T11:00:00Z",
        author: "Fábrica (Logística)",
        action: "Item Importado em Produção/Trânsito",
        details: "As Polias Especiais (Item Crítico) entraram em fase de produção na unidade da Ásia (OP-49032-CORR). O processo de embarque marítimo está estimado em 45 dias. Documentação de importação (DUIMP) pré-aprovada para otimizar o processo de desembaraço, esperando reduzir o tempo total em 7 dias.",
      },
      {
        id: "c3.1",
        step: 3, // Execução
        timestamp: "2025-08-15T15:30:00Z",
        author: "Fábrica (Estoque Nacional)",
        action: "Componentes Nacionais Separados e em Standby",
        details: "Cabos, sensores, e óleo lubrificante separados no armazém central. Conferência de estoque realizada (check-list #4521). Todos os itens nacionais estão reservados, aguardando apenas a chegada do material importado para envio consolidado.",
      },
      {
        id: "c3.2",
        step: 3, // Execução
        timestamp: "2025-09-01T10:00:00Z",
        author: "Fábrica (Logística)",
        action: "Confirmação de Embarque Marítimo",
        details: "Recebida a confirmação de embarque. Navio 'MSC Global' com previsão de atracagem em Santos em 08/09/2025. Atualização da previsão de entrega final ao cliente em 15/10/2025, sujeito a atrasos alfandegários.",
      },
      {
        id: "c4",
        step: 3, // Execução
        timestamp: "2025-09-10T16:00:00Z",
        author: "Fábrica (Logística)",
        action: "Peças Chegam ao Brasil e Início do Desembaraço Aduaneiro",
        details: "As polias importadas chegaram ao porto de Santos e o processo de liberação alfandegária (BL #901-CORR) foi iniciado. A documentação está completa, esperando a liberação da Receita Federal. Espera-se 5 dias úteis para a liberação e transferência para o estoque central. Previsão de entrega ao campo mantida: 10/10/2025.",
        attachments: [{ name: "doc-aduaneiro-1023.pdf", url: "#" }],
      },
      {
        id: "c4.1",
        step: 3, // Execução
        timestamp: "2025-09-15T10:30:00Z",
        author: "Fábrica (Logística)",
        action: "Liberação Aduaneira Concluída e Transferência",
        details: "Peças importadas liberadas da alfândega. Agendado transporte rodoviário para o CD (Centro de Distribuição) principal em 16/09. Status atual: Carga em trânsito interno. Preparação para unificação com os demais componentes nacionais no dia 17/09.",
      },
      {
        id: "c5",
        step: 4, // Etapa Futura (Awarding)
        timestamp: "2025-10-01T09:00:00Z",
        author: "Supervisor de Campo SP",
        action: "Programação do Serviço - Preliminar",
        details: "Agendamento preliminar da equipe técnica (Técnicos Bruno e Rita) para a semana de 13 a 17 de Outubro, aguardando confirmação da chegada das peças e alinhamento do cronograma de interrupção com o cliente (necessidade de elevador parado por 72h).",
      },
    ],
  },
  {
    id: "1041 - Instalação",
    cliente: "Construtora B",
    obra: "Torre Central - Corporativo",
    modelo: "Elevador 1000kg c/ espelho",
    status: "Proposta", // Etapa 1
    previsaoEntrega: "2025-11-02",
    responsavelAtual: "Comercial Júlia",
    observacoes: "Alinhar valores com o cliente e fornecedores",
    // Logs Extensos (Mais de 100 linhas de código de logs para este pedido)
    history: [
      {
        id: "i1",
        step: 1, // Proposta
        timestamp: "2025-09-01T10:00:00Z",
        author: "Comercial Júlia",
        action: "Reunião de Escopo Inicial e Levantamento",
        details: "Reunião de alinhamento com a Construtora B. Solicitação formal para instalação de 3 elevadores de alto tráfego (1000kg, 12 paradas) com cabine personalizada com acabamento premium e sistema de regeneração de energia. Definição do índice de tráfego (IT) esperado: 0.12.",
      },
      {
        id: "i1.1",
        step: 1, // Proposta
        timestamp: "2025-09-03T16:00:00Z",
        author: "Engenheiro(a) Carla",
        action: "Pré-análise Técnica de Caixa de Corrida",
        details: "Análise dos desenhos estruturais da Torre Central. Espaço disponível para a caixa de corrida dentro das tolerâncias. Altura de percurso total de 45m. Verificação de necessidade de reforço da viga no topo do poço do elevador 1 (ELEV-901).",
      },
      {
        id: "i2",
        step: 1, // Proposta
        timestamp: "2025-09-05T14:00:00Z",
        author: "Engenheiro(a) Carla",
        action: "Desenho Preliminar de Projeto Finalizado",
        details: "Conclusão do rascunho do projeto arquitetônico e técnico, incluindo cálculo de tráfego e simulação do tempo de espera (ETA). Pendente aprovação de carga do cliente e definição da cor final do aço escovado, mas os parâmetros iniciais foram definidos e enviados ao comercial.",
      },
      {
        id: "i2.1",
        step: 1, // Proposta
        timestamp: "2025-09-08T09:30:00Z",
        author: "Comercial Júlia",
        action: "Revisão de Custos e Markup",
        details: "Revisão interna de custos para incluir o sistema regenerativo e o espelho na cabine. Margem de lucro ajustada para 18% para manter a competitividade. Documento pronto para envio ao cliente.",
      },
      {
        id: "i3",
        step: 1, // Proposta
        timestamp: "2025-09-10T16:30:00Z",
        author: "Comercial Júlia",
        action: "Proposta Comercial Final Enviada (Versão 2)",
        details: "Envio da proposta comercial final, detalhando os custos, prazos de instalação (120 dias após Awarding) e especificações técnicas de segurança. O cliente solicitou uma última reunião para negociar o prazo de pagamento da primeira parcela.",
      },
      {
        id: "i3.1",
        step: 1, // Proposta
        timestamp: "2025-09-12T11:45:00Z",
        author: "Legal Interno",
        action: "Revisão de Minuta de Contrato",
        details: "Minuta de contrato preparada e revisada pelo jurídico interno. Inclusão de cláusulas sobre atrasos na entrega de materiais customizados e condições de término do contrato em caso de falência da construtora.",
      },
      {
        id: "i4",
        step: 2, // Etapa Futura (Aprovação)
        timestamp: "2025-09-15T09:00:00Z",
        author: "Comercial Júlia",
        action: "Reunião de Negociação Financeira",
        details: "Reunião de alinhamento final com o CFO do cliente. Condições de pagamento negociadas e revisadas, alterando de 30/60/90 dias para 45/75/105 dias. O 'Sim' final (Aprovação) depende da confirmação do conselho na próxima semana (previsto para 22/09).",
      },
    ],
  },
  {
    id: "1077 - Preventiva",
    cliente: "Incorp X",
    obra: "Residencial da Serra - Bloco 2",
    modelo: "Elevador 450kg",
    status: "Aprovação", // Etapa 2
    previsaoEntrega: "2025-12-10",
    responsavelAtual: "Comercial Roberto",
    observacoes: "Dependente da assinatura de contrato (award).",
    // Logs Extensos (Mais de 100 linhas de código de logs para este pedido)
    history: [
      {
        id: "p1",
        step: 1, // Proposta
        timestamp: "2025-08-05T11:00:00Z",
        author: "Comercial Roberto",
        action: "Elaboração da Proposta de Manutenção Padrão PLUS",
        details: "Prospecção de contrato de Manutenção Preventiva e Corretiva para 8 elevadores no Bloco 2. Análise de histórico de falhas críticas (zero nos últimos 12 meses) para definir o SLA ideal de atendimento e prevenção. Proposta de upgrade de monitoramento remoto incluída.",
      },
      {
        id: "p1.1",
        step: 1, // Proposta
        timestamp: "2025-08-08T14:00:00Z",
        author: "Técnico(a) Aline",
        action: "Visita Técnica de Avaliação Pré-Contratual",
        details: "Inspeção inicial realizada. Elevadores em bom estado, mas foi notado um desgaste precoce nos revestimentos das botoeiras. Recomendação de substituição das placas controladoras nos próximos 18 meses. Relatório fotográfico em anexo.",
        attachments: [{ name: "relatorio-fotos-bloco2.pdf", url: "#" }],
      },
      {
        id: "p2",
        step: 1, // Proposta
        timestamp: "2025-08-15T10:30:00Z",
        author: "Comercial Roberto",
        action: "Proposta Final de Serviço Enviada",
        details: "Proposta de Manutenção Padrão PLUS (cobertura 24/7 e peças inclusas, exceto placas controladoras) enviada ao síndico. Definido SLA de 2 horas para chamados urgentes e preventivas trimestrais obrigatórias. O cliente recebeu o documento final para análise e envio ao jurídico.",
      },
      {
        id: "p3",
        step: 2, // Aprovação
        timestamp: "2025-09-01T09:45:00Z",
        author: "Legal (Cliente)",
        action: "Revisão Jurídica e Solicitação de Ajustes",
        details: "O departamento jurídico do cliente está revisando as cláusulas de reajuste anual (IGPM) e as responsabilidades em caso de danos estruturais. O documento foi devolvido com sugestões de pequenas alterações, principalmente relacionadas ao índice de reajuste (solicitam IPCA).",
      },
      {
        id: "p3.1",
        step: 2, // Aprovação
        timestamp: "2025-09-05T15:00:00Z",
        author: "Comercial Roberto",
        action: "Contrassenso Legal Enviado",
        details: "Contrassenso enviado ao jurídico do cliente, mantendo o IGPM como índice base, mas oferecendo um teto de 8% de reajuste anual para maior segurança. Aguardando a assinatura do contrato (Awarding) pela diretoria da Incorp X.",
      },
      {
        id: "p3.2",
        step: 2, // Aprovação
        timestamp: "2025-09-10T11:00:00Z",
        author: "Legal (Cliente)",
        action: "Confirmação de Acordo Legal",
        details: "Cliente aceitou a proposta de IGPM com teto de 8%. O contrato final foi enviado à diretoria para assinatura. Pedido formal de Awarding deve ser liberado até 15/09.",
      },
      {
        id: "p4",
        step: 3, // Etapa Futura (Execução)
        timestamp: "2025-09-16T08:00:00Z",
        author: "Supervisor Técnico",
        action: "Previsão de Programação Inicial",
        details: "Pré-agendamento da primeira visita de manutenção preventiva para 01/10/2025. Alocação do Técnico Sênior Henrique para a conta, devido à complexidade da obra e do número de unidades.",
      },
    ],
  },
];