import React, { useState } from 'react';
import { Table, Form, Button } from 'react-bootstrap';

const Corretiva = () => {
  // Dados do Akira
  const ordensIniciais = [
    { id: 1, cliente: "Shopping Paulista", elevador: "ELEV-101", status: "Aberta", data: "2025-09-01" },
    { id: 2, cliente: "Hospital Santa Casa", elevador: "ELEV-202", status: "Em andamento", data: "2025-09-02" },
    { id: 3, cliente: "Condomínio Azul", elevador: "ELEV-303", status: "Concluída", data: "2025-08-28" },
    { id: 4, cliente: "Escritório Central", elevador: "ELEV-404", status: "Aberta", data: "2025-09-03" },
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
      <h2>🔧 Ordens Corretivas</h2>
      <p>Aqui você pode consultar todas as ordens corretivas de elevadores.</p>

      {/* Filtros */}
      <div className="d-flex gap-3 mb-3">
        <Form.Select 
          value={filtroStatus} 
          onChange={(e) => setFiltroStatus(e.target.value)}
          style={{ width: "200px" }}
        >
          <option value="Todos">Todos os Status</option>
          <option value="Aberta">Aberta</option>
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

        <Button variant="primary">Nova Ordem</Button>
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

export default Corretiva;