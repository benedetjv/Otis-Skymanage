// src/components/OrderHistory.jsx

import React, { useState } from "react";
// Adicionado FaReply, FaClipboardCheck (Avaliar)
import { FaCheckCircle, FaClock, FaTools, FaCommentAlt, FaTags, FaReply, FaClipboardCheck, FaExclamationTriangle, FaBan, FaUserCircle, FaCheck } from "react-icons/fa";

const ETAPAS_MAP = [
  "Proposta", // 1
  "Aprovação", // 2
  "Execução", // 3
  "Awarding", // 4
  "Programação do Serviço", // 5
  "Conclusão", // 6
  "Feedback", // 7
];

const formatDate = (iso) => {
  try {
    const d = new Date(iso);

    return d.toLocaleDateString('pt-BR') + ', ' + d.toLocaleTimeString('pt-BR');
  } catch (e) {
    return iso;
  }
};

// Lógica de ícones ajustada para incluir ALERTA e COMENTÁRIO/RESPOSTA
const pickIcon = (action) => {
    const a = (action || "").toLowerCase();
    if (a.includes("alerta") || a.includes("critico"))
      return <FaExclamationTriangle className="timeline-icon critical" style={{ color: '#db4437' }} />;
    if (a.includes("comentário") || a.includes("resposta")) 
      return <FaCommentAlt className="timeline-icon comment" style={{ color: '#4285f4' }} />;
    if (a.includes("conclu"))
      return <FaCheckCircle className="timeline-icon success" style={{ color: '#0f9d58' }} />;
    if (a.includes("pendente")) // Novo estado
       return <FaBan className="timeline-icon pending" style={{ color: '#f4b400' }} />;
    if (a.includes("agend") || a.includes("program"))
      return <FaClock className="timeline-icon info" style={{ color: '#4285f4' }} />;
    if (a.includes("aprov") || a.includes("contrato") || a.includes("award") || a.includes("avaliação")) 
      return <FaTags className="timeline-icon success" style={{ color: '#0f9d58' }} />; 
    if (a.includes("instal") || a.includes("execu") || a.includes("trânsito") || a.includes("visita") || a.includes("técn"))
      return <FaTools className="timeline-icon warning" style={{ color: '#f4b400' }} />;
    return <FaCommentAlt className="timeline-icon muted" style={{ color: '#6b7280' }} />;
};

// MOCK TEMPORÁRIO para que EntryActions funcione sem importar user/useAuth aqui
const useAuth = () => ({ user: { role: 'RESP_GERAL', name: 'Ana Geral Silveira' } });

// Componente auxiliar: Tag de Status para Avaliação
const StatusTag = ({ status }) => {
    let color, bgColor, icon;
    switch (status) {
        case 'CONCLUIDO':
            color = '#0f9d58'; bgColor = '#e6ffe9'; icon = <FaCheck style={{ marginRight: 5 }} />; break;
        case 'PENDENTE':
            color = '#f4b400'; bgColor = '#fffbe6'; icon = <FaClock style={{ marginRight: 5 }} />; break;
        case 'CRITICO':
            color = '#db4437'; bgColor = '#fde0e0'; icon = <FaExclamationTriangle style={{ marginRight: 5 }} />; break;
        default:
            return null;
    }
    return (
        <span style={{
            fontSize: '0.75em',
            fontWeight: 'bold',
            padding: '2px 8px',
            borderRadius: '12px',
            backgroundColor: bgColor,
            color: color,
            marginLeft: '10px',
            border: `1px solid ${color}`,
            textTransform: 'uppercase',
            display: 'inline-flex',
            alignItems: 'center'
        }}>
            {icon} {status}
        </span>
    );
};

