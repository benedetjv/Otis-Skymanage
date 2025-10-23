import React, { useState } from "react";
import { FaWrench } from "react-icons/fa";
import OrderHistory from "../components/OrderHistory";

const Corretiva = () => {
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
      history: [],
    },
    {
      id: 4,
      cliente: "Escritório Central",
      elevador: "ELEV-404",
      status: "Aberta",
      data: "2025-09-03",
      history: [],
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

  const [openHistoryFor, setOpenHistoryFor] = useState(null);

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <h2 className="page-header">
          <FaWrench /> Ordens Corretivas
        </h2>
      </div>
      <p className="page-subtitle">
        Aqui você pode consultar todas as ordens corretivas de elevadores.
      </p>

      {/* Filtros */}
      <div className="d-flex gap-3 mb-3" style={{ flexWrap: "wrap", gap: 12 }}>
        <select
          value={filtroStatus}
          onChange={(e) => setFiltroStatus(e.target.value)}
          className="form-select"
          style={{ width: "200px" }}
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
          style={{ maxWidth: "300px" }}
        />

        <select
          value={filtroMes}
          onChange={(e) => setFiltroMes(e.target.value)}
          className="form-select"
          style={{ width: "180px" }}
        >
          <option value="">Todos os Meses</option>
          {meses.map((mes, index) => (
            <option key={mes} value={index}>
              {mes}
            </option>
          ))}
        </select>

        <button className="btn-sm primary" style={{ width: 120 }}>
          + Nova Ordem
        </button>
      </div>

      {/* Tabela */}
      <table className="table-clean" style={{ width: "100%", marginTop: 20 }}>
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
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#e5f1ff")
              }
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
                    setOpenHistoryFor(
                      openHistoryFor === ordem.id ? null : ordem.id
                    )
                  }
                  className="btn-sm primary"
                  style={{ width: 110 }}
                >
                  Ver Histórico
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {openHistoryFor && (
        <div className="history-panel">
          <div className="history-header">
            <strong>Histórico da Ordem #{openHistoryFor}</strong>
            <button
              className="btn-sm ghost"
              onClick={() => setOpenHistoryFor(null)}
            >
              Fechar
            </button>
          </div>
          <OrderHistory
            history={
              (ordensIniciais.find((o) => o.id === openHistoryFor) || {})
                .history
            }
          />
        </div>
      )}
    </div>
  );
};

export default Corretiva;
