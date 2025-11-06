// src/pages/Perfil.jsx

import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useAuth } from '../AuthContext'; 

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
    faUserCircle, faIdCard, faBuilding, faLock, faCheckCircle, 
    faPhone, faEnvelope, faMapMarkerAlt, faChartLine, faTasks, 
    faGlobe, faTachometerAlt, faDollarSign, faWarehouse, faCogs, 
    faCalendarAlt, faClipboardList, faUsers, faTruckMoving, faToolbox, faTimesCircle, faClock,
    faCommentDots, faChevronDown, faChevronUp, faClipboardCheck // Novo ícone para Ações
} from '@fortawesome/free-solid-svg-icons';

const FaUserCircle = (props) => <FontAwesomeIcon icon={faUserCircle} {...props} />;
const FaIdCard = (props) => <FontAwesomeIcon icon={faIdCard} {...props} />;
const FaBuilding = (props) => <FontAwesomeIcon icon={faBuilding} {...props} />;
const FaLock = (props) => <FontAwesomeIcon icon={faLock} {...props} />;
const FaCheckCircle = (props) => <FontAwesomeIcon icon={faCheckCircle} {...props} />;
const FaPhone = (props) => <FontAwesomeIcon icon={faPhone} {...props} />;
const FaEnvelope = (props) => <FontAwesomeIcon icon={faEnvelope} {...props} />;
const FaMapMarkerAlt = (props) => <FontAwesomeIcon icon={faMapMarkerAlt} {...props} />;
const FaChartLine = (props) => <FontAwesomeIcon icon={faChartLine} {...props} />;
const FaTasks = (props) => <FontAwesomeIcon icon={faTasks} {...props} />;
const FaGlobe = (props) => <FontAwesomeIcon icon={faGlobe} {...props} />;
const FaTachometerAlt = (props) => <FontAwesomeIcon icon={faTachometerAlt} {...props} />;
const FaDollarSign = (props) => <FontAwesomeIcon icon={faDollarSign} {...props} />;
const FaWarehouse = (props) => <FontAwesomeIcon icon={faWarehouse} {...props} />;
const FaCogs = (props) => <FontAwesomeIcon icon={faCogs} {...props} />;
const FaCalendarAlt = (props) => <FontAwesomeIcon icon={faCalendarAlt} {...props} />;
const FaClipboardList = (props) => <FontAwesomeIcon icon={faClipboardList} {...props} />;
const FaUsers = (props) => <FontAwesomeIcon icon={faUsers} {...props} />;
const FaTruckMoving = (props) => <FontAwesomeIcon icon={faTruckMoving} {...props} />;
const FaToolbox = (props) => <FontAwesomeIcon icon={faToolbox} {...props} />;
const FaTimesCircle = (props) => <FontAwesomeIcon icon={faTimesCircle} {...props} />;
const FaClock = (props) => <FontAwesomeIcon icon={faClock} {...props} />;
const FaCommentDots = (props) => <FontAwesomeIcon icon={faCommentDots} {...props} />; 
const FaChevronDown = (props) => <FontAwesomeIcon icon={faChevronDown} {...props} />; 
const FaChevronUp = (props) => <FontAwesomeIcon icon={faChevronUp} {...props} />; 
const FaClipboardCheck = (props) => <FontAwesomeIcon icon={faClipboardCheck} {...props} />; // Novo

const CollapsibleContent = ({ isOpen, children }) => {
    const contentRef = useRef(null);
    const [height, setHeight] = useState(isOpen ? 'auto' : '0px');

    useEffect(() => {
        if (contentRef.current) {
            setHeight(isOpen ? contentRef.current.scrollHeight + 'px' : '0px');
        }
    }, [isOpen]);

    return (
        <div
            ref={contentRef}
            style={{
                height: height,
                overflow: 'hidden',
                transition: 'height 0.3s ease',
            }}
        >
            <div style={{ padding: '0 0 16px 0' }}>
                {children}
            </div>
        </div>
    );
};

const STORAGE_KEY = "chatTemporarioMessages";

