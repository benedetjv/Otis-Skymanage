import React, { useState } from 'react';
import { Table, Form, Button } from 'react-bootstrap';

const Preventiva = () => {
  // Dados da minha cabeça
  const ordensIniciais = [
    { id: 1, cliente: "Shopping Morumbi", elevador: "ELEV-501", status: "Agendada", data: "2025-09-05" },
    { id: 2, cliente: "Hospital Albert Einstein", elevador: "ELEV-602", status: "Em andamento", data: "2025-09-06" },
    { id: 3, cliente: "Condomínio Verde", elevador: "ELEV-703", status: "Concluída", data: "2025-08-30" },
    { id: 4, cliente: "Universidade USP", elevador: "ELEV-804", status: "Agendada", data: "2025-09-10" },
  ];

  const [filtroStatus, setFiltroStatus] = useState("Todos");
  const [busca, setBusca] = useState("");

  // Filtro aplicado
  const ordensFiltradas = ordensIniciais.filter(ordem => {
    const matchStatus = filtroStatus === "Todos" || ordem.status === filtroStatus;
    const matchBusca = ordem.cliente.toLowerCase().includes(busca.toLowerCase());
    return matchStatus && matchBusca;
  });

  return (
    <div className="container mt-4">
      <h2>🛡️ Ordens Preventivas</h2>
      <p>Aqui você pode consultar todas as ordens preventivas de elevadores.</p>

      {/* Filtros */}
      <div className="d-flex gap-3 mb-3">
        <Form.Select 
          value={filtroStatus} 
          onChange={(e) => setFiltroStatus(e.target.value)}
          style={{ width: "200px" }}
        >
          <option value="Todos">Todos os Status</option>
          <option value="Agendada">Agendada</option>
          <option value="Em andamento">Em andamento</option>
          <option value="Concluída">Concluída</option>
        </Form.Select>

        <Form.Control
          type="text"
          placeholder="Buscar por cliente..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{ maxWidth: "300px" }}
        />

        <Button variant="success">Nova Ordem</Button>
      </div>

      {/* Tabela */}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Elevador</th>
            <th>Status</th>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          {ordensFiltradas.map(ordem => (
            <tr key={ordem.id}>
              <td>{ordem.id}</td>
              <td>{ordem.cliente}</td>
              <td>{ordem.elevador}</td>
              <td>{ordem.status}</td>
              <td>{ordem.data}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Preventiva;