// src/pages/Tarefas.jsx

import React, { useState, useMemo, useCallback } from 'react';
import { Card, Badge, Button, Form } from 'react-bootstrap';
import { 
    FaClipboardCheck, FaExclamationTriangle, FaCalendarAlt, FaTruckMoving, FaPhone, FaTasks, 
    FaWrench, FaToolbox, FaDollarSign, FaCheckCircle, FaTrash, FaEye, FaLock, FaUsers,
    FaCheck, FaTimes, FaClipboardList, FaArrowRight, FaMapMarkerAlt, FaInfoCircle, FaHourglassHalf, FaFire
} from 'react-icons/fa';
// Importe o mock de tarefas (SIMULADO AQUI para garantir o RBAC por Role)
// Se você tem um arquivo real, substitua este mock simulado pela sua importação real:
// import { MOCK_TAREFAS_RULES } from '../data/mockTarefas'; 

// --- Configuração Mock (Mantida) ---
const FAKE_USERS_CONTEXT = {
    'RESP_GERAL': { id: 'user_resp_geral', role: 'RESP_GERAL', name: 'Ana Geral Silveira' },
    'CLIENTE': { id: 'user_client', role: 'CLIENTE', name: 'Empresa Alfa' },
    'RESP_VENDA': { id: 'user_resp_venda', role: 'RESP_VENDA', name: 'João Vendas' },
    'RESP_INSTALACAO': { id: 'user_resp_instal', role: 'RESP_INSTALACAO', name: 'Pedro Instalador' },
    'RESP_FABRICACAO': { id: 'user_resp_fab', role: 'RESP_FABRICACAO', name: 'Maria Salete Brandão' }, // Adicionado para simulação
};
// Usaremos o hook de autenticação do AuthContext real no componente Tarefas
const useAuth = () => ({ user: FAKE_USERS_CONTEXT['RESP_GERAL'], loading: false }); 
const PRIMARY_COLOR = '#041c44'; 
const DANGER_COLOR = '#dc3545';

// =======================================================
// DADOS SIMULADOS DE TAREFAS POR ROLE (Substitui mockTarefas.js)
// =======================================================

const TASK_STATUS = {
    PENDENTE: 'Pendente',
    EM_ANDAMENTO: 'Em Andamento',
    ATRASADA: 'Atrasada',
    CONCLUIDA: 'Concluída'
};