const ChatTemporario = () => {
  const [messages, setMessages] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
    }
    return [
      {
        id: 1,
        from: "Sistema",
        text: "Chat temporário criado. Use para fazer anotações.",
        ts: Date.now(),
      },
    ];
  });
  const [text, setText] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
    }
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), from: "Você", text: text.trim(), ts: Date.now() },
    ]);
    setText("");
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.2rem', color: '#041c44', marginBottom: 15 }}>Chat Temporário</h2>

      <div
        ref={listRef}
        className="mb-3 bg-white"
        style={{
          border: "1px solid #dee2e6",
          padding: 12,
          height: 300,
          overflowY: "auto",
          borderRadius: 6,
          marginBottom: 15
        }}
      >
        {messages.map((m) => (
          <div key={m.id} style={{ marginBottom: 8, fontSize: '0.9em' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong style={{ color: m.from === "Você" ? '#041c44' : '#db4437' }}>{m.from}</strong>
              <small style={{ color: '#6c757d' }}>
                {new Date(m.ts).toLocaleTimeString()}
              </small>
            </div>
            <div style={{ 
                padding: 8, marginTop: 2, borderRadius: 6, 
                background: m.from === "Você" ? '#e6f0ff' : '#f0f8ff',
                border: m.from === "Você" ? '1px solid #cce5ff' : '1px solid #e5e7eb'
             }}>
              {m.text}
            </div>
            </div>
        ))}
      </div>

      <form onSubmit={send} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          placeholder="Escreva uma mensagem..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ flexGrow: 1, padding: 10, borderRadius: 6, border: "1px solid #d1d5db" }}
        />
        <button 
            type="submit" 
            style={{ 
                padding: "10px 15px", 
                background: "#041c44", 
                color: "white", 
                borderRadius: 6, 
                border: "none", 
                cursor: "pointer" 
            }}>
          Enviar
        </button>
      </form>
    </div>
  );
};

