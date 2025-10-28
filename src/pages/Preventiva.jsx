import React, { useState } from "react";
import { FaShieldAlt } from "react-icons/fa";
import OrderHistory from "../components/OrderHistory";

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
  const [openHistoryFor, setOpenHistoryFor] = useState(null); // Adicionado o estado do histórico

  const meses = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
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
                    background: "#0a2a66", // Cor de fundo do botão "Ver Histórico"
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
    </div>
  );
};

export default Preventiva;