const MOCK_TAREFAS_BY_ROLE = {
    RESP_GERAL: [
        { id: 1, title: 'Revisão Orçamentária Anual', module: 'Administrativo', details: 'Aprovar o orçamento final para o próximo ano fiscal, focado em redução de 5% de custos operacionais.', priority: 'Crítica', due: '2025-11-20', assignedTo: 'Você', icon: 'FaDollarSign', status: TASK_STATUS.ATRASADA },
        { id: 2, title: 'Auditoria de Segurança Global', module: 'Governança', details: 'Iniciar ciclo trimestral de auditoria de segurança e conformidade em todas as filiais.', priority: 'Alta', due: '2025-12-05', assignedTo: 'Você', icon: 'FaLock', status: TASK_STATUS.EM_ANDAMENTO },
        { id: 3, title: 'Relatório de Performance T3', module: 'RH/Performance', details: 'Consolidar e enviar o relatório de performance do Terceiro Trimestre ao conselho.', priority: 'Média', due: '2025-11-30', assignedTo: 'Você', icon: 'FaChartLine', status: TASK_STATUS.PENDENTE },
        { id: 4, title: 'Reunião de Alinhamento (Vendas)', module: 'Vendas', details: 'Reunião com o RESP_VENDA sobre a performance do pipeline de grandes contratos.', priority: 'Baixa', due: '2025-11-15', assignedTo: 'João Vendas', icon: 'FaPhone', status: TASK_STATUS.CONCLUIDA },
    ],
    RESP_VENDA: [
        { id: 10, title: 'Follow-up Cliente GHI (Contrato 1235)', module: 'Vendas', details: 'Enviar proposta revisada de Gen3 e agendar reunião de fechamento para esta semana.', priority: 'Crítica', due: '2025-11-10', assignedTo: 'Você', icon: 'FaDollarSign', status: TASK_STATUS.ATRASADA },
        { id: 11, title: 'Qualificar 10 novos leads', module: 'Marketing', details: 'Entrar em contato e qualificar leads gerados na feira da semana passada.', priority: 'Alta', due: '2025-11-15', assignedTo: 'Você', icon: 'FaPhone', status: TASK_STATUS.EM_ANDAMENTO },
        { id: 12, title: 'Treinamento Gen3', module: 'Produto', details: 'Concluir módulo obrigatório sobre o novo elevador Gen3.', priority: 'Média', due: '2025-11-25', assignedTo: 'Você', icon: 'FaToolbox', status: TASK_STATUS.PENDENTE },
        { id: 13, title: 'Revisar Metas Mensais', module: 'Administrativo', details: 'Revisar e reportar a meta de vendas ao gerente.', priority: 'Baixa', due: '2025-11-05', assignedTo: 'Você', icon: 'FaChartLine', status: TASK_STATUS.CONCLUIDA },
    ],
    RESP_INSTALACAO: [
        { id: 20, title: 'OS Corretiva #5001 (Curitiba)', module: 'Manutenção', details: 'Falha crítica no elevador principal. Prioridade máxima: resolver em 48h.', priority: 'Crítica', due: '2025-11-09', assignedTo: 'Você', icon: 'FaWrench', status: TASK_STATUS.ATRASADA },
        { id: 21, title: 'Inspeção NR-18 (Obra São Paulo)', module: 'Segurança', details: 'Realizar inspeção de conformidade na obra da Av. Paulista.', priority: 'Alta', due: '2025-11-12', assignedTo: 'Equipe 03', icon: 'FaLock', status: TASK_STATUS.EM_ANDAMENTO },
        { id: 22, title: 'Alocar Equipe para Obra de Recife', module: 'Logística', details: 'Coordenar o envio de equipamentos e equipe para o novo projeto em Recife.', priority: 'Média', due: '2025-11-20', assignedTo: 'Você', icon: 'FaTruckMoving', status: TASK_STATUS.PENDENTE },
        { id: 23, title: 'Conclusão Instalação #1234', module: 'Instalação', details: 'Finalizar a montagem e obter o termo de aceite do cliente.', priority: 'Baixa', due: '2025-11-01', assignedTo: 'Você', icon: 'FaCheckCircle', status: TASK_STATUS.CONCLUIDA },
    ],
    CLIENTE: [
        { id: 30, title: 'Revisar Fatura Pendente', module: 'Financeiro', details: 'A fatura mensal vence em 05/12. Revisar e enviar para pagamento.', priority: 'Alta', due: '2025-12-05', assignedTo: 'Empresa Alfa', icon: 'FaDollarSign', status: TASK_STATUS.EM_ANDAMENTO },
        { id: 31, title: 'Acompanhar Rastreamento do Contrato 1234', module: 'Rastreamento', details: 'Verificar o status atual do elevador em produção.', priority: 'Média', due: '2025-11-15', assignedTo: 'Empresa Alfa', icon: 'FaMapMarkerAlt', status: TASK_STATUS.PENDENTE },
        { id: 32, title: 'Contatar Suporte Técnico (OS 5001)', module: 'Manutenção', details: 'Ligar para o suporte para obter um ETA (tempo estimado de chegada) da equipe corretiva.', priority: 'Crítica', due: '2025-11-08', assignedTo: 'Empresa Alfa', icon: 'FaPhone', status: TASK_STATUS.ATRASADA },
        { id: 33, title: 'Avaliação de Satisfação (Q3)', module: 'Feedback', details: 'Responder à pesquisa trimestral de satisfação.', priority: 'Baixa', due: '2025-10-30', assignedTo: 'Empresa Alfa', icon: 'FaClipboardList', status: TASK_STATUS.CONCLUIDA },
    ],
};

