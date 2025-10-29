import React, { useState, useRef, useEffect } from "react";
import { FaWrench, FaStar, FaCommentAlt, FaChevronDown, FaChevronUp } from "react-icons/fa"; // Importando ícones adicionais
import OrderHistory from "../components/OrderHistory";

// Lista de nomes de funcionários para o select
const nomesFuncionarios = [
  "Técnico João",
  "Supervisor Ana",
  "Técnico Maria",
  "Técnico Paulo",
  "Supervisor Lúcia",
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
                transition: 'height 0.3s ease', // Transição "ease"
            }}
        >
            <div style={{ padding: '0 0 16px 0' }}> {/* Adiciona um padding interno, ajustando o espaçamento */}
                {children}
            </div>
        </div>
    );
};


// Componente para a seção de Feedback
const FeedbackSection = ({ onSendFeedback }) => {
  const [rating, setRating] = useState(0); // Estado para as estrelas
  const [message, setMessage] = useState(""); // Estado para a mensagem
  const [employee, setEmployee] = useState(""); // Estado para o funcionário

  // Limite de caracteres para a mensagem
  const maxChars = 500;
  const remainingChars = maxChars - message.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0 || message.trim() === "" || employee === "") {
      alert("Por favor, preencha todos os campos de feedback (estrela, mensagem e funcionário).");
      return;
    }
    // Chamando a função de callback com os dados do feedback
    onSendFeedback({ rating, message, employee });
    
    // Limpar o formulário após o envio (opcional, para uma UX real)
    setRating(0);
    setMessage("");
    setEmployee("");
  };

  return (
    // ATUALIZAÇÃO: Estilo do corpo do feedback para combinar com o do histórico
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
              setMessage(text.slice(0, maxChars)); // Limita a 500 caracteres
            }}
            maxLength={maxChars} 
            rows={4}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 6,
              border: "1px solid #d1d5db",
              resize: "none",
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
              width: "100%", 
              padding: 10, 
              borderRadius: 6, 
              border: "1px solid #d1d5db",
              background: "white" 
            }}
          >
            <option value="">Selecione um funcionário</option>
            {nomesFuncionarios.map((nome) => (
              <option key={nome} value={nome}>
                {nome}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          style={{
            background: "#041c44",
            color: "white",
            padding: "8px 16px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Enviar Feedback
        </button>
      </form>
    </div>
  );
};

// Componente Principal
const Corretiva = () => {
  // ... (ordensIniciais, meses, filtros)
  const ordensIniciais = [
    {
      id: 1,
      cliente: "Shopping Paulista",
      elevador: "ELEV-101",
      status: "Aberta",
      data: "2025-09-01",
      history: [
        {
          id: "h1",
          timestamp: "2025-09-01T09:00:00Z",
          author: "Técnico João",
          action: "Abertura",
          details: "A ordem foi aberta por chamado emergencial.",
        },
        {
          id: "h2",
          timestamp: "2025-09-01T12:30:00Z",
          author: "Supervisor Ana",
          action: "Análise",
          details:
            "Verificado possível desgaste no freio. Solicitada peça de reposição.",
          meta: "Prioridade Alta",
        },
      ],
    },
    {
      id: 2,
      cliente: "Hospital Santa Casa",
      elevador: "ELEV-202",
      status: "Em andamento",
      data: "2025-09-02",
      history: [
        {
          id: "h3",
          timestamp: "2025-09-02T08:00:00Z",
          author: "Técnico Maria",
          action: "Visita",
          details:
            "Diagnóstico inicial realizado. Necessário ajuste de cabine.",
        },
      ],
    },
    {
      id: 3,
      cliente: "Condomínio Azul",
      elevador: "ELEV-303",
      status: "Concluída",
      data: "2025-08-28",
      history: [
        {
          id: "h9",
          timestamp: "2025-08-25T11:00:00Z",
          author: "Técnico Paulo",
          action: "Abertura",
          details: "Relato de ruído anormal.",
        },
        {
          id: "h10",
          timestamp: "2025-08-26T15:30:00Z",
          author: "Técnico Paulo",
          action: "Ajuste",
          details: "Ajuste de folgas feito; ruído reduzido.",
        },
        {
          id: "h11",
          timestamp: "2025-08-28T09:00:00Z",
          author: "Supervisor Lúcia",
          action: "Fechamento",
          details: "Cliente validou serviço.",
        },
      ],
    },
    {
      id: 4,
      cliente: "Escritório Central",
      elevador: "ELEV-404",
      status: "Aberta",
      data: "2025-09-03",
      history: [
        {
          id: "h12",
          timestamp: "2025-09-03T09:20:00Z",
          author: "Recepção",
          action: "Abertura",
          details: "Chamado técnico registrado pelo atendimento.",
        },
      ],
    },
  ];

  const [filtroStatus, setFiltroStatus] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [filtroMes, setFiltroMes] = useState("");
  const [openHistoryFor, setOpenHistoryFor] = useState(null);
  const [feedbackEnviado, setFeedbackEnviado] = useState(null); 
  
  // NOVO ESTADO: Controle da abertura do feedback
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false); 

  const handleSendFeedback = (feedback) => {
      console.log("Feedback Enviado:", feedback);
      alert(`Obrigado pelo feedback! Retornaremos nossa equipe sobre o informado. `);
      setFeedbackEnviado(feedback);
      setIsFeedbackOpen(false); // Fecha a aba após o envio
  };

  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", 
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
  ];

  const ordensFiltradas = ordensIniciais.filter((ordem) => {
    const matchStatus = filtroStatus === "Todos" || ordem.status === filtroStatus;
    const matchBusca = ordem.cliente.toLowerCase().includes(busca.toLowerCase());
    const matchMes = filtroMes === "" || new Date(ordem.data).getMonth() === parseInt(filtroMes);
    return matchStatus && matchBusca && matchMes;
  });

  return (
    <div style={{ padding: 20 }}>
      {/* ... (Filtros e Tabela permanecem inalterados) ... */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <FaWrench style={{ color: "#041c44" }} /> Ordens Corretivas
        </h2>
      </div>
      <p style={{ color: "#6b7280" }}>
        Aqui você pode consultar todas as ordens corretivas de elevadores.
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
          <option value="Aberta">Aberta</option>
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
          width: "100%",
          borderCollapse: "separate",
          borderSpacing: 0,
          marginTop: 20,
          background: "white",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <thead
          style={{
            background: "linear-gradient(90deg, #041c44, #0a2a66)",
            color: "white",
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
                background: index % 2 === 0 ? "#f9fafb" : "white",
                transition: "0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#e5f1ff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  index % 2 === 0 ? "#f9fafb" : "white")
              }
            >
              <td style={{ padding: 12 }}>{ordem.id}</td>
              <td style={{ padding: 12 }}>{ordem.cliente}</td>
              <td style={{ padding: 12 }}>{ordem.elevador}</td>
              <td style={{ padding: 12 }}>{ordem.status}</td>
              <td style={{ padding: 12 }}>{ordem.data}</td>
              <td style={{ padding: 12 }}>
                <button
                  onClick={() =>
                    setOpenHistoryFor(openHistoryFor === ordem.id ? null : ordem.id)
                  }
                  style={{
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "none",
                    background: "#0a2a66",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Ver Histórico
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Painel de Histórico */}
      {openHistoryFor && (
        <div
          style={{
            marginTop: 20,
            padding: 16,
            border: "1px solid #d1d5db",
            borderRadius: 8,
            background: "#f9fafb",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong>Histórico da Ordem #{openHistoryFor}</strong>
            <button
              onClick={() => setOpenHistoryFor(null)}
              style={{
                padding: "4px 8px",
                borderRadius: 4,
                border: "none",
                background: "#e5e7eb",
                cursor: "pointer",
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
            marginTop: 20,
            padding: 16,
            border: "1px solid #d1d5db",
            borderRadius: 8,
            background: "#f9fafb", // Fundo igual ao histórico
            cursor: 'pointer',
            transition: 'border-color 0.2s ease',
        }}
      >
          <div 
              onClick={() => setIsFeedbackOpen(!isFeedbackOpen)} 
              style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center",
                  fontWeight: 'bold',
                  color: '#041c44'
              }}
          >
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FaCommentAlt /> Seção de Feedback
              </span>
              {isFeedbackOpen ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
          </div>
          
          {/* Conteúdo Retrátil */}
          <CollapsibleContent isOpen={isFeedbackOpen}>
              <FeedbackSection onSendFeedback={handleSendFeedback} />
          </CollapsibleContent>

      </div>
      
      {/* Exemplo de feedback enviado (para fins de demonstração) */}
      {feedbackEnviado && (
          <blockquote style={{ 
              marginTop: 20, 
              padding: 15, 
              borderLeft: "4px solid #041c44", 
              background: "#f0f8ff", 
              borderRadius: 4, 
              color: "#333" 
          }}>
              <p style={{ margin: 0 }}>**Último Feedback Recebido:**</p>
              <p style={{ margin: "5px 0 0 0", fontStyle: "italic" }}>
                  "{feedbackEnviado.message}"
              </p>
              <footer style={{ marginTop: 10, fontSize: "0.9em", color: "#666" }}>
                  Classificação: {'⭐'.repeat(feedbackEnviado.rating)} | Funcionário Elogiado: **{feedbackEnviado.employee}**
              </footer>
          </blockquote>
      )}

    </div>
  );
};

export default Corretiva;