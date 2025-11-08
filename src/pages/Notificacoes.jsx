// src/pages/Notificacoes.jsx

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Card, Badge, Button, Modal } from 'react-bootstrap';
import { 
    FaBell, FaExclamationTriangle, FaCalendarAlt, FaTruckMoving, FaPhone, FaTasks, 
    FaWrench, FaToolbox, FaDollarSign, FaCheckCircle, FaTrash, FaEye, FaLock, FaUsers,
    FaCheck, FaTimes, FaClipboardList, FaInfoCircle, FaArrowRight, FaMapMarkerAlt
} from 'react-icons/fa';
// IMPORTAÇÃO MANTIDA: import { MOCK_NOTIFICACOES_RULES } from '../data/mockNotificacoes'; 


// --- Configuração Mock de Autenticação (Adaptar ao seu projeto) ---
const FAKE_USERS_CONTEXT = {
    'RESP_GERAL': { id: 'user_resp_geral', role: 'RESP_GERAL', name: 'Ana Geral Silveira' },
    'CLIENTE': { id: 'user_client', role: 'CLIENTE', name: 'Empresa Alfa' },
    'RESP_VENDA': { id: 'user_resp_venda', role: 'RESP_VENDA', name: 'João Vendas' },
    'RESP_INSTALACAO': { id: 'user_resp_instal', role: 'RESP_INSTALACAO', name: 'Pedro Instalador' },
    'RESP_FABRICACAO': { id: 'user_resp_fab', role: 'RESP_FABRICACAO', name: 'Maria Salete Brandão' },
};
const mockAuthUser = FAKE_USERS_CONTEXT['RESP_GERAL']; 
const useAuth = () => ({ user: mockAuthUser, loading: false }); 
const PRIMARY_COLOR = '#041c44'; 
const DANGER_COLOR = '#dc3545';
// -------------------------------------------------------------------


// =======================================================
// MOCK DE NOTIFICAÇÕES (Contagem reduzida para melhor gestão visual)
// =======================================================

const generateBaseNotifications = (role, count) => {
    const notifications = [];
    const baseIcons = ['FaExclamationTriangle', 'FaCalendarAlt', 'FaTruckMoving', 'FaPhone', 'FaTasks', 'FaDollarSign', 'FaLock', 'FaCheck'];
    const baseCategories = ['Crítico', 'Urgente', 'Ação', 'Financeiro', 'Logística', 'Informação'];
    const baseColors = ['#dc3545', '#ffc107', '#0d6efd', '#198754', PRIMARY_COLOR];

    for (let i = 1; i <= count; i++) {
        const category = baseCategories[Math.floor(Math.random() * baseCategories.length)];
        const color = baseColors[Math.floor(Math.random() * baseColors.length)];

        notifications.push({
            id: `${role}_${i}`,
            title: `Aviso # ${i} - ${category} Pendente`,
            message: `Detalhe importante sobre ${category.toLowerCase()} que requer sua atenção imediata ou registro. Prazo: ${new Date(Date.now() + (i * 86400000)).toLocaleDateString('pt-BR')}.`,
            category: category,
            color: color,
            icon: baseIcons[Math.floor(Math.random() * baseIcons.length)],
            timestamp: new Date(Date.now() - (i * 3600000)).toLocaleString('pt-BR'), 
            contextualData: i % 3 === 0 ? {
                pedido_id: `OS-${Math.floor(Math.random() * 900) + 100}`,
                valor_fatura: category === 'Financeiro' ? `R$ ${i * 1000}` : 'N/A',
                local_obra: category === 'Logística' ? 'São Paulo - Centro' : 'N/A',
                link: '/detail/xyz'
            } : {},
        });
    }
    return notifications;
};

