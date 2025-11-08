// src/data/mockNotificacoes.js

export const MOCK_NOTIFICACOES_RULES = {
    // ADMIN GERAL (RESP_GERAL) - Alto nível, alertas críticos e governança
    'RESP_GERAL': [
        {
            id: 1,
            type: 'ALERTA_CHURN',
            title: 'Risco Crítico: Churn Rate Aumentado',
            message: 'A taxa de rotatividade de clientes atingiu 4.5% no Q3, 10% acima da meta. Principal foco na região Sul.',
            timestamp: '08/11/2025 09:30',
            category: 'Crítico',
            color: '#dc3545', // Vermelho
            icon: 'FaExclamationTriangle',
            contextualData: {
                detalhes: 'Análise aponta falhas na comunicação entre Instalação e Suporte. Ação requerida: Implementar treinamento de comunicação interdepartamental.',
                link: '/reports/churn'
            }
        },
        {
            id: 2,
            type: 'GOVERNANCA',
            title: 'Revisão de Orçamento Anual Pendente (30/11)',
            message: 'O prazo final para a revisão orçamentária do Q4 está se aproximando. Inicie a auditoria e análise de capital.',
            timestamp: '07/11/2025 15:00',
            category: 'Ação',
            color: '#0d6efd', // Azul
            icon: 'FaCalendarAlt',
            contextualData: {
                departamento: 'Financeiro/Administrativo',
                prazo: '30/11/2025',
                documentos: 'Auditoria Q4.xlsx'
            }
        },
        {
            id: 3,
            type: 'LOGISTICA_GERAL',
            title: 'Nova OS Crítica - Necessita Alocação Rápida',
            message: 'Nova OS Corretiva (ID 5002 - Curitiba) aberta com prioridade ALTA. Equipes regionais SP/MG estão ocupadas.',
            timestamp: '08/11/2025 11:00',
            category: 'Urgente',
            color: '#dc3545',
            icon: 'FaWrench'
        },
    ],

    // VENDAS (RESP_VENDA) - Foco em pipeline e conversão
    'RESP_VENDA': [
        {
            id: 10,
            type: 'FOLLOW_UP_CONTRATO',
            title: 'Follow-up Contrato 1235 (Cliente GHI)',
            message: 'A reunião de negociação final está agendada para amanhã. Prepare a proposta de pagamento revisada.',
            category: 'Ação',
            color: '#f4b400', 
            icon: 'FaPhone',
            contextualData: {
                cliente: 'Cliente GHI (Prioridade A)',
                status: 'Proposta Final Enviada',
                vencimento: '10/11/2025',
                documento: 'Proposta Rev. 3'
            }
        },
        {
            id: 11,
            type: 'TAREFA_INTERNA',
            title: 'Treinamento de Produto Gen3 Pendente',
            message: 'Módulo de treinamento obrigatório de Vendas (Gen3) ainda não foi concluído. Prazo final: 15/12.',
            category: 'Informação',
            color: '#4285f4', 
            icon: 'FaTasks',
            contextualData: {
                impacto: 'Bloqueio de emissão de novas propostas após o prazo.',
                instrutor: 'Maria Salete (Fábrica)'
            }
        },
    ],

    // INSTALAÇÃO (RESP_INSTALACAO) - Foco em campo e OS
    'RESP_INSTALACAO': [
        {
            id: 20,
            type: 'OS_CORRETIVA_ALTA',
            title: 'OS Crítica #5001 - Elevador Parado (Curitiba)',
            message: 'Chamado aberto por falha no motor de tração. Requer alocação da Equipe 03 imediatamente. Local: Hospital Curitiba.',
            category: 'Crítico',
            color: '#dc3545',
            icon: 'FaWrench',
            contextualData: {
                elevador: 'ELEV-305',
                prioridade: 'ALTA (SLA 2h)',
                equipe: 'Equipe RJ-3',
                tempo_decorrido: '1.5 horas'
            }
        },
        {
            id: 21,
            type: 'INSPECAO_AGENDADA',
            title: 'Inspeção NR-18 Agendada - Obra SP',
            message: 'Inspeção obrigatória de segurança (NR-18) na Obra São Paulo agendada para amanhã, 09/11.',
            category: 'Ação',
            color: '#f4b400',
            icon: 'FaToolbox',
            contextualData: {
                local: 'Residencial Vista Azul',
                equipe: 'Equipe SP-1',
                recursos: 'Necessário checklist completo e medidores de tensão.'
            }
        },
        {
            id: 22,
            type: 'PEÇAS_CHEGADA',
            title: 'Peças Importadas Chegam ao CD',
            message: 'As polias importadas do Pedido 1023 (Corretiva) estão prontas para retirada do CD principal.',
            timestamp: '08/11/2025 07:00',
            category: 'Logística',
            color: '#198754',
            icon: 'FaTruckMoving',
            contextualData: {
                pedido: '1023 - Corretiva',
                item: 'Polias de Desvio',
                pronto_para: 'Programação de Instalação.'
            }
        }
    ],

    // CLIENTE (CLIENTE) - Foco em faturamento e rastreamento
    'CLIENTE': [
        {
            id: 30,
            type: 'FATURA_VENCIMENTO',
            title: 'Próxima Fatura Vence em 05/12',
            message: 'Sua fatura mensal de manutenção, no valor de R$ 12.500,00, vence na próxima semana. Favor providenciar o pagamento.',
            category: 'Financeiro',
            color: '#0d6efd',
            icon: 'FaDollarSign',
            contextualData: {
                valor: 'R$ 12.500,00',
                vencimento: '05/12/2025',
                status: 'Pendente'
            }
        },
        {
            id: 31,
            type: 'PROGRESSO_FABRICACAO',
            title: 'Contrato #1234 - Fabricação Concluída!',
            message: 'A fabricação do seu elevador (Contrato #1234) foi finalizada e está pronto para a fase de envio. Próxima etapa: Logística.',
            category: 'Informação',
            color: '#198754',
            icon: 'FaCheckCircle',
            contextualData: {
                contrato: '1234',
                produto: 'Gen3 Max',
                proxima_fase: 'Envio para a obra'
            }
        },
    ],
};