// Componente: Botões de Ação ao Passar o Mouse (Reply e Avaliação)
const EntryActions = ({ entry, onAction }) => {
    const { user } = useAuth();
    // 🔒 RESTRICÃO: Apenas RESP_GERAL pode ver as ações
    const isRESP_GERAL = user && user.role === 'RESP_GERAL';

    if (!isRESP_GERAL) return null; // Não renderiza nada se não for o administrador

    // Usa actionLabel para verificar o tipo de log
    const isComment = entry.actionLabel && (entry.actionLabel.includes("Comentário") || entry.actionLabel.includes("Resposta"));
    const isEvaluation = entry.actionLabel && entry.actionLabel.includes("AVALIAÇÃO");

    // Ações de Avaliação (visível apenas para ADMIN)
    const renderAdminActions = () => (
        <>
            <button title="Avaliar: Concluído" onClick={() => onAction('concluido', entry)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0f9d58' }}>
                <FaCheckCircle size={14} />
            </button>
            <button title="Avaliar: Pendente" onClick={() => onAction('pendente', entry)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f4b400' }}>
                <FaClipboardCheck size={14} />
            </button>
            <button title="Avaliar: Crítico" onClick={() => onAction('critico', entry)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#db4437' }}>
                <FaExclamationTriangle size={14} />
            </button>
        </>
    );

    return (
        <div 
            style={{ 
                position: 'absolute', right: 5, top: 5, 
                backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                border: '1px solid #ddd', 
                borderRadius: 4, 
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)', 
                display: 'flex', 
                gap: 5, 
                padding: '3px 8px', 
                zIndex: 10,
                opacity: entry.isAlert ? 0.7 : 1,
            }}
        >
            {/* 1. Responder */}
            {(!isEvaluation) && (
                <button title="Responder" onClick={() => onAction('reply', entry)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4285f4' }}>
                    <FaReply size={14} />
                </button>
            )}
            
            {/* 2. Ações de Avaliação */}
            {!isComment && !isEvaluation && renderAdminActions()}
            
        </div>
    );
};

// COMPONENTE OrderHistory REESCRITO
const OrderHistory = ({ history = [], currentStatus = null, onEntryAction }) => {
    
    // Estado para controlar qual item está sendo sobrevoado (hover)
    const [hoveredEntryId, setHoveredEntryId] = useState(null);

    const activeIdx = ETAPAS_MAP.indexOf(currentStatus);
    
    // Função para renderizar um LOG (item do histórico)
    const renderLog = (log) => {
        // Usa actionLabel para determinar o tipo de log corretamente
        const isCommentOrAlert = log.actionLabel && (log.actionLabel.includes("Comentário") || log.actionLabel.includes("Resposta") || log.isAlert || log.actionLabel.includes("AVALIAÇÃO"));

        return (
            <div
                key={log.id}
                className="history-row"
                style={{ 
                    marginLeft: log.replyTo ? '30px' : '0px', 
                    borderLeft: log.replyTo ? '3px dotted #ccc' : 'none',
                    paddingLeft: log.replyTo ? '15px' : '0px',
                    position: 'relative', 
                }}
                onMouseEnter={() => setHoveredEntryId(log.id)}
                onMouseLeave={() => setHoveredEntryId(null)}
            >
                {/* Usa a action ou actionLabel para escolher o ícone */}
                <div className="timeline-marker" style={{ top: '25px' }}>{pickIcon(log.actionLabel || log.action)}</div>
                <div className="history-content">
                    <div className="history-meta" style={{ 
                         color: log.isAlert ? '#db4437' : '#6b7280',
                        display: 'flex', 
                        alignItems: 'center',
                    }}>
                        <div className="time">{formatDate(log.timestamp)}</div>
                        <div className="author" style={{ fontWeight: 600, marginLeft: '10px' }}>
                            <FaUserCircle size={12} style={{ marginRight: 5, verticalAlign: 'middle' }} />{log.author}
                        </div>
                        
                        {/* NOVO: Tag de Status (Concluído/Pendente/Crítico) */}
                        {log.statusTag && <StatusTag status={log.statusTag} />}
                        
                    </div>
                    <div className={`history-card`} style={{ 
                        position: 'relative', 
                        background: log.isAlert ? '#fceaea' : (isCommentOrAlert ? '#f0f8ff' : 'white'), 
                        border: log.isAlert ? '1px solid #db4437' : (isCommentOrAlert ? '1px solid #cce5ff' : '1px solid #e5e7eb'),
                        padding: '12px',
                        marginTop: '5px'
                    }}>
                        {/* Ações só aparecem no hover */}
                        {hoveredEntryId === log.id && onEntryAction && (
                            <EntryActions entry={log} onAction={onEntryAction} />
                        )}
                        <div className="history-title" style={{ 
                            fontWeight: 700, 
                            color: log.isAlert ? '#db4437' : '#041c44',
                            borderLeft: log.replyTo ? '4px solid #4285f4' : 'none',
                            paddingLeft: log.replyTo ? '10px' : '0'
                        }}>
                             {log.actionLabel || log.action}
                        </div>
                        <div className="details" style={{ fontSize: '0.9em', marginTop: 5 }}>
                            {log.details}
                        </div>
                        {log.attachments && log.attachments.length > 0 && (
                             <div className="history-attachments">
                                <strong>Anexos:</strong>
                                <ul>
                                    {log.attachments.map((a, i) => (
                                        <li key={i}>
                                            <a href={a.url} target="_blank" rel="noreferrer">
                                                {a.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>   
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }


    if (!history || history.length === 0) {
        return (
            <div style={{padding: 10, color: '#6b7280', fontStyle: 'italic'}}>
                Sem histórico para esta ordem.
            </div>
        );
    }
    
    // Filtra e ordena o histórico para a exibição no modal
    const logs = history.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    return (
        <div className="history-body">
            <div className="timeline">
                {logs.map(log => renderLog(log))}
            </div>
        </div>
    );
};

export default OrderHistory;