// Redefinindo contagens para um valor mais gerenciável
const MOCK_NOTIFICACOES_RULES_EXPANDED = {
    RESP_GERAL: generateBaseNotifications('RESP_GERAL', 10),
    CLIENTE: generateBaseNotifications('CLIENTE', 8),
    RESP_VENDA: generateBaseNotifications('RESP_VENDA', 12),
    RESP_INSTALACAO: generateBaseNotifications('RESP_INSTALACAO', 15),
    RESP_FABRICACAO: generateBaseNotifications('RESP_FABRICACAO', 9), 
};

const MOCK_NOTIFICACOES_RULES = MOCK_NOTIFICACOES_RULES_EXPANDED;


// Função auxiliar para mapear strings de ícone para componentes reais
const IconMap = {
    FaExclamationTriangle, FaCalendarAlt, FaTruckMoving, FaPhone, FaTasks, 
    FaWrench, FaToolbox, FaDollarSign, FaCheckCircle, FaLock, FaBell, FaUsers, FaCheck, FaMapMarkerAlt
};

// =======================================================
// COMPONENTES AUXILIARES (Sidebar, Item, Summary, ActionCard)
// =======================================================

const NotificationSidebar = ({ isOpen, onClose, notification, onArchive }) => {
    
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
    
    if (!notification) return <div style={overlayStyle} onClick={onClose} />;

    const IconComponent = IconMap[notification.icon] || FaBell;
    const isUrgent = notification.category === 'Crítico' || notification.category === 'Urgente';
    const hasContextualData = Object.keys(notification.contextualData || {}).length > 0;

    const handleArchiveAndClose = () => {
        onArchive(notification.id);
        onClose();
    };

    return (
        <>
            <div style={overlayStyle} onClick={onClose} />
            
            <div style={sidebarStyle}>
                
                <div style={{ padding: '20px', background: PRIMARY_COLOR, color: 'white', position: 'sticky', top: 0, zIndex: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <h4 style={{ margin: 0, color: 'white' }}>
                            <IconComponent style={{ marginRight: '8px' }} /> Detalhes da Notificação
                        </h4>
                        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: 'white' }}><FaTimes /></button>
                    </div>
                    <Badge bg={isUrgent ? 'warning' : 'info'}>{notification.category}</Badge>
                </div>
                
                <div style={{ padding: '20px 20px 80px 20px' }}>

                    <h5 style={{ color: PRIMARY_COLOR, borderBottom: '1px solid #ddd', paddingBottom: 5, marginBottom: 15 }}>
                        {notification.title}
                    </h5>

                    <h6 style={{ fontWeight: 600, color: PRIMARY_COLOR }}>
                        <FaInfoCircle style={{ marginRight: 5, color: '#0d6efd' }} /> Mensagem:
                    </h6>
                    <p className="lead" style={{ fontSize: '1rem', marginBottom: 20 }}>{notification.message}</p>

                    <hr />

                    {hasContextualData && (
                        <>
                            <h6 style={{ color: PRIMARY_COLOR, marginTop: 20, marginBottom: 15, fontWeight: 600 }}>
                                Dados da Operação:
                            </h6>
                            <div className="row g-3">
                                {Object.entries(notification.contextualData).map(([key, value]) => (
                                    <div key={key} className="col-12">
                                        <Card style={{ background: 'white', borderLeft: `3px solid ${notification.color}`, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                                            <Card.Body className="p-3">
                                                <p className="mb-0 text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                                    {key.replace(/_/g, ' ')}
                                                </p>
                                                <strong style={{ color: PRIMARY_COLOR, fontSize: '1rem' }}>
                                                    {value}
                                                </strong>
                                            </Card.Body>
                                        </Card>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div style={{ 
                    position: 'absolute', bottom: 0, left: 0, right: 0, 
                    padding: 15, background: 'white', borderTop: '1px solid #ddd',
                    boxShadow: '0 -2px 10px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Button variant="outline-secondary" size="sm" onClick={handleArchiveAndClose}>
                            <FaTrash /> Arquivar
                        </Button>
                        {notification.contextualData?.link && (
                            <Button variant="primary" style={{ background: DANGER_COLOR, borderColor: DANGER_COLOR }}>
                                <FaArrowRight /> Ir para o Pedido
                            </Button>
                        )}
                    </div>
                    <p className="text-muted small mt-2 mb-0" style={{ fontSize: '0.75rem', textAlign: 'center' }}>
                        Recebido em: {notification.timestamp}
                    </p>
                </div>
            </div>
        </>
    );
};

const NotificationItem = ({ notification, onMarkAsRead, onViewDetails }) => {
    const IconComponent = IconMap[notification.icon] || FaBell;
    const isUrgent = notification.category === 'Crítico' || notification.category === 'Urgente';
    
    return (
        <Card 
            className={`notification-item mb-3 shadow-sm`} 
            style={{ 
                transition: 'all 0.3s', 
                borderLeft: `5px solid ${notification.color}`,
                borderRadius: '8px',
                cursor: 'pointer' 
            }}
            onClick={() => onViewDetails(notification)} 
        >
            <Card.Body className="p-3 d-flex align-items-start">
                
                {/* Ícone e Cor de Destaque */}
                <div style={{ flexShrink: 0, marginRight: 15, paddingTop: 3 }}>
                    <IconComponent size={24} style={{ color: notification.color }} />
                </div>

                {/* Conteúdo da Notificação */}
                <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                        <strong style={{ fontSize: '0.95rem', color: isUrgent ? DANGER_COLOR : PRIMARY_COLOR }}>
                            {notification.title}
                        </strong>
                        <Badge bg={isUrgent ? 'danger' : (notification.category === 'Ação' ? 'warning' : 'info')} className="ms-3">
                            {notification.category}
                        </Badge>
                    </div>
                    
                    <p className="mb-2 text-muted small" style={{ fontSize: '0.85rem' }}>
                        {notification.message}
                    </p>
                    
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {notification.timestamp}
                    </small>
                </div>

                {/* Ações Visíveis */}
                <div className="d-flex flex-column align-items-end" style={{ flexShrink: 0, marginLeft: 15, gap: 5 }}>
                    <Button variant="link" size="sm" onClick={(e) => {e.stopPropagation(); onViewDetails(notification);}} style={{ color: '#0d6efd', padding: 0 }}>
                        <FaEye size={14} /> Detalhes
                    </Button>
                    <Button variant="link" size="sm" onClick={(e) => {e.stopPropagation(); onMarkAsRead(notification.id);}} style={{ color: '#6c757d', padding: 0 }}>
                        <FaTrash size={14} /> Arquivar
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

const PrioritySummaryCard = ({ notifications }) => {
    
    const counts = useMemo(() => {
        const priorityMap = { 'Crítico': 0, 'Urgente': 0, 'Ação': 0, 'Financeiro': 0, 'Informação': 0, 'Logística': 0 };
        notifications.forEach(n => {
            const cat = n.category;
            if (priorityMap.hasOwnProperty(cat)) {
                priorityMap[cat]++;
            } else {
                priorityMap['Informação']++;
            }
        });
        return priorityMap;
    }, [notifications]);

    const getColor = (category) => {
        switch (category) {
            case 'Crítico': case 'Urgente': return { bg: DANGER_COLOR, text: 'Críticos' };
            case 'Ação': return { bg: '#ffc107', text: 'Ações' };
            case 'Financeiro': return { bg: '#0d6efd', text: 'Financeiro' };
            case 'Logística': return { bg: '#888', text: 'Logística' };
            default: return { bg: '#198754', text: 'Geral' };
        }
    };

    const categories = Object.keys(counts).filter(k => counts[k] > 0);
    const totalCritical = counts['Crítico'] + counts['Urgente']; 

    return (
        <Card className="shadow-sm flex-grow-1" style={{ border: `1px solid ${PRIMARY_COLOR}30` }}>
            <Card.Body>
                <Card.Title style={{ color: PRIMARY_COLOR, fontSize: '1.2rem', display: 'flex', alignItems: 'center' }}>
                    <FaClipboardList style={{ marginRight: 8 }} /> Resumo de Prioridades
                </Card.Title>
                
                {/* KPI Único para Contagem Crítica */}
                <Card className="my-3 text-center" style={{ background: '#fde0e0', border: `1px solid ${DANGER_COLOR}60` }}>
                    <Card.Body className="p-3">
                        <h4 style={{ color: DANGER_COLOR, fontWeight: 700, margin: 0 }}>
                            {totalCritical}
                        </h4>
                        <p className="mb-0 small text-muted">Alertas Críticos / Urgentes</p>
                    </Card.Body>
                </Card>

                <div style={{ marginTop: 10, display: 'grid', gap: 10 }}>
                    {categories.length > 0 ? (
                        categories.map(key => {
                            const { bg } = getColor(key);
                            const total = counts[key];
                            
                            return (
                                <div key={key} style={{ 
                                    padding: 12, 
                                    background: `${bg}20`, 
                                    borderLeft: `4px solid ${bg}`, 
                                    borderRadius: 6, 
                                    display: 'flex', 
                                    justifyContent: 'space-between', 
                                    alignItems: 'center'
                                }}>
                                    <span style={{ fontWeight: 600, color: PRIMARY_COLOR }}>
                                        {key.replace(/_/g, ' ')}
                                    </span>
                                    
                                    <Badge pill style={{ background: bg, fontWeight: 700 }}>
                                        {total}
                                    </Badge>
                                </div>
                            );
                        })
                    ) : (
                        <div style={{ textAlign: 'center', color: '#198754' }}>
                            Nenhuma prioridade ativa.
                        </div>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
};

const getRoleSpecificActionCard = (role) => {
    switch (role) {
        case 'RESP_GERAL':
            return (
                <Card className="shadow-sm mt-4 flex-grow-1" style={{ border: '1px solid #4285f430' }}>
                    <Card.Body>
                        <Card.Title style={{ color: PRIMARY_COLOR, fontSize: '1.2rem', display: 'flex', alignItems: 'center' }}>
                            <FaUsers style={{ marginRight: 8, color: '#0d6efd' }} /> Gerenciamento de Crise
                        </Card.Title>
                        <p className="text-muted small">
                            O Churn Rate crítico exige que você inicie uma auditoria em Vendas e Suporte para mitigar o risco.
                        </p>
                        <Button variant="primary" style={{ background: DANGER_COLOR, borderColor: DANGER_COLOR, width: '100%', marginBottom: 10 }}>
                            <FaArrowRight /> Iniciar Plano de Mitigação
                        </Button>
                    </Card.Body>
                </Card>
            );
        case 'RESP_INSTALACAO':
            return (
                <Card className="shadow-sm mt-4 flex-grow-1" style={{ border: '1px solid #f4b40030' }}>
                    <Card.Body>
                        <Card.Title style={{ color: PRIMARY_COLOR, fontSize: '1.2rem', display: 'flex', alignItems: 'center' }}>
                            <FaTruckMoving style={{ marginRight: 8, color: '#f4b400' }} /> Ações de Logística
                        </Card.Title>
                        <p className="text-muted small">
                            Verifique a localização das peças importadas e coordene a equipe para a OS crítica #5001.
                        </p>
                        <Button variant="outline-primary" style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR, width: '100%', marginBottom: 10 }}>
                            <FaToolbox /> Ver Rastreamento de Peças
                        </Button>
                    </Card.Body>
                </Card>
            );
        case 'CLIENTE':
            return (
                <Card className="shadow-sm mt-4 flex-grow-1" style={{ border: '1px solid #0d6efd30' }}>
                    <Card.Body>
                        <Card.Title style={{ color: PRIMARY_COLOR, fontSize: '1.2rem', display: 'flex', alignItems: 'center' }}>
                            <FaDollarSign style={{ marginRight: 8, color: '#0d6efd' }} /> Ações Financeiras
                        </Card.Title>
                        <p className="text-muted small">
                            Gerencie faturas pendentes e acompanhe o progresso de pagamento para evitar atrasos.
                        </p>
                        <Button variant="primary" style={{ background: PRIMARY_COLOR, borderColor: PRIMARY_COLOR, width: '100%', marginBottom: 10 }}>
                            <FaArrowRight /> Acessar Faturas
                        </Button>
                    </Card.Body>
                </Card>
            );
        default:
            return null;
    }
};


// =======================================================
// COMPONENTE PRINCIPAL (EXPORTADO)
// =======================================================

export default function Notificacoes() {
    const { user, loading } = useAuth();
    
    const userRole = user?.role || 'CLIENTE';

    // Estado para o sidebar de detalhes
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedNotification, setSelectedNotification] = useState(null);

    // CORREÇÃO 1: Usuários Online Fixo e removendo Math.random()
    // Usamos useMemo para garantir que o valor seja calculado apenas no primeiro render.
    // Defino um valor fixo apenas para evitar que useMemo calcule o Math.random() novamente.
    const activeUsers = useMemo(() => 44, []); // Valor fixo baseado na sua imagem

    const initialNotifications = useMemo(() => {
        return MOCK_NOTIFICACOES_RULES[userRole] || [];
    }, [userRole]);

    const [notifications, setNotifications] = useState(initialNotifications);
    
    useEffect(() => {
        setNotifications(initialNotifications);
    }, [userRole, initialNotifications]);


    const handleMarkAsRead = useCallback((id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
        if (selectedNotification && selectedNotification.id === id) {
             setIsSidebarOpen(false);
             setSelectedNotification(null);
        }
    }, [selectedNotification]);

    const handleViewDetails = useCallback((notification) => {
        setSelectedNotification(notification);
        setIsSidebarOpen(true);
    }, []);

    const handleCloseSidebar = useCallback(() => {
        setIsSidebarOpen(false);
        setTimeout(() => setSelectedNotification(null), 400); 
    }, []);


    if (loading) {
        return <div style={{ padding: 20 }}>Carregando dados...</div>;
    }
    
    if (!user) {
        return <div style={{ padding: 40, textAlign: 'center', color: DANGER_COLOR }}>Você precisa estar logado para ver notificações.</div>;
    }

    const unreadCount = notifications.length;

    return (
        <div style={{ display: "flex", justifyContent: "center", padding: "40px 16px", background: "#f9fafb", minHeight: "100vh" }}>
            <div style={{ width: "100%", maxWidth: 1200 }}>
                
                <h2 style={{ color: PRIMARY_COLOR, fontWeight: 700, marginBottom: 30 }}>
                    <FaBell style={{ marginRight: 10 }} /> Central de Notificações
                </h2>

                <div className="row g-4">
                    {/* COLUNA 1: Lista Principal de Notificações (Ocupa 8/12) */}
                    <div className="col-lg-8 d-flex flex-column">
                        <Card className="mb-4 shadow-sm" style={{ border: `1px solid ${PRIMARY_COLOR}30` }}>
                            <Card.Body className="d-flex justify-content-between align-items-center p-3">
                                <div>
                                    <h5 className="mb-0" style={{ color: PRIMARY_COLOR }}>
                                        Notificações Ativas
                                    </h5>
                                    <p className="mb-0 text-muted small">
                                        {user.name} - {userRole.replace(/_/g, ' ')}
                                    </p>
                                </div>
                                <div className="text-end">
                                    <Badge bg={unreadCount > 0 ? 'danger' : 'success'} className="fs-6 me-2">
                                        {unreadCount} Novas
                                    </Badge>
                                    <Button 
                                        variant="outline-secondary" 
                                        size="sm" 
                                        onClick={() => setNotifications([])}
                                        disabled={unreadCount === 0}
                                        style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}
                                    >
                                        <FaTrash /> Limpar Todas
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>
                        
                        <div className="notification-list flex-grow-1">
                            {notifications.length > 0 ? (
                                notifications.map(n => (
                                    <NotificationItem
                                        key={n.id}
                                        notification={n}
                                        onMarkAsRead={handleMarkAsRead}
                                        onViewDetails={handleViewDetails}
                                    />
                                ))
                            ) : (
                                <Card className="text-center py-5 text-muted shadow-sm flex-grow-1" style={{ border: `1px solid #19875430` }}>
                                    <FaCheckCircle size={30} style={{ color: '#198754', margin: '0 auto 10px' }} />
                                    <p className="mb-0">Caixa de entrada limpa! Mantenha o bom trabalho.</p>
                                </Card>
                            )}
                        </div>
                    </div>

                    {/* COLUNA 2: Resumo de Prioridades e KPIs Adicionais (Ocupa 4/12) */}
                    {/* CORREÇÃO 2: Removendo flex-column para evitar que as cartas estiquem verticalmente */}
                    <div className="col-lg-4 g-4"> 
                        <PrioritySummaryCard notifications={notifications} />
                        
                        {/* Cartão de Ação Rápida Específico para a Role */}
                        {getRoleSpecificActionCard(userRole)}

                        {/* KPI Adicional 1: Contagem de Usuários Ativos (MOCK) */}
                        {/* CORREÇÃO 3: Removendo flex-grow-1 e adicionando mt-4 para espaçamento */}
                        <Card className="mt-4 shadow-sm" style={{ border: '1px solid #0d6efd30' }}> 
                            <Card.Body>
                                <Card.Title style={{ color: PRIMARY_COLOR, fontSize: '1.2rem', display: 'flex', alignItems: 'center' }}>
                                    <FaUsers style={{ marginRight: 8, color: '#0d6efd' }} /> Usuários Online
                                </Card.Title>
                                <h2 style={{ color: PRIMARY_COLOR, fontWeight: 700, fontSize: '2.5rem' }}>
                                    {activeUsers}<span className="text-muted" style={{ fontSize: '0.5em', fontWeight: 500 }}> ativos</span>
                                </h2>
                                <p className="text-muted small">
                                    Total de membros de Campo e Logística ativos na região.
                                </p>
                            </Card.Body>
                        </Card>
                        
                        {/* KPI Adicional 2: Tarefas Pendentes (MOCK) */}
                        {/* CORREÇÃO 4: O valor reflete a contagem real de NOTIFICAÇÕES ativas (unreadCount) */}
                        <Card className="mt-4 shadow-sm" style={{ border: '1px solid #ffc10730' }}>
                            <Card.Body>
                                <Card.Title style={{ color: PRIMARY_COLOR, fontSize: '1.2rem', display: 'flex', alignItems: 'center' }}>
                                    <FaTasks style={{ marginRight: 8, color: '#f4b400' }} /> Tarefas Pendentes
                                </Card.Title>
                                <h2 style={{ color: PRIMARY_COLOR, fontWeight: 700, fontSize: '2.5rem' }}>
                                    {unreadCount}<span className="text-muted" style={{ fontSize: '0.5em', fontWeight: 500 }}> itens</span>
                                </h2>
                                <p className="text-muted small">
                                    Tarefas de follow-up ou documentação pendentes na sua área.
                                </p>
                            </Card.Body>
                        </Card>
                    </div>
                </div>

            </div>
            
            {/* Sidebar de Detalhes da Notificação */}
            <NotificationSidebar
                isOpen={isSidebarOpen}
                onClose={handleCloseSidebar}
                notification={selectedNotification}
                onArchive={handleMarkAsRead}
            />
        </div>
    );
}