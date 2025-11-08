// src/data/mockTarefas.js
// Use no seu projeto: import { MOCK_TAREFAS_RULES } from '../data/mockTarefas';

export const MOCK_TAREFAS_RULES = {
    // ADMIN GERAL (RESP_GERAL) - Foco em Auditoria, Governança e Crise
    'RESP_GERAL': [
        { 
            id: 101, 
            title: 'Revisão Final do Budget Anual', 
            details: 'Analisar e aprovar a projeção de custos operacionais do Q4. Prioridade para cortes de 15% em despesas não essenciais.', 
            due: '2025-11-30', 
            priority: 'Alta', 
            module: 'Financeiro', 
            status: 'Pendente', 
            assignedTo: 'Ana Geral Silveira',
            icon: 'FaDollarSign'
        },
        { 
            id: 102, 
            title: 'Auditoria de Churn Rate (Região Sul)', 
            details: 'Iniciar investigação sobre o aumento de 10% no churn. Focar em feedback de clientes de Instalação e Suporte Técnico.', 
            due: '2025-12-15', 
            priority: 'Crítica', 
            module: 'Governança', 
            status: 'Pendente', 
            assignedTo: 'Ana Geral Silveira',
            icon: 'FaExclamationTriangle'
        },
        { 
            id: 103, 
            title: 'Revisar Permissões de Acesso (Contratos)', 
            details: 'Validar se todos os RESP_VENDA têm permissão correta para criar contratos no novo módulo.', 
            due: '2025-11-15', 
            priority: 'Média', 
            module: 'Segurança', 
            status: 'Concluída', 
            assignedTo: 'Ana Geral Silveira',
            icon: 'FaLock'
        },
    ],

    // VENDAS (RESP_VENDA) - Foco em Propostas e Follow-up
    'RESP_VENDA': [
        { 
            id: 201, 
            title: 'Preparar Proposta Final - Cliente Alpha', 
            details: 'Revisar o preço final e as condições de entrega. Necessário incluir a Cláusula 5.1 (Instalação Rápida).', 
            due: '2025-11-10', 
            priority: 'Alta', 
            module: 'Contratos', 
            status: 'Pendente', 
            assignedTo: 'João Vendas',
            icon: 'FaClipboardList'
        },
        { 
            id: 202, 
            title: 'Agendar Treinamento - Gen3 Avançado', 
            details: 'Agendar as sessões obrigatórias do módulo Gen3. Conclusão essencial para liberar o pipeline de vendas.', 
            due: '2025-11-25', 
            priority: 'Média', 
            module: 'Treinamento', 
            status: 'Pendente', 
            assignedTo: 'João Vendas',
            icon: 'FaTasks'
        },
        { 
            id: 203, 
            title: 'Follow-up de Pagamento - Contrato 1002-B', 
            details: 'Cliente Beta precisa de confirmação da aprovação financeira. Enviar e-mail de lembrete.', 
            due: '2025-11-08', 
            priority: 'Baixa', 
            module: 'Financeiro', 
            status: 'Concluída', 
            assignedTo: 'João Vendas',
            icon: 'FaPhone'
        },
    ],

    // INSTALAÇÃO (RESP_INSTALACAO) - Foco em OS, Logística e Segurança
    'RESP_INSTALACAO': [
        { 
            id: 301, 
            title: 'Alocação Imediata - OS Crítica #5001', 
            details: 'Emergência de elevador parado (Motor de tração). Mobilizar Equipe RJ-3 para Curitiba. SLA: 2 horas.', 
            due: '2025-11-08', 
            priority: 'Crítica', 
            module: 'Corretiva', 
            status: 'Pendente', 
            assignedTo: 'Pedro Instalador',
            icon: 'FaWrench'
        },
        { 
            id: 302, 
            title: 'Inspeção NR-18 - Obra SP', 
            details: 'Realizar checklist de segurança na Obra Vista Azul. Necessário kit de medidores de tensão.', 
            due: '2025-11-09', 
            priority: 'Alta', 
            module: 'Segurança', 
            status: 'Pendente', 
            assignedTo: 'Pedro Instalador',
            icon: 'FaToolbox'
        },
        { 
            id: 303, 
            title: 'Confirmar Retirada de Peças (Pedido 1023)', 
            details: 'Confirmar com o CD se as polias importadas foram retiradas e enviadas para a equipe de instalação.', 
            due: '2025-11-10', 
            priority: 'Média', 
            module: 'Logística', 
            status: 'Pendente', 
            assignedTo: 'Pedro Instalador',
            icon: 'FaTruckMoving'
        },
    ],

    // CLIENTE (CLIENTE) - Foco em Acompanhamento e Pagamento (Informação)
    'CLIENTE': [
        { 
            id: 401, 
            title: 'Revisar Detalhes da Fatura (05/12)', 
            details: 'Verifique os custos de manutenção para dezembro. O pagamento deve ser processado até o dia 05.', 
            due: '2025-12-05', 
            priority: 'Alta', 
            module: 'Financeiro', 
            status: 'Pendente', 
            assignedTo: 'Empresa Alfa',
            icon: 'FaDollarSign'
        },
        { 
            id: 402, 
            title: 'Acompanhar Rastreamento - Contrato #1234', 
            details: 'A fabricação do elevador foi concluída. Acompanhe a fase de transporte e agende a visita técnica inicial.', 
            due: '2025-11-15', 
            priority: 'Média', 
            module: 'Logística', 
            status: 'Pendente', 
            assignedTo: 'Empresa Alfa',
            icon: 'FaMapMarkerAlt'
        },
    ],
};