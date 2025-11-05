import React, { useState, useRef, useEffect } from "react";
import { FaShieldAlt, FaStar, FaCommentAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";
import OrderHistory from "../components/OrderHistory";

// ====================================================================
// FUNÇÕES DE PERSISTÊNCIA (LOCAL STORAGE)
// ====================================================================

const STORAGE_KEY_PREVENTIVA = 'feedback_preventiva'; // Chave específica para Preventiva

const loadFeedbackHistory = (key) => {
  try {
    const history = localStorage.getItem(key);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error("Erro ao carregar histórico de feedback:", error);
    return [];
  }
};

const saveFeedbackToHistory = (key, newFeedback) => {
  const history = loadFeedbackHistory(key);
  const timestampedFeedback = { ...newFeedback, date: new Date().toISOString() };
  history.unshift(timestampedFeedback); // Adiciona ao início (mais recente primeiro)
  try {
    localStorage.setItem(key, JSON.stringify(history));
    return history;
  } catch (error) {
    console.error("Erro ao salvar histórico de feedback:", error);
    return history;
  }
};

// Função para atualizar o score HRD após o feedback
// Função para atualizar o score HRD após o feedback
const updateHrdScore = (employeeName, rating, message, type) => { // Adicionar 'message' e 'type'
    try {
        const usersDetails = JSON.parse(localStorage.getItem('USER_DETAILS_STORAGE_KEY') || '{}');
        let userToUpdateId = null;

        // 1. Encontra o ID do usuário pelo nome
        for (const id in usersDetails) {
            // Remove o (a) do cargo para encontrar o nome completo correto (Ex: Supervisor(a) Ana -> Ana Silveira)
            const employeeLastName = employeeName.replace(/\(a\)/g, '').trim().split(' ').slice(-1)[0];
            if (usersDetails[id].nome.includes(employeeLastName)) {
                userToUpdateId = id;
                break;
            }
        }

        if (userToUpdateId) {
            let currentScore = usersDetails[userToUpdateId].performance.hrdScore || 85;
            
            // Lógica de ajuste de score (mesma lógica usada no Usuarios.jsx):
            let adjustment = 0;
            if (rating === 5) adjustment = 2;
            else if (rating === 4) adjustment = 1;
            else if (rating === 2) adjustment = -1;
            else if (rating === 1) adjustment = -3;

            const newScore = Math.min(99, Math.max(70, currentScore + adjustment));

            // 2. Atualiza o score
            usersDetails[userToUpdateId].performance.hrdScore = newScore;
            
            // 3. Salva o último feedback na aba HRD (para exibição)
            usersDetails[userToUpdateId].performance.lastFeedback = { 
                rating, 
                message: message, // Usar a mensagem completa
                type: type, // Tipo de ordem (Corretiva, Preventiva, Instalação)
                date: new Date().toISOString() 
            };
            
            // 4. Salva as alterações
            localStorage.setItem('USER_DETAILS_STORAGE_KEY', JSON.stringify(usersDetails));

            // 5. Dispara um evento global para notificar Usuarios.jsx
            window.dispatchEvent(new CustomEvent('hrdScoreUpdated', { detail: { userId: userToUpdateId } }));
        }
    } catch (error) {
        console.error("Erro ao atualizar HRD Score:", error);
    }
};

// ====================================================================
// COMPONENTES AUXILIARES
// ====================================================================

// Lista de nomes de funcionários para o select (AJUSTE DE GÊNERO)
const nomesFuncionariosPreventiva = [
  "Coordenador(a) Luiz", // Coordenador
  "Técnico(a) Felipe",
  "Técnico(a) Clara",
  "Supervisor(a) Pedro",
  "Técnico(a) André",
];

// Componente auxiliar para a seção retrátil com transição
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


// Componente para a seção de Feedback
const FeedbackSection = ({ onSendFeedback, employeeList }) => {
  const [rating, setRating] = useState(0); 
  const [message, setMessage] = useState(""); 
  const [employee, setEmployee] = useState(""); 
  const maxChars = 500;
  const remainingChars = maxChars - message.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0 || message.trim() === "" || employee === "") {
      alert("Por favor, preencha todos os campos de feedback (estrela, mensagem e funcionário).");
      return;
    }
    onSendFeedback({ rating, message, employee });
    setRating(0);
    setMessage("");
    setEmployee("");
  };

  return (
    <div style={{ padding: 0, marginTop: 10, marginBottom: 15}}>
      <form onSubmit={handleSubmit} style={{padding: 0}}>
        {/* Classificação por Estrelas */}
        <div style={{ marginBottom: 15 }}>
          <label style={{ display: "block", marginBottom: 5, fontWeight: "bold", color: "#333" }}>
            Classificação:
          </label>
          <div>
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                size={24}
                color={star <= rating ? "#ffc107" : "#ccc"} 
                onClick={() => setRating(star)}
                style={{ cursor: "pointer", marginRight: 5, transition: "color 0.2s" }}
              />
            ))}
          </div>
        </div>

        {/* Mensagem de Feedback */}
        <div style={{ marginBottom: 15 }}>
          <label style={{ display: "block", marginBottom: 5, fontWeight: "bold", color: "#333" }}>
            Mensagem (Max. 500 caracteres):
          </label>
          <textarea
            value={message}
            onChange={(e) => {
              const text = e.target.value;
              setMessage(text.slice(0, maxChars));
            }}
            maxLength={maxChars} 
            rows={4}
            style={{
              width: "100%", padding: 10, borderRadius: 6, 
              border: "1px solid #d1d5db", resize: "none",
            }}
            placeholder="Deixe seu comentário sobre o serviço prestado..."
          />
          <small style={{ color: remainingChars < 50 ? 'red' : '#6c757d', display: "block", textAlign: "right" }}>
            {remainingChars} caracteres restantes
          </small>
        </div>

        {/* Nomeação do Funcionário */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", marginBottom: 5, fontWeight: "bold", color: "#333" }}>
            Funcionário de destaque:
          </label>
          <select
            value={employee}
            onChange={(e) => setEmployee(e.target.value)}
            style={{ 
              width: "100%", padding: 10, borderRadius: 6, 
              border: "1px solid #d1d5db", background: "white" 
            }}
          >
            <option value="">Selecione um funcionário</option>
            {employeeList.map((nome) => (
              <option key={nome} value={nome}>
                {nome}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          style={{
            background: "#041c44", color: "white", padding: "8px 16px",
            borderRadius: 6, border: "none", cursor: "pointer", fontWeight: "bold",
          }}
        >
          Enviar Feedback
        </button>
      </form>
      
    </div>
  );
};

// Componente para exibir o histórico de feedbacks
const FeedbackHistoryDisplay = ({ history, isHistoryOpen, setIsHistoryOpen }) => {
    return (
        <div
            style={{
                marginTop: 20, padding: 16, border: "1px solid #d1d5db",
                borderRadius: 8, background: "#f9fafb", cursor: 'pointer',
                transition: 'border-color 0.2s ease',
            }}
        >
            <div
                onClick={() => setIsHistoryOpen(!isHistoryOpen)}
                style={{
                    display: "flex", justifyContent: "space-between",
                    alignItems: "center", fontWeight: 'bold', color: '#041c44'
                }}
            >
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    Histórico de Feedbacks
                </span>
                {isHistoryOpen ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
            </div>

            <CollapsibleContent isOpen={isHistoryOpen}>
                <div style={{ marginTop: 20, paddingTop: 10 }}>
                    {history.length === 0 ? (
                        <p style={{ color: '#999', fontStyle: 'italic', paddingLeft: 10 }}>Nenhum feedback registrado ainda.</p>
                    ) : (
                        history.map((item, index) => (
                            <div
                                key={index}
                                style={{
                                    marginBottom: 15, padding: 10, background: '#e9eef6', borderRadius: 6,
                                    borderLeft: `4px solid ${item.rating === 1 ? '#dc3545' : (item.rating >= 4 ? '#28a745' : '#ffc107')}`
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9em', color: '#666' }}>
                                    <span>{new Date(item.date).toLocaleDateString()} - {new Date(item.date).toLocaleTimeString()}</span>
                                    <span>{'⭐'.repeat(item.rating)} | Funcionário Elogiado: {item.employee}</span>
                                </div>
                                <p style={{ margin: '5px 0 0 0', fontWeight: 500, color: item.rating === 1 ? '#dc3545' : '#333' }}>
                                    "{item.message}"
                                </p>
                            </div>
                        ))
                    )}
                </div>
            </CollapsibleContent>
        </div>
    );
};


// ====================================================================
// COMPONENTE PRINCIPAL PREVENTIVA.JSX
// ====================================================================
const Preventiva = () => {
  const ordensIniciais = [
    {
      id: 1,
      cliente: "Shopping Morumbi",
      elevador: "ELEV-501",
      status: "Agendada",
      data: "2025-09-05",
      history: [
        {
          id: "p1",
          timestamp: "2025-09-01T10:00:00Z",
          author: "Coordenador Luiz",
          action: "Agendada",
          details: "Agendada manutenção preventiva semestrais.",
        },
        {
          id: "p3",
          timestamp: "2025-09-04T08:30:00Z",
          author: "Técnico Felipe",
          action: "Inspeção",
          details:
            "Inspeção visual: cabos, freio e iluminação verificados. Sem não-conformidades.",
        },
        {
          id: "p4",
          timestamp: "2025-09-04T09:45:00Z",
          author: "Técnico Felipe",
          action: "Lubrificação",
          details: "Lubrificação realizada em guias e polias.",
          attachments: [{ name: "relatorio-lubrificacao.pdf", url: "#" }],
        },
        {
          id: "p5",
          timestamp: "2025-09-04T11:10:00Z",
          author: "Coordenador Luiz",
          action: "Validação",
          details:
            "Checklist validado. Próxima manutenção prevista em 6 meses.",
        },
      ],
    },
    {
      id: 2,
      cliente: "Hospital Albert Einstein",
      elevador: "ELEV-602",
      status: "Em andamento",
      data: "2025-09-06",
      history: [
        {
          id: "p2",
          timestamp: "2025-09-06T09:00:00Z",
          author: "Técnico Clara",
          action: "Início",
          details: "Iniciados procedimentos de lubrificação e inspeção.",
        },
        {
          id: "p6",
          timestamp: "2025-09-06T10:20:00Z",
          author: "Técnico Clara",
          action: "Substituição",
          details: "Substituído sensor de porta. Testes OK.",
        },
        {
          id: "p7",
          timestamp: "2025-09-06T12:00:00Z",
          author: "Supervisor Pedro",
          action: "Relatório",
          details: "Relatório gerado e enviado ao cliente.",
          attachments: [{ name: "relatorio-preventiva-602.pdf", url: "#" }],
        },
      ],
    },
    {
      id: 3,
      cliente: "Condomínio Verde",
      elevador: "ELEV-703",
      status: "Concluída",
      data: "2025-08-30",
      history: [
        {
          id: "p8",
          timestamp: "2025-08-29T08:00:00Z",
          author: "Técnico André",
          action: "Visita",
          details: "Visita preventiva realizada; limpeza de componentes.",
        },
        {
          id: "p9",
          timestamp: "2025-08-29T09:30:00Z",
          author: "Técnico André",
          action: "Checklist",
          details: "Checklist preenchido; sem ações corretivas necessárias.",
        },
      ],
    },
    {
      id: 4,
      cliente: "Universidade USP",
      elevador: "ELEV-804",
      status: "Agendada",
      data: "2025-09-10",
      history: [
        {
          id: "p10",
          timestamp: "2025-09-01T14:00:00Z",
          author: "Agendamento",
          action: "Agendada",
          details: "Agendada pela manutenção central.",
        },
      ],
    },
  ];

  const [filtroStatus, setFiltroStatus] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [filtroMes, setFiltroMes] = useState("");
  const [openHistoryFor, setOpenHistoryFor] = useState(null); 
  
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false); 
  const [feedbackEnviado, setFeedbackEnviado] = useState(null); 
  // NOVO ESTADO: Inicializa o histórico carregado do Local Storage
  const [feedbackHistory, setFeedbackHistory] = useState(() => loadFeedbackHistory(STORAGE_KEY_PREVENTIVA));
  const [isHistoryOpen, setIsHistoryOpen] = useState(false); // NOVO ESTADO PARA HISTÓRICO

  const handleSendFeedback = (feedback) => {
      // 1. ATUALIZA O SCORE HRD (Lógica de Negócio)
      updateHrdScore(feedback.employee, feedback.rating, feedback.message, 'Preventiva');      
      // 2. Salva e obtém o novo histórico
      const updatedHistory = saveFeedbackToHistory(STORAGE_KEY_CORRETIVA, feedback);
      setFeedbackHistory(updatedHistory);
      
      alert(`Obrigado pelo feedback! Retornaremos nossa equipe sobre o informado.`);
      setFeedbackEnviado(feedback);
      setIsFeedbackOpen(false); // Fecha a aba após o envio
  };

  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", 
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
  ];

  const ordensFiltradas = ordensIniciais.filter((ordem) => {
    const matchStatus =
      filtroStatus === "Todos" || ordem.status === filtroStatus;
    const matchBusca = ordem.cliente
      .toLowerCase()
      .includes(busca.toLowerCase());
    const matchMes =
      filtroMes === "" ||
      new Date(ordem.data).getMonth() === parseInt(filtroMes);
    return matchStatus && matchBusca && matchMes;
  });

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <FaShieldAlt style={{ color: "#041c44" }} /> Ordens Preventivas
        </h2>
        
      </div>
      <p style={{ color: "#6b7280" }}>
        Aqui você pode consultar todas as ordens preventivas de elevadores.
      </p>

      {/* Filtros */}
      <div
        className="d-flex gap-3 mb-3"
        style={{ flexWrap: "wrap", gap: 12 }}
      >
        <select
          value={filtroStatus}
          onChange={(e) => setFiltroStatus(e.target.value)}
          style={{ width: "200px", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
        >
          <option value="Todos">Todos os Status</option>
          <option value="Agendada">Agendada</option>
          <option value="Em andamento">Em andamento</option>
          <option value="Concluída">Concluída</option>
        </select>

        <input
          type="text"
          placeholder="Buscar por cliente..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{ maxWidth: "300px", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
        />

        <select
          value={filtroMes}
          onChange={(e) => setFiltroMes(e.target.value)}
          style={{ width: "180px", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
        >
          <option value="">Todos os Meses</option>
          {meses.map((mes, index) => (
            <option key={mes} value={index}>
              {mes}
            </option>
          ))}
        </select>

        <button
          style={{
            background: "#041c44",
            color: "white",
            padding: "8px 16px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
          }}
        >
          + Nova Ordem
        </button>
      </div>

      {/* Tabela */}
      <table
        style={{
          width: "100%", borderCollapse: "separate", borderSpacing: 0, 
          marginTop: 20, background: "white", borderRadius: 12, 
          overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <thead
          style={{
            background: "linear-gradient(90deg, #041c44, #0a2a66)", color: "white",
          }}
        >
          <tr>
            <th style={{ padding: 14, textAlign: "left" }}>#</th>
            <th style={{ padding: 14, textAlign: "left" }}>Cliente</th>
            <th style={{ padding: 14, textAlign: "left" }}>Elevador</th>
            <th style={{ padding: 14, textAlign: "left" }}>Status</th>
            <th style={{ padding: 14, textAlign: "left" }}>Data</th>
            <th style={{ padding: 14, textAlign: "left" }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {ordensFiltradas.map((ordem, index) => (
            <tr
              key={ordem.id}
              style={{
                background: index % 2 === 0 ? "#f9fafb" : "white", transition: "0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#e5f1ff")}
              onMouseLeave={(e) => (e.currentTarget.style.background = index % 2 === 0 ? "#f9fafb" : "white")}
            >
              <td style={{ padding: 12 }}>{ordem.id}</td>
              <td style={{ padding: 12 }}>{ordem.cliente}</td>
              <td style={{ padding: 12 }}>{ordem.elevador}</td>
              <td style={{ padding: 12 }}>{ordem.status}</td>
              <td style={{ padding: 12 }}>{ordem.data}</td>
              <td style={{ padding: 12 }}>
                <button
                  onClick={() => setOpenHistoryFor(openHistoryFor === ordem.id ? null : ordem.id)}
                  style={{
                    padding: "6px 12px", borderRadius: 6, border: "none", 
                    background: "#0a2a66", color: "white", cursor: "pointer",
                  }}
                >
                  Ver Histórico
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Painel de Histórico ATUAL */}
      {openHistoryFor && (
        <div
          style={{
            marginTop: 20, padding: 16, border: "1px solid #d1d5db", 
            borderRadius: 8, background: "#f9fafb",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong>Histórico da Ordem #{openHistoryFor}</strong>
            <button
              onClick={() => setOpenHistoryFor(null)}
              style={{
                padding: "4px 8px", borderRadius: 4, border: "none", 
                background: "#e5e7eb", cursor: "pointer",
              }}
            >
              Fechar
            </button>
          </div>
          <OrderHistory
            history={(ordensIniciais.find((o) => o.id === openHistoryFor) || {}).history}
          />
        </div>
      )}

      {/* Seção de Feedback - Botão de Toggle */}
      <div
        style={{
            marginTop: 20, padding: 16, border: "1px solid #d1d5db", 
            borderRadius: 8, background: "#f9fafb", cursor: 'pointer',
            transition: 'border-color 0.2s ease',
        }}
      >
          <div 
              onClick={() => setIsFeedbackOpen(!isFeedbackOpen)} 
              style={{ 
                  display: "flex", justifyContent: "space-between", 
                  alignItems: "center", fontWeight: 'bold', color: '#041c44'
              }}
          >
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FaCommentAlt /> Seção de Feedback
              </span>
              {isFeedbackOpen ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
          </div>
          
          {/* Conteúdo Retrátil */}
          <CollapsibleContent isOpen={isFeedbackOpen}>
              <FeedbackSection 
                  onSendFeedback={handleSendFeedback} 
                  employeeList={nomesFuncionariosPreventiva} // Corrigido para Preventiva
              />
          </CollapsibleContent>

      </div>
      
      {/* Exemplo de feedback enviado (para fins de demonstração) */}
      {feedbackEnviado && (
          <blockquote style={{ 
              marginTop: 20, padding: 15, borderLeft: "4px solid #041c44", 
              background: "#f0f8ff", borderRadius: 4, color: "#333" 
          }}>
              <p style={{ margin: 0 }}>Último Feedback Recebido:</p>
              <p style={{ margin: "5px 0 0 0", fontStyle: "italic" }}>
                  "{feedbackEnviado.message}"
              </p>
              <footer style={{ marginTop: 10, fontSize: "0.9em", color: "#666" }}>
                  Classificação: {'⭐'.repeat(feedbackEnviado.rating)} | Funcionário Elogiado: {feedbackEnviado.employee}
              </footer>
          </blockquote>
      )}
      
      {/* NOVO BLOCO: Histórico de Cookies */}
      <FeedbackHistoryDisplay 
        history={feedbackHistory} 
        isHistoryOpen={isHistoryOpen} 
        setIsHistoryOpen={setIsHistoryOpen} 
      />


    </div>
  );
};

export default Preventiva;