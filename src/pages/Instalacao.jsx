import React, { useState } from "react";
import { FaTools } from "react-icons/fa";
import OrderHistory from "../components/OrderHistory";

const Instalacao = () => {
  const ordensIniciais = [
    {
      id: 1,
      cliente: "Shopping Iguatemi",
      elevador: "ELEV-901",
      status: "Planejada",
      data: "2025-09-15",
      history: [
        {
          id: "i1",
          timestamp: "2025-09-10T11:00:00Z",
          author: "Eng. Paulo",
          action: "Planejada",
          details: "Planejamento aprovado pela construtora.",
        },
        {
          id: "i3",
          timestamp: "2025-09-12T07:45:00Z",
          author: "Técnico Sérgio",
          action: "Recebimento de material",
          details: "Chegada de cabos e painéis. Conferência de quantidades.",
          attachments: [{ name: "nota-fiscal-789.pdf", url: "#" }],
        },
        {
          id: "i4",
          timestamp: "2025-09-13T13:00:00Z",
          author: "Eng. Paulo",
          action: "Reunião de obra",
          details:
            "Alinhamento com equipe de instalação e cliente sobre cronograma.",
        },
        {
          id: "i5",
          timestamp: "2025-09-15T16:30:00Z",
          author: "Técnico Sérgio",
          action: "Montagem",
          details: "Estrutura montada; iniciada fixação de trilhos.",
        },
      ],
    },
    {
      id: 2,
      cliente: "Hospital Sírio-Libanês",
      elevador: "ELEV-902",
      status: "Em andamento",
      data: "2025-09-18",
      history: [
        {
          id: "i2",
          timestamp: "2025-09-18T07:30:00Z",
          author: "Chefe de obra Rita",
          action: "Início de instalação",
          details: "Equipe de 4 técnicos enviada.",
        },
        {
          id: "i6",
          timestamp: "2025-09-18T10:00:00Z",
          author: "Técnico Bruno",
          action: "Teste elétrico",
          details:
            "Teste de cabos e alimentação realizado. Parâmetros dentro do esperado.",
        },
        {
          id: "i7",
          timestamp: "2025-09-19T15:45:00Z",
          author: "Eng. Paula",
          action: "Aceite parcial",
          details:
            "Cliente reportou ajuste estético na porta; pendente correção.",
        },
      ],
    },
    {
      id: 3,
      cliente: "Condomínio Panorama",
      elevador: "ELEV-903",
      status: "Concluída",
      data: "2025-08-25",
      history: [],
    },
    {
      id: 4,
      cliente: "Estação Metro SP",
      elevador: "ELEV-904",
      status: "Planejada",
      data: "2025-09-20",
      history: [
        {
          id: "i8",
          timestamp: "2025-09-05T09:00:00Z",
          author: "Eng. Henrique",
          action: "Planejada",
          details:
            "Planejada por setor de projetos; necessidade de autorização da prefeitura.",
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
          <FaTools style={{ color: "#041c44" }} /> Ordens de Instalação
        </h2>
      </div>
      <p style={{ color: "#6b7280" }}>
        Aqui você pode consultar todas as ordens de instalação de elevadores.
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
          <option value="Planejada">Planejada</option>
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
    </div>
  );
};

export default Instalacao;