// =======================================================
// FUNÇÕES E COMPONENTES AUXILIARES (Adaptados)
// =======================================================

const IconMap = {
    FaExclamationTriangle, FaCalendarAlt, FaTruckMoving, FaPhone, FaTasks, 
    FaWrench, FaToolbox, FaDollarSign, FaCheckCircle, FaLock, FaClipboardList, FaMapMarkerAlt, FaHourglassHalf, FaFire
};

const getPriorityColor = (priority) => {
    switch (priority) {
        case 'Crítica': return DANGER_COLOR;
        case 'Alta': return '#ffc107'; 
        case 'Média': return '#0d6efd'; 
        case 'Baixa': return '#198754'; 
        default: return '#6c757d';
    }
};

// Adiciona cores para o Status
const getStatusBadgeVariant = (status) => {
    switch (status) {
        case TASK_STATUS.ATRASADA: return 'danger';
        case TASK_STATUS.EM_ANDAMENTO: return 'primary';
        case TASK_STATUS.CONCLUIDA: return 'success';
        case TASK_STATUS.PENDENTE: return 'secondary';
        default: return 'secondary';
    }
};

const KPIItemComponent = ({ title, value, unit, color, icon: Icon }) => (
    <Card className="h-100 kpi-card shadow-sm" style={{ border: `1px solid ${color}30` }}>
        <Card.Body className="p-3 d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center mb-2">
                <Icon size={20} style={{ color: color, marginRight: 8 }} />
                <h6 style={{ color: PRIMARY_COLOR, fontWeight: 700, margin: 0, fontSize: '0.8rem' }}>{title}</h6>
            </div>
            <h2 className="my-1" style={{ fontWeight: 800, color: PRIMARY_COLOR, fontSize: '1.8rem' }}>
                {value}<span style={{ fontSize: '0.5em', fontWeight: 500, color: '#6c757d' }}> {unit}</span>
            </h2>
        </Card.Body>
    </Card>
);

