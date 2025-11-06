import React from "react";
import { FaCheckCircle, FaClock, FaTools, FaCommentAlt, FaTags } from "react-icons/fa";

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
    // Formato: DD/MM/AAAA, HH:MM:SS
    // Usamos toLocaleString() para compatibilidade com a versão antiga (caso necessário), 
    // mas o ideal é usar o formato idêntico ao da imagem (DD/MM/AAAA, HH:MM:SS)
    return d.toLocaleDateString('pt-BR') + ', ' + d.toLocaleTimeString('pt-BR');
  } catch (e) {
    return iso;
  }
};

const pickIcon = (action) => {
    const a = (action || "").toLowerCase();
    if (a.includes("concl") || a.includes("conclu"))
      return <FaCheckCircle className="timeline-icon success" />;
    if (a.includes("agend") || a.includes("program"))
      return <FaClock className="timeline-icon info" />;
    if (a.includes("aprov") || a.includes("contrato")) // Adicionado FaTags
      return <FaTags className="timeline-icon success" />; 
    if (a.includes("instal") || a.includes("execu") || a.includes("trânsito") || a.includes("visita") || a.includes("técn"))
      return <FaTools className="timeline-icon warning" />;
    return <FaCommentAlt className="timeline-icon muted" />;
};

// O OrderHistory agora usa a desestruturação e um valor padrão para currentStatus
const OrderHistory = ({ history = [], currentStatus = null }) => {

    // --- LÓGICA DE FALLBACK (Prioriza a versão linear se não há status para agrupar) ---
    const activeIdx = ETAPAS_MAP.indexOf(currentStatus);
    // isLinearMode é verdadeiro se currentStatus é null OU se o status não está mapeado
    const isLinearMode = !currentStatus || activeIdx === -1;

    if (isLinearMode) {
        // RETORNA O COMPONENTE ORIGINAL LINEAR (Para Instalacao.jsx e outros)
        if (!history || history.length === 0) {
            return (
                <div className="history-body muted-note">
                    Sem histórico para esta ordem.
                </div>
            );
        }

        return (
            <div className="history-body">
                <div className="timeline">
                    {history.map((h, idx) => (
                        <div
                            key={h.id}
                            className={`history-row ${
                                idx === history.length - 1 ? "last" : ""
                            }`}
                        >
                            <div className="timeline-marker">{pickIcon(h.action)}</div>
                            <div className="history-content">
                                <div className="history-meta">
                                    <div className="time">{formatDate(h.timestamp)}</div>
                                    <div className="author">{h.author}</div>
                                </div>
                                <div className="history-card">
                                    <div className="history-title">
                                        {h.action}{" "}
                                        {h.meta && <span className="muted-note">— {h.meta}</span>}
                                    </div>
                                    <div className="details">{h.details}</div>
                                    {h.attachments && h.attachments.length > 0 && (
                                        <div className="history-attachments">
                                            <strong>Anexos:</strong>
                                            <ul>
                                                {h.attachments.map((a, i) => (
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
                    ))}
                </div>
            </div>
        );
    }
    // --- FIM DA LÓGICA DE FALLBACK ---


    // --- LÓGICA DE AGRUPAMENTO POR ETAPA (Para Rastreamento.jsx) ---

    const completedSteps = ETAPAS_MAP.slice(0, activeIdx + 1);

    const groupedHistory = history
        .filter(h => h.step && h.step <= (activeIdx + 1)) 
        .reduce((acc, log) => {
            const stepName = ETAPAS_MAP[log.step - 1];
            if (!acc[stepName]) {
                acc[stepName] = [];
            }
            acc[stepName].push(log);
            return acc;
        }, {});
    
    const orderedStepNames = completedSteps.filter(name => groupedHistory[name]);

    if (orderedStepNames.length === 0) {
        return (
            <div className="history-body muted-note">
                Sem histórico de logs detalhado para as etapas concluídas.
            </div>
        );
    }

  return (
    <div className="history-body">
      <div className="timeline">
            {orderedStepNames.map((stepName, stepIndex) => {
                const stepNumber = stepIndex + 1;
                // Ordena os logs de forma crescente pelo timestamp dentro da etapa
                const logs = groupedHistory[stepName].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

                return (
                    <React.Fragment key={stepName}>
                        {/* Título da Etapa com Estilos Ajustados */}
                        <h4 style={{ 
                            borderBottom: '1px solid #ddd', 
                            paddingBottom: 5, 
                            paddingTop: 10,
                            marginBottom: 15,
                            color: '#041c44',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            fontWeight: '650', 
                            fontSize: '1.1em',
                        }}>
                            {/* Bolinha Verde com Tamanho Menor */}
                            <span style={{ 
                                display: 'inline-block', 
                                background: '#0f9d58', // Cor Verde de Destaque da Timeline
                                color: 'white', 
                                borderRadius: '50%', 
                                width: '22px', 
                                height: '22px', 
                                textAlign: 'center', 
                                fontSize: '0.8em', 
                                lineHeight: '22px',
                                fontWeight: 'bold'
                            }}>
                                {stepNumber}
                            </span>
                            Etapa {stepNumber}: {stepName}
                        </h4>
                        
                        {/* Logs dentro desta etapa */}
                        {logs.map((h, idx) => (
                            <div
                                key={h.id}
                                className={`history-row ${
                                    (stepName === orderedStepNames[orderedStepNames.length - 1] && idx === logs.length - 1) ? "last" : ""
                                }`}
                            >
                                <div className="timeline-marker">{pickIcon(h.action)}</div>
                                <div className="history-content">
                                    <div className="history-meta">
                                        <div className="time">{formatDate(h.timestamp)}</div>
                                        <div className="author">{h.author}</div>
                                    </div>
                                    <div className="history-card">
                                        <div className="history-title">
                                            {h.action}{" "}
                                            {h.meta && <span className="muted-note">— {h.meta}</span>}
                                        </div>
                                        <div className="details">{h.details}</div>
                                        {h.attachments && h.attachments.length > 0 && (
                                            <div className="history-attachments">
                                                <strong>Anexos:</strong>
                                                <ul>
                                                    {h.attachments.map((a, i) => (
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
                        ))}
                    </React.Fragment>
                );
            })}
      </div>
    </div>
  );
};

export default OrderHistory;