// --- NOVO COMPONENTE: Próximas Ações/Avisos ---
const NextActionsCard = ({ actions }) => (
    <div style={{
        background: '#f9fafb',
        padding: 20,
        borderRadius: 8,
        border: '1px solid #e5e7eb',
        marginBottom: 30, // Para se separar do elemento abaixo (Chat)
        marginTop: 20, // Para se separar do Score HRD acima
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    }}>
        <h4 style={{ fontSize: '1.2rem', color: '#041c44', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaClipboardCheck style={{ color: '#0f9d58' }} /> Próximas Ações e Avisos
        </h4>
        <div style={{ fontSize: '0.9em' }}>
            {actions.map((action, index) => (
                <div key={index} style={{ marginBottom: 10, padding: 10, borderLeft: `3px solid ${action.color}`, background: 'white', borderRadius: 4 }}>
                    <p style={{ margin: 0, fontWeight: 600, color: '#111827' }}>{action.title}</p>
                    <p style={{ margin: '3px 0 0 0', color: '#6b7280' }}>{action.detail}</p>
                </div>
            ))}
        </div>
    </div>
);


const availableUsers = {
    'RESP_GERAL': { id: 'user_resp_geral', name: 'Ana Montreal Silveira', role: 'RESP_GERAL', credential: 'ADMIN_00', username: 'ana.geral', email: 'ana.geral@otis.com', phone: '(11) 98765-1234', filial: 'São Paulo Matriz', departamento: 'Administração Geral', dataAdmissao: '2018-05-15', hrdScore: 95, specialist: 'Governança Global' },
    'RESP_VENDA': { id: 'user_resp_venda', name: 'João Esmirna de Souza', role: 'RESP_VENDA', credential: 'VENDAS_01', username: 'joao.vendas', email: 'joao.vendas@otis.com', phone: '(11) 99999-0001', filial: 'Rio de Janeiro', departamento: 'Vendas', dataAdmissao: '2022-01-10', hrdScore: 93, specialist: 'Contratos Grandes (Acima de 50 und.)' },
    'RESP_FABRICACAO': { id: 'user_resp_fab', name: 'Maria Salete Brandão', role: 'RESP_FABRICACAO', credential: 'FAB_02', username: 'maria.fab', email: 'maria.fab@otis.com', phone: '(11) 99999-0002', filial: 'São Paulo Fábrica', departamento: 'Produção', dataAdmissao: '2020-07-20', hrdScore: 92, specialist: 'Cabines Customizadas e Otimização OEE' },
    'RESP_INSTALACAO': { id: 'user_resp_instal', name: 'Pedro Callen Junqueira', role: 'RESP_INSTALACAO', credential: 'INSTAL_03', username: 'pedro.inst', email: 'pedro.inst@otis.com', phone: '(21) 99999-0003', filial: 'Minas Gerais', departamento: 'Instalação', dataAdmissao: '2021-04-05', hrdScore: 91, specialist: 'Segurança NR-18 e Montagens Complexas' },
    'CLIENTE': { id: 'user_client', name: 'Empresa Alfa', role: 'CLIENTE', credential: 'CLIENTE_10', username: 'alfa.client', email: 'contato@alfa.com', phone: '(11) 55555-1212', filial: 'N/A', departamento: 'N/A', dataAdmissao: '2019-03-01', hrdScore: null, specialist: null },
};


const PERMISSIONS_MAP = {
    RESP_VENDA: ['VISUALIZAR_CONTRATO', 'CRIAR_CONTRATO', 'MARCAR_VENDA_CONCLUIDA', 'VISUALIZAR_CLIENTES', 'VISUALIZAR_CATALOGO'],
    RESP_FABRICACAO: ['VISUALIZAR_CONTRATO', 'VISUALIZAR_ESTOQUE', 'VISUALIZAR_FORNECEDORES', 'INICIAR_FABRICACAO', 'VISUALIZAR_RASTREAMENTO'],
    RESP_INSTALACAO: ['VISUALIZAR_CONTRATO', 'CONCLUIR_INSTALACAO', 'VISUALIZAR_CORRETIVA', 'VISUALIZAR_PREVENTIVA', 'VISUALIZAR_RASTREAMENTO'],
    RESP_GERAL: ['EDITAR_TUDO', 'VISUALIZAR_CONTRATO', 'CRIAR_CONTRATO', 'MARCAR_VENDA_CONCLUIDA', 'VISUALIZAR_ESTOQUE', 'VISUALIZAR_FORNECEDORES', 'INICIAR_FABRICACAO', 'CONCLUIR_INSTALACAO', 'VISUALIZAR_RASTREAMENTO', 'GERENCIAR_USUARIOS', 'GERENCIAR_FILIAIS', 'VISUALIZAR_CLIENTES', 'VISUALIZAR_CATALOGO', 'VISUALIZAR_CORRETIVA', 'VISUALIZAR_PREVENTIVA'],
    CLIENTE: ['VISUALIZAR_CONTRATO', 'VISUALIZAR_RASTREAMENTO'],
};


const DetailItem = ({ icon, label, value }) => (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 12, paddingBottom: 5, borderBottom: '1px dotted #ddd' }}>
        <span style={{ color: '#041c44', marginRight: 10, minWidth: 20 }}>{icon}</span>
        <div style={{ flexGrow: 1 }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', margin: 0 }}>{label}</p>
            <p style={{ fontSize: '1rem', color: '#111827', fontWeight: 500, margin: '2px 0 0 0' }}>{value}</p>
        </div>
    </div>
);

const DashboardCard = ({ icon, title, value, unit, color = '#041c44', description }) => (
    <div style={{ 
        background: 'white', 
        padding: 15, 
        borderRadius: 8, 
        border: `1px solid #e5e7eb`, 
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
            <div style={{ color: color, fontSize: '1.5rem', flexShrink: 0 }}>{icon}</div>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', margin: 0, textAlign: 'right' }}>{title}</p>
        </div>
        <h4 style={{ fontSize: '2rem', fontWeight: 700, color: '#111827', margin: '5px 0' }}>
            {value}<span style={{ fontSize: '0.5em', fontWeight: 400, marginLeft: 5 }}>{unit}</span>
        </h4>
        <p style={{ margin: 0, fontSize: '0.8em', color: '#888', fontStyle: 'italic' }}>{description}</p>
    </div>
);

const roleSpecificData = {
    RESP_GERAL: {
        context: 'Como Administrador Global, você supervisiona todas as divisões (Vendas, Fábrica e Instalação), garantindo a eficiência operacional e a conformidade global.',
        dashboardTitle: 'Dashboard Executivo Global (KPIs Críticos)',
        cards: [
            { icon: <FaCheckCircle />, title: 'Conclusão de Projetos', value: '98.5', unit: '%', color: '#0f9d58', description: 'Taxa de sucesso em entregas (Acumulado 12 meses)' },
            { icon: <FaDollarSign />, title: 'Valor de Vendas (Qtd)', value: 'R$ 15.2M', unit: '', color: '#041c44', description: 'Receita líquida total no último trimestre' },
            { icon: <FaCogs />, title: 'OEE Médio (Fábrica)', value: '92.1', unit: '%', color: '#f4b400', description: 'Eficiência Operacional dos Equipamentos' },
            { icon: <FaUsers />, title: 'Turnover (Qtd)', value: '4.2', unit: '%', color: '#db4437', description: 'Rotatividade de funcionários (Base anual)' },
            { icon: <FaGlobe />, title: 'Conformidade (Global)', value: '99.8', unit: '%', color: '#4285f4', description: 'Índice de aderência a regulamentos globais' },
            { icon: <FaLock />, title: 'Incidentes de Seg.', value: '0', unit: '', color: '#0f9d58', description: 'Vazamentos de dados ou falhas críticas (Mês)' },
        ],
        activities: [
            { id: 1, activity: 'Aprovou a compra de 100t de Aço (Estoque)', department: 'Administrativo', icon: <FaCheckCircle style={{color: '#0f9d58'}} /> },
            { id: 2, activity: 'Revisou as Permissões do cargo RESP_FABRICACAO', department: 'Governança', icon: <FaLock style={{color: '#4285f4'}} /> },
            { id: 3, activity: 'Iniciou ciclo de auditoria de segurança (Global)', department: 'Segurança', icon: <FaGlobe style={{color: '#db4437'}} /> },
            { id: 4, activity: 'Visualizou relatório de Churn Rate (Vendas)', department: 'Vendas', icon: <FaChartLine style={{color: '#f4b400'}} /> },
            { id: 5, activity: 'Emitiu alerta de risco (Turnover alto)', department: 'RH', icon: <FaUsers style={{color: '#db4437'}} /> },
            { id: 6, activity: 'Concluiu Plano de Contingência Q3', department: 'Administrativo', icon: <FaClipboardList style={{color: '#041c44'}} /> },
        ],
        nextActions: [
            { title: 'Revisão Orçamentária Anual', detail: 'Prazo: 30/11/2025. Prioridade: Alta.', color: '#db4437' },
            { title: 'Treinamento de Liderança (Global)', detail: 'Agendado para 15/12/2025. Local: Matriz.', color: '#4285f4' },
        ]
    },
    RESP_VENDA: {
        context: 'Focado em gerenciar o pipeline de vendas, desde o primeiro contato até a marcação da venda concluída no sistema.',
        dashboardTitle: 'Dashboard de Performance de Vendas (Mês)',
        cards: [
            { icon: <FaDollarSign />, title: 'Vendas Fechadas', value: '18', unit: 'unidades', color: '#0f9d58', description: 'Elevadores vendidos no mês atual' },
            { icon: <FaChartLine />, title: 'Taxa de Conversão', value: '15.5', unit: '%', color: '#4285f4', description: 'Propostas transformadas em vendas (Trimestre)' },
            { icon: <FaIdCard />, title: 'Pipeline Ativo', value: 'R$ 4.2M', unit: '', color: '#f4b400', description: 'Valor total em propostas ativas' },
            { icon: <FaPhone />, title: 'Contatos Efetuados', value: '125', unit: 'leads', color: '#db4437', description: 'Novos leads qualificados este mês' },
            { icon: <FaUsers />, title: 'Nº de Clientes Novos', value: '7', unit: 'clientes', color: '#041c44', description: 'Novas empresas incorporadas este mês' },
            { icon: <FaClock />, title: 'Tempo Médio Ciclo Venda', value: '45', unit: 'dias', color: '#0f9d58', description: 'Do lead inicial ao contrato fechado' },
        ],
        activities: [
            { id: 1, activity: 'Criou Contrato #1234 para o Cliente XYZ', department: 'Vendas', icon: <FaCheckCircle style={{color: '#0f9d58'}} /> },
            { id: 2, activity: 'Marcou Contrato #1230 como "Venda Concluída"', department: 'Vendas', icon: <FaDollarSign style={{color: '#0f9d58'}} /> },
            { id: 3, activity: 'Visualizou Catálogo de Produtos Gen2 Pulse', department: 'Produtos', icon: <FaIdCard style={{color: '#4285f4'}} /> },
            { id: 4, activity: 'Consultou histórico do Cliente Grande ABC', department: 'Clientes', icon: <FaUserCircle style={{color: '#f4b400'}} /> },
            { id: 5, activity: 'Gerou Proposta para Contrato #1235', department: 'Vendas', icon: <FaClipboardList style={{color: '#041c44'}} /> },
            { id: 6, activity: 'Agendou Call de Follow-up com Cliente DEF', department: 'CRM', icon: <FaPhone style={{color: '#db4437'}} /> },
        ],
        nextActions: [
            { title: 'Meta Mensal', detail: 'Faltam 4 unidades para atingir o target de R$ 5M.', color: '#db4437' },
            { title: 'Follow-up Contrato 1235', detail: 'Agendar reunião com Cliente GHI até 10/11.', color: '#f4b400' },
            { title: 'Treinamento de Produto (Gen3)', detail: 'Módulo obrigatório pendente.', color: '#4285f4' },
        ]
    },
    RESP_FABRICACAO: {
        context: 'Responsável pela eficiência da linha de produção, qualidade do produto final e gestão de estoque e fornecedores.',
        dashboardTitle: 'Dashboard de Produção e Estoque (Semanal)',
        cards: [
            { icon: <FaWarehouse />, title: 'Nível de Estoque (Chave)', value: '95', unit: '%', color: '#4285f4', description: 'Materiais críticos em nível seguro' },
            { icon: <FaCogs />, title: 'Taxa de Defeito (DPMO)', value: '0.05', unit: '%', color: '#db4437', description: 'Defeitos por milhão de oportunidades (Meta < 0.1)' },
            { icon: <FaCheckCircle />, title: 'Ordens Iniciadas', value: '35', unit: 'ordens', color: '#0f9d58', description: 'Contratos que iniciaram a fabricação esta semana' },
            { icon: <FaClock />, title: 'Tempo Prod. Médio', value: '14.5', unit: 'dias', color: '#f4b400', description: 'Tempo médio de produção por unidade' },
            { icon: <FaTruckMoving />, title: 'Prontos para Envio', value: '12', unit: 'unidades', color: '#041c44', description: 'Elevadores concluídos e prontos para transporte' },
            { icon: <FaBuilding />, title: 'Entregas de Fornec.', value: '98.0', unit: '%', color: '#4285f4', description: 'Pontualidade dos fornecedores no último mês' },
        ],
        activities: [
            { id: 1, activity: 'Concluiu 10 unidades do Contrato #1234', department: 'Produção', icon: <FaCogs style={{color: '#0f9d58'}} /> },
            { id: 2, activity: 'Visualizou Estoque de Polias de Tração', department: 'Estoque', icon: <FaWarehouse style={{color: '#4285f4'}} /> },
            { id: 3, activity: 'Consultou Fornecedor 007 (Motores)', department: 'Suprimentos', icon: <FaBuilding style={{color: '#f4b400'}} /> },
            { id: 4, activity: 'Registrou envio de 3 unidades (Logística)', department: 'Logística', icon: <FaTruckMoving style={{color: '#db4437'}} /> },
            { id: 5, activity: 'Aprovou relatório de inspeção Q3', department: 'Qualidade', icon: <FaCheckCircle style={{color: '#0f9d58'}} /> },
            { id: 6, activity: 'Ajustou prioridade da Ordem #085', department: 'Planejamento', icon: <FaTasks style={{color: '#041c44'}} /> },
        ],
        nextActions: [
            { title: 'Ordem Crítica #091', detail: 'Prioridade máxima: iniciar hoje (Atraso de 1 dia).', color: '#db4437' },
            { title: 'Estoque Mínimo (Cabos Aço)', detail: 'Requisitar compra urgente (abaixo do nível de segurança).', color: '#f4b400' },
            { title: 'Manutenção Preditiva (Máquina 3)', detail: 'Agendada para amanhã às 14h.', color: '#0f9d58' },
        ]
    },
    RESP_INSTALACAO: {
        context: 'Coordena as equipes de campo, supervisionando a segurança, a qualidade da montagem e o tempo de conclusão de novas instalações e manutenções.',
        dashboardTitle: 'Dashboard de Campo e Serviços (Trimestre)',
        cards: [
            { icon: <FaToolbox />, title: 'Projetos em Andamento', value: '12', unit: 'obras', color: '#4285f4', description: 'Total de instalações ativas no campo' },
            { icon: <FaCheckCircle />, title: 'Índice de Segurança', value: '100', unit: '%', color: '#0f9d58', description: 'Conformidade com a NR-18 (Zero Acidentes)' },
            { icon: <FaClipboardList />, title: 'Corretivas Concluídas', value: '45', unit: 'unidades', color: '#db4437', description: 'Chamados urgentes resolvidos este trimestre' },
            { icon: <FaClock />, title: 'Prazo Médio Instalação', value: '12', unit: 'dias', color: '#f4b400', description: 'Média de dias para a conclusão total do projeto' },
            { icon: <FaTimesCircle />, title: 'Re-trabalho', value: '1.2', unit: '%', color: '#db4437', description: 'Taxa de serviços que necessitaram de retorno' },
            { icon: <FaUsers />, title: 'Equipes Disponíveis', value: '5', unit: 'equipes', color: '#041c44', description: 'Equipes aptas para novas instalações' },
        ],
        activities: [
            { id: 1, activity: 'Concluiu Instalação do Contrato #1222', department: 'Instalação', icon: <FaCheckCircle style={{color: '#0f9d58'}} /> },
            { id: 2, activity: 'Visualizou Ordem Corretiva #5001 (Curitiba)', department: 'Manutenção', icon: <FaLock style={{color: '#db4437'}} /> },
            { id: 3, activity: 'Consultou Cronograma de Preventiva (SP)', department: 'Manutenção', icon: <FaCalendarAlt style={{color: '#4285f4'}} /> },
            { id: 4, activity: 'Registrou 1 incidente de segurança (Leve)', department: 'Segurança', icon: <FaTimesCircle style={{color: '#db4437'}} /> },
            { id: 5, activity: 'Alocou Equipe 03 para Obra Nova (Recife)', department: 'Logística', icon: <FaTruckMoving style={{color: '#041c44'}} /> },
            { id: 6, activity: 'Solicitou kit de ferramentas especial (Montagem)', department: 'Suprimentos', icon: <FaToolbox style={{color: '#f4b400'}} /> },
        ],
        nextActions: [
            { title: 'OS Corretiva #5001 (Curitiba)', detail: 'Requer atenção imediata. Prazo de 48h para solução.', color: '#db4437' },
            { title: 'Inspeção NR-18 (Obra São Paulo)', detail: 'Inspeção obrigatória agendada para 07/11.', color: '#f4b400' },
            { title: 'Conclusão Instalação #1234', detail: 'Revisão final de aceitação pendente.', color: '#0f9d58' },
        ]
    },
    CLIENTE: {
        context: 'Acesso restrito para acompanhar o progresso de seus contratos e o rastreamento dos elevadores em produção ou em trânsito.',
        dashboardTitle: 'Dashboard de Contratos e Serviços',
        cards: [
            { icon: <FaIdCard />, title: 'Elevadores Comprados', value: '15', unit: 'unidades', color: '#041c44', description: 'Total de equipamentos ativos em sua carteira' },
            { icon: <FaCogs />, title: 'Em Fabricação', value: '5', unit: 'unidades', color: '#f4b400', description: 'Elevadores atualmente na linha de produção' },
            { icon: <FaTruckMoving />, title: 'Em Trânsito/Instalação', value: '2', unit: 'unidades', color: '#4285f4', description: 'Prontos para montagem ou a caminho' },
            { icon: <FaCalendarAlt />, title: 'Próxima Manutenção', value: '25/12/2025', unit: '', color: '#0f9d58', description: 'Data da próxima manutenção preventiva agendada' },
            { icon: <FaClock />, title: 'Tempo Garantia Restante', value: '18', unit: 'meses', color: '#db4437', description: 'Média de tempo restante nas garantias ativas' },
            { icon: <FaClipboardList />, title: 'OS Corretivas (Mês)', value: '1', unit: 'aberta', color: '#041c44', description: 'Ordens de Serviço Corretivas abertas este mês' },
        ],
        activities: [
            { id: 1, activity: 'Consultou Rastreamento do Contrato #1234 (Status: Produção)', department: 'Rastreamento', icon: <FaMapMarkerAlt style={{color: '#4285f4'}} /> },
            { id: 2, activity: 'Visualizou Contrato #1230 (Status: Instalado)', department: 'Contratos', icon: <FaIdCard style={{color: '#0f9d58'}} /> },
            { id: 3, activity: 'Tentou acessar módulo de Estoque (Acesso Negado)', department: 'Segurança', icon: <FaLock style={{color: '#db4437'}} /> },
            { id: 4, activity: 'Consultou Ordem de Serviço Corretiva #5001', department: 'Manutenção', icon: <FaClipboardList style={{color: '#db4437'}} /> },
            { id: 5, activity: 'Visualizou Agendamento de Manutenção #002', department: 'Serviço', icon: <FaCalendarAlt style={{color: '#0f9d58'}} /> },
            { id: 6, activity: 'Baixou manual técnico do elevador X', department: 'Documentação', icon: <FaTasks style={{color: '#4285f4'}} /> },
        ],
        nextActions: [
            { title: 'Próxima Fatura (Mensal)', detail: 'Vencimento em 05/12/2025. Valor: R$ 12.500,00', color: '#f4b400' },
            { title: 'Status Contrato #1234', detail: 'Conclusão da fabricação prevista para 15/12/2025.', color: '#0f9d58' },
            { title: 'Chamado Corretivo #5001', detail: 'Equipe de manutenção alocada. Previsão de chegada: 2h.', color: '#db4437' },
        ]
    }
};


const RoleSpecificDashboard = ({ user, permissions }) => {
    const data = roleSpecificData[user.role] || roleSpecificData.CLIENTE;
    const isInternalUser = user.role !== 'CLIENTE';

    return (
        <div style={{ padding: 30, background: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: 12, border: '1px solid #e5e7eb', marginBottom: 30 }}>
            
            <h3 style={{ fontSize: '1.5rem', color: '#041c44', marginBottom: 25, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FaTachometerAlt /> {data.dashboardTitle}
            </h3>
            
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                gap: 15 
            }}>
                {data.cards.map((card, index) => (
                    <DashboardCard key={index} {...card} />
                ))}
            </div>

            {isInternalUser && (
                <div style={{ marginTop: 30, borderTop: '1px solid #eee', paddingTop: 20 }}>
                    <h4 style={{ fontSize: '1.2rem', color: '#0a2a66', marginBottom: 15 }}>
                        <FaTasks /> Detalhes de Atuação
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, fontSize: '0.95em' }}>
                        <div>
                            <p style={{ fontWeight: 600, color: '#333', marginBottom: 5 }}>Especialidade Técnica:</p>
                            <p style={{ background: '#e6fff0', padding: 10, borderRadius: 6, margin: 0, border: '1px solid #b3ffc6' }}>
                                {user.specialist || 'Não definida'}
                            </p>
                        </div>
                        <div>
                            <p style={{ fontWeight: 600, color: '#333', marginBottom: 5 }}>Próximo Treinamento:</p>
                            <p style={{ background: '#f0f8ff', padding: 10, borderRadius: 6, margin: 0, border: '1px solid #cce5ff' }}>
                                Gestão de Crises em Obras (Q1 2026)
                            </p>
                        </div>
                    </div>
                </div>
            )}


            <div style={{ marginTop: 30, borderTop: '1px solid #eee', paddingTop: 20 }}>
                <h3 style={{ fontSize: '1.5rem', color: '#041c44', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FaClipboardList /> Log de Atividades Recentes {isInternalUser ? "(Suas Últimas Ações)" : "(Ações da sua Conta)"}
                </h3>
                
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9em' }}>
                    <thead>
                        <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #ddd' }}>
                            <th style={{ padding: 10, textAlign: 'left', color: '#333' }}>Ação</th>
                            <th style={{ padding: 10, textAlign: 'left', color: '#333' }}>Módulo</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.activities.map((activity, index) => (
                            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                                    {activity.icon}
                                    <span style={{ color: '#111827' }}>{activity.activity}</span>
                                </td>
                                <td style={{ padding: 10, color: '#444', fontWeight: 500 }}>
                                    {activity.department}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default function Perfil() {
    const { user: authUser, logout, loading } = useAuth();
    const [isChatOpen, setIsChatOpen] = useState(false);
    
    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f9fafb' }}>
                <p style={{ fontSize: '1.125rem', color: '#6b7280' }}>Carregando perfil...</p>
            </div>
        );
    }

    if (!authUser) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f9fafb' }}>
                <p style={{ fontSize: '1.125rem', color: '#db4437' }}>Você precisa estar logado para visualizar esta página.</p>
                <button 
                    onClick={() => window.location.href = '/login'}
                    style={{ 
                        padding: "10px 20px", 
                        background: "#041c44", 
                        color: "white", 
                        fontWeight: 600, 
                        borderRadius: 6, 
                        border: 'none',
                        cursor: 'pointer',
                        marginTop: 20
                    }}
                >
                    Fazer Login
                </button>
            </div>
        );
    }

    const user = availableUsers[authUser.role] ? { ...authUser, ...availableUsers[authUser.role] } : authUser;

    const currentRoleKey = user.role;
    const isInternalUser = currentRoleKey !== 'CLIENTE';

    const hrdScore = user.hrdScore || 0;
    const scoreColor = hrdScore >= 90 ? '#0f9d58' : (hrdScore >= 80 ? '#ffc107' : '#db4437');

    const permissions = useMemo(() => {
        return PERMISSIONS_MAP[user.role] || [];
    }, [user.role]);

    const getPermissionLabel = (perm) => {
        const formatted = perm.replace(/_/g, ' ').toLowerCase();
        return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    };
    
    const roleContext = roleSpecificData[currentRoleKey]?.context || 'Não há uma descrição de papel específica para este tipo de conta.';


    return ( 
        <div 
            style={{ 
                display: "flex", 
                justifyContent: "center", 
                padding: "40px 16px", 
                background: "#f9fafb", 
                minHeight: "100vh", 
                boxSizing: "border-box" 
            }}
        >
            <div style={{ width: "100%", maxWidth: 1200 }}> 
                
                <h2 style={{ textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: '#111827' }}>
                    <FaUserCircle style={{ color: "#041c44", fontSize: '1.5em' }} />{user.name}
                </h2>
                <p style={{ color: "#6b7280", textAlign: "center", marginBottom: 30 }}>
                    Painel detalhado de informações {isInternalUser ? "pessoais, corporativas e performance" : "de contrato e serviço"} específicas para o cargo {user.role.replace(/_/g, ' ')}.
                </p>

                <div style={{ 
                    background: '#e6f0ff', 
                    padding: 25, 
                    borderRadius: 12, 
                    marginBottom: 30,
                    border: '1px solid #cce5ff'
                }}>
                    <h3 style={{ fontSize: '1.5rem', color: '#041c44', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <FaGlobe /> Papel e Escopo no Sistema
                    </h3>
                    <p style={{ color: '#111827', lineHeight: 1.6, margin: 0 }}>
                        Cargo Principal: {user.role.replace(/_/g, ' ')} {user.filial !== 'N/A' && `(${user.filial})`}.
                        <br/>
                        Missão: {roleContext}
                    </p>
                </div>

                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'minmax(300px, 1fr) 2fr', 
                    gap: 30,
                    '@media (max-width: 900px)': {
                            gridTemplateColumns: '1fr'
                    }
                }}>
                    
                    <div style={{ 
                        background: 'white', 
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                        borderRadius: 12, 
                        padding: 30,
                        border: '1px solid #e5e7eb',
                        height: 'fit-content'
                    }}>
                        
                        <div style={{ marginBottom: 30, borderBottom: '1px solid #ddd', paddingBottom: 20 }}>
                            <h3 style={{ fontSize: '1.3rem', color: '#041c44', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <FaIdCard /> Dados Pessoais {isInternalUser ? "(OTIS)" : "(Contratante)"}
                            </h3>
                            <DetailItem icon={<FaUserCircle />} label="Nome" value={user.name} />
                            
                            {isInternalUser && (
                                <DetailItem icon={<FaIdCard />} label="Credencial / Matrícula" value={user.credential} />
                            )}
                            
                            <DetailItem icon={<FaEnvelope />} label="E-mail" value={user.email} />
                            <DetailItem icon={<FaPhone />} label="Telefone" value={user.phone} />
                            
                            {isInternalUser && (
                                <DetailItem icon={<FaCogs />} label="Especialidade Principal" value={user.specialist || 'Geral'} />
                            )}
                        </div>
                        
                        {isInternalUser && (
                            <div style={{ marginBottom: 30, paddingBottom: 20, borderBottom: '1px solid #ddd' }}>
                                <h3 style={{ fontSize: '1.3rem', color: '#041c44', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <FaBuilding /> Dados Corporativos
                                </h3>
                                <DetailItem icon={<FaMapMarkerAlt />} label="Filial Principal" value={user.filial} />
                                <DetailItem icon={<FaBuilding />} label="Departamento" value={user.departamento} />
                                <DetailItem icon={<FaChartLine />} label="Função (Código)" value={user.role} />
                                <DetailItem icon={<FaCalendarAlt />} label="Data de Admissão" value={new Date(user.dataAdmissao).toLocaleDateString('pt-BR')} />
                            </div>
                        )}
                        
                        {isInternalUser && (
                            <div style={{ 
                                padding: 15, 
                                background: '#f0f8ff', 
                                borderRadius: 8, 
                                border: `2px solid ${scoreColor}`, 
                                textAlign: 'center' 
                            }}>
                                <p style={{ margin: 0, color: '#041c44', fontWeight: 700 }}>Score de Engajamento (HRD)</p>
                                <div style={{ fontSize: '2.2rem', fontWeight: 800, color: scoreColor, marginTop: 5 }}>
                                    {hrdScore}%
                                </div>
                                <p style={{ margin: 0, fontSize: '0.8em', color: '#6b7280' }}>
                                    Saúde organizacional e desempenho individual.
                                </p>
                            </div>
                        )}

                        {/* NOVO CARTÃO AQUI: Próximas Ações/Avisos */}
                        <NextActionsCard actions={roleSpecificData[currentRoleKey]?.nextActions || roleSpecificData.CLIENTE.nextActions} />
                    </div>

                    <div>
                        
                        <RoleSpecificDashboard user={user} permissions={permissions} />

                        <div style={{ 
                            background: 'white', 
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                            borderRadius: 12, 
                            padding: 30,
                            marginBottom: 30
                        }}>
                            <h3 style={{ fontSize: '1.5rem', color: '#041c44', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <FaLock /> Permissões no Sistema OTIS
                            </h3>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
                                {permissions.length > 0 ? (
                                    permissions.map((perm) => (
                                        <div 
                                            key={perm} 
                                            style={{ 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                padding: 8, 
                                                background: isInternalUser ? '#e6fff0' : '#f0f8ff', 
                                                borderRadius: 6, 
                                                border: isInternalUser ? '1px solid #b3ffc6' : '1px solid #cce5ff'
                                            }}
                                        >
                                            <FaCheckCircle style={{ color: isInternalUser ? '#0f9d58' : '#4285f4', marginRight: '8px', flexShrink: 0 }} />
                                            <span style={{ fontSize: '0.9rem', color: '#111827', fontWeight: 500 }}>
                                                {getPermissionLabel(perm)}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <p style={{ color: '#db4437', gridColumn: 'span 3' }}>Acesso muito limitado. Por favor, contate o RESP_GERAL.</p>
                                )}
                            </div>
                        </div>
                        
                    </div>

                </div>
                
                <div
                    style={{
                        marginTop: 20, padding: 16, border: "1px solid #d1d5db", 
                        borderRadius: 8, background: "#f9fafb", cursor: 'pointer',
                        transition: 'border-color 0.2s ease',
                        marginBottom: 30 
                    }}
                >
                    <div 
                        onClick={() => setIsChatOpen(!isChatOpen)} 
                        style={{ 
                            display: "flex", justifyContent: "space-between", 
                            alignItems: "center", fontWeight: 'bold', color: '#041c44',
                            paddingBottom: isChatOpen ? 10 : 0,
                            borderBottom: isChatOpen ? '1px solid #ddd' : 'none',
                        }}
                    >
                        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <FaCommentDots style={{color: '#4285f4'}} /> Chat Temporário
                        </span>
                        {isChatOpen ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
                    </div>
                    
                    <CollapsibleContent isOpen={isChatOpen}>
                        <div style={{ paddingTop: 10 }}>
                            <ChatTemporario />
                        </div>
                    </CollapsibleContent>

                </div>

                <div style={{ 
                    paddingTop: 20, 
                    borderTop: '1px solid #ddd', 
                    display: 'flex', 
                    justifyContent: 'flex-end', 
                    gap: 10, 
                    marginTop: 20
                }}>
                    
                    <button 
                        style={{ 
                            padding: "10px 20px", 
                            background: "#dd0016ff", 
                            color: "white", 
                            fontWeight: 600, 
                            borderRadius: 6, 
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'background 0.2s',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#c82333'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#dd0016ff'}
                        onClick={logout}
                    >
                        Sair (Log Out)
                    </button>
                </div>

            </div>
        </div>
    );
}