const TarefaSidebar = ({ isOpen, onClose, tarefa, onUpdateStatus }) => {
    
    const sidebarStyle = {
        position: 'fixed', top: 0, right: 0, width: '450px', height: '100%', 
        backgroundColor: 'white',
        boxShadow: isOpen ? '-6px 0 16px rgba(0, 0, 0, 0.3)' : 'none', 
        zIndex: 1050, 
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)', 
        transition: 'transform 0.4s ease-in-out', 
        overflowY: 'auto', 
    };

    const overlayStyle = {
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        opacity: isOpen ? 1 : 0, 
        pointerEvents: isOpen ? 'auto' : 'none', 
        zIndex: 1040,
        transition: 'opacity 0.4s ease-in-out', 
        cursor: 'pointer'
    };
    
    if (!tarefa) return <div style={overlayStyle} onClick={onClose} />;

    const IconComponent = IconMap[tarefa.icon] || FaTasks;
    const priorityColor = getPriorityColor(tarefa.priority);

    const handleComplete = () => {
        onUpdateStatus(tarefa.id, TASK_STATUS.CONCLUIDA);
        onClose();
    };

    return (
        <>
            <div style={overlayStyle} onClick={onClose} />
            
            <div style={sidebarStyle}>
                
                <div style={{ padding: '20px', background: PRIMARY_COLOR, color: 'white', position: 'sticky', top: 0, zIndex: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <h4 style={{ margin: 0, color: 'white' }}>
                            <IconComponent style={{ marginRight: '8px' }} /> Detalhes da Tarefa
                        </h4>
                        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: 'white' }}><FaTimes /></button>
                    </div>
                    <Badge bg="light" style={{ color: PRIMARY_COLOR }}>{tarefa.module}</Badge>
                </div>
                
                <div style={{ padding: '20px 20px 80px 20px' }}>

                    <h5 style={{ color: PRIMARY_COLOR, borderBottom: '1px solid #ddd', paddingBottom: 5, marginBottom: 15 }}>
                        {tarefa.title}
                    </h5>

                    <h6 style={{ fontWeight: 600, color: PRIMARY_COLOR }}>
                        <FaClipboardList style={{ marginRight: 5, color: '#0d6efd' }} /> Descrição:
                    </h6>
                    <p className="lead" style={{ fontSize: '1rem', marginBottom: 20 }}>{tarefa.details}</p>

                    <hr />

                    <div className="row g-3">
                        <div className="col-12">
                            <Card style={{ background: '#f8f9fa', borderLeft: `3px solid ${priorityColor}` }}>
                                <Card.Body className="p-3">
                                    <p className="mb-0 text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                        Prioridade
                                    </p>
                                    <strong style={{ color: priorityColor, fontSize: '1rem' }}>
                                        {tarefa.priority}
                                    </strong>
                                </Card.Body>
                            </Card>
                        </div>
                        <div className="col-6">
                            <Card style={{ background: '#f8f9fa', borderLeft: `3px solid #ffc107` }}>
                                <Card.Body className="p-3">
                                    <p className="mb-0 text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                        Prazo Final
                                    </p>
                                    <strong style={{ color: PRIMARY_COLOR, fontSize: '1rem' }}>
                                        {tarefa.due}
                                    </strong>
                                </Card.Body>
                            </Card>
                        </div>
                        <div className="col-6">
                            <Card style={{ background: '#f8f9fa', borderLeft: `3px solid #0d6efd` }}>
                                <Card.Body className="p-3">
                                    <p className="mb-0 text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                        Responsável
                                    </p>
                                    <strong style={{ color: PRIMARY_COLOR, fontSize: '1rem' }}>
                                        {tarefa.assignedTo}
                                    </strong>
                                </Card.Body>
                            </Card>
                        </div>
                    </div>
                </div>

                <div style={{ 
                    position: 'absolute', bottom: 0, left: 0, right: 0, 
                    padding: 15, background: 'white', borderTop: '1px solid #ddd',
                    boxShadow: '0 -2px 10px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <p className="text-muted small mt-2 mb-0" style={{ fontSize: '0.75rem', textAlign: 'center' }}>
                            Status: <Badge bg={getStatusBadgeVariant(tarefa.status)}>{tarefa.status}</Badge>
                        </p>

                        {tarefa.status !== TASK_STATUS.CONCLUIDA && (
                            <Button variant="primary" onClick={handleComplete} style={{ background: '#198754', borderColor: '#198754' }}>
                                <FaCheck /> Marcar como Concluída
                            </Button>
                        )}
                        {tarefa.status === TASK_STATUS.CONCLUIDA && (
                            <Button variant="outline-primary" onClick={onClose} style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}>
                                Fechar
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

const TaskItem = ({ tarefa, onViewDetails, onUpdateStatus, isCompleted = false }) => {
    const IconComponent = IconMap[tarefa.icon] || FaTasks;
    const priorityColor = getPriorityColor(tarefa.priority);

    return (
        <Card className="shadow-sm mb-3" style={{ 
            transition: 'all 0.3s', 
            borderLeft: `5px solid ${isCompleted ? '#198754' : priorityColor}`,
            cursor: 'pointer',
            opacity: isCompleted ? 0.6 : 1,
        }}>
            <Card.Body className="p-3 d-flex align-items-center justify-content-between">
                
                <div onClick={() => onViewDetails(tarefa)} style={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 15 }}>
                    <IconComponent size={20} style={{ color: isCompleted ? '#198754' : priorityColor, flexShrink: 0 }} />
                    <div>
                        <strong style={{ fontSize: '0.9rem', color: PRIMARY_COLOR }}>{tarefa.title}</strong>
                        <p className="mb-0 text-muted small" style={{ fontSize: '0.75rem' }}>
                            Módulo: {tarefa.module} | Prazo: {tarefa.due}
                        </p>
                    </div>
                </div>

                <div style={{ flexShrink: 0, marginLeft: 15 }}>
                    {isCompleted ? (
                        <Badge pill bg="success">Concluída</Badge>
                    ) : (
                        <Button 
                            variant="link" 
                            size="sm" 
                            onClick={(e) => { e.stopPropagation(); onUpdateStatus(tarefa.id, TASK_STATUS.CONCLUIDA); }}
                            style={{ color: '#198754', padding: 0 }}
                            title="Marcar como Concluída"
                        >
                            <FaCheck size={18} />
                        </Button>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
};

const TaskListCard = ({ title, icon: Icon, color, tasks, onViewDetails, onUpdateStatus }) => (
    <Card className="shadow-sm h-100" style={{ border: `1px solid ${color}40` }}>
        <Card.Header style={{ background: color, color: 'white' }}>
            <h5 className="mb-0" style={{ color: 'white' }}>
                <Icon style={{ marginRight: 8 }} /> {title} ({tasks.length})
            </h5>
        </Card.Header>
        <Card.Body style={{ padding: '15px', minHeight: 150 }}>
            {tasks.length === 0 ? (
                <div className="text-center py-4 text-muted small">
                    Nenhuma tarefa nesta categoria.
                </div>
            ) : (
                tasks.map(t => (
                    <TaskItem 
                        key={t.id} 
                        tarefa={t} 
                        onViewDetails={onViewDetails} 
                        onUpdateStatus={onUpdateStatus}
                        isCompleted={t.status === TASK_STATUS.CONCLUIDA}
                    />
                ))
            )}
        </Card.Body>
    </Card>
);


// =======================================================
// COMPONENTE PRINCIPAL DA PÁGINA: Tarefas
// =======================================================

const Tarefas = () => {
    // Usando o useAuth real (assumindo que ele está no escopo)
    // const { user, loading: authLoading } = useAuth();
    
    // USANDO O MOCK LOCAL para simplificar a demonstração da lógica do Role:
    const mockAuthUser = FAKE_USERS_CONTEXT['RESP_GERAL']; // Mude aqui para testar: 'RESP_VENDA', 'CLIENTE', etc.
    const userRole = mockAuthUser?.role || 'CLIENTE';

    // Inicializa o estado com base na ROLE do usuário
    const [tarefas, setTarefas] = useState(Array.isArray(MOCK_TAREFAS_BY_ROLE[userRole]) ? MOCK_TAREFAS_BY_ROLE[userRole] : []);
    const [selectedTarefa, setSelectedTarefa] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Processamento e Agrupamento das Tarefas
    const { 
        atrasadas, 
        emAndamento, 
        concluidas, 
        totalTarefas, 
        totalConcluidas,
        pendentes 
    } = useMemo(() => {
        const baseTarefas = Array.isArray(tarefas) ? tarefas : [];
        
        const atrasadas = baseTarefas.filter(t => t.status === TASK_STATUS.ATRASADA);
        const emAndamento = baseTarefas.filter(t => t.status === TASK_STATUS.EM_ANDAMENTO);
        const pendentes = baseTarefas.filter(t => t.status === TASK_STATUS.PENDENTE);
        const concluidas = baseTarefas.filter(t => t.status === TASK_STATUS.CONCLUIDA);
        
        const total = baseTarefas.length;
        
        return {
            atrasadas,
            emAndamento,
            pendentes,
            concluidas,
            totalTarefas: total,
            totalConcluidas: concluidas.length,
        };
    }, [tarefas]); 

    const handleViewDetails = useCallback((tarefa) => {
        setSelectedTarefa(tarefa);
        setIsSidebarOpen(true);
    }, []);

    const handleCloseSidebar = useCallback(() => {
        setIsSidebarOpen(false);
        // Pequeno delay para a transição
        setTimeout(() => setSelectedTarefa(null), 400); 
    }, []);

    const handleUpdateStatus = useCallback((id, newStatus) => {
        setTarefas(prev => {
            const safePrev = Array.isArray(prev) ? prev : [];
            return safePrev.map(t => t.id === id ? { ...t, status: newStatus } : t)
        });
    }, []);
    
    // if (authLoading) return <div className="p-4 text-center">Carregando autenticação...</div>;
    
    const taxaConclusao = totalTarefas > 0 ? ((totalConcluidas / totalTarefas) * 100).toFixed(1) : 0;
    
    return (
        <div className="container-fluid p-4" style={{ background: '#f9fafb', minHeight: '100vh' }}>
            <h1 className="mb-4" style={{ color: PRIMARY_COLOR }}>
                <FaClipboardCheck style={{ marginRight: 10 }} /> Painel de Ações ({userRole.replace(/_/g, ' ')})
            </h1>
            
            <hr />

            {/* Linha de KPIs de Performance */}
            <div className="row g-4 mb-5">
                <div className="col-md-3">
                    <KPIItemComponent 
                        title="Ações Críticas / Atrasadas" 
                        value={atrasadas.length} 
                        unit="" 
                        color={DANGER_COLOR} 
                        icon={FaFire}
                    />
                </div>
                <div className="col-md-3">
                    <KPIItemComponent 
                        title="Em Processo" 
                        value={emAndamento.length + pendentes.length} 
                        unit="tarefas" 
                        color={'#0d6efd'} 
                        icon={FaHourglassHalf}
                    />
                </div>
                <div className="col-md-3">
                    <KPIItemComponent 
                        title="Concluídas (Total)" 
                        value={totalConcluidas} 
                        unit="ações" 
                        color={'#198754'} 
                        icon={FaCheckCircle}
                    />
                </div>
                <div className="col-md-3">
                    <KPIItemComponent 
                        title="Taxa de Produtividade" 
                        value={taxaConclusao} 
                        unit="%" 
                        color={'#ffc107'} 
                        icon={FaArrowRight}
                    />
                </div>
            </div>
            
            {/* Linha Principal da Checklist (Colunas de Status) */}
            <div className="row g-4">
                
                {/* Coluna de Atrasadas/Críticas */}
                <div className="col-lg-4 d-flex">
                    <TaskListCard 
                        title="Ações Críticas / Atrasadas" 
                        icon={FaExclamationTriangle} 
                        color={DANGER_COLOR} 
                        tasks={atrasadas} 
                        onViewDetails={handleViewDetails} 
                        onUpdateStatus={handleUpdateStatus}
                    />
                </div>

                {/* Coluna de Em Andamento / Pendentes */}
                <div className="col-lg-4 d-flex">
                    <TaskListCard 
                        title="Próximos Passos (Em Andamento)" 
                        icon={FaTasks} 
                        color={'#0d6efd'} 
                        tasks={[...emAndamento, ...pendentes].sort((a, b) => a.due.localeCompare(b.due))}
                        onViewDetails={handleViewDetails} 
                        onUpdateStatus={handleUpdateStatus}
                    />
                </div>

                {/* Coluna de Concluídas */}
                <div className="col-lg-4 d-flex">
                    <TaskListCard 
                        title="Ações Concluídas" 
                        icon={FaCheckCircle} 
                        color={'#198754'} 
                        tasks={concluidas} 
                        onViewDetails={handleViewDetails} 
                        onUpdateStatus={handleUpdateStatus}
                    />
                </div>
            </div>

            {/* Sidebar de Detalhes da Tarefa */}
            <TarefaSidebar 
                isOpen={isSidebarOpen} 
                onClose={handleCloseSidebar} 
                tarefa={selectedTarefa} 
                onUpdateStatus={handleUpdateStatus}
            />
        </div>
    );
};

export default Tarefas;