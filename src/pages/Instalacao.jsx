import React, { useState } from 'react';
import { Table, Form, Button } from 'react-bootstrap';

const Instalacao = () => {
  // Dados da mente
  const ordensIniciais = [
    { id: 1, cliente: "Shopping Iguatemi", elevador: "ELEV-901", status: "Planejada", data: "2025-09-15" },
    { id: 2, cliente: "Hospital Sírio-Libanês", elevador: "ELEV-902", status: "Em andamento", data: "2025-09-18" },
    { id: 3, cliente: "Condomínio Panorama", elevador: "ELEV-903", status: "Concluída", data: "2025-08-25" },
    { id: 4, cliente: "Estação Metro SP", elevador: "ELEV-904", status: "Planejada", data: "2025-09-20" },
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
      <h2>🛠️ Ordens de Instalação</h2>
      <p>Aqui você pode consultar todas as ordens de instalação de elevadores.</p>

      {/* Filtros */}
      <div className="d-flex gap-3 mb-3">
        <Form.Select 
          value={filtroStatus} 
          onChange={(e) => setFiltroStatus(e.target.value)}
          style={{ width: "200px" }}
        >
          <option value="Todos">Todos os Status</option>
          <option value="Planejada">Planejada</option>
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

        <Button variant="warning">Nova Ordem</Button>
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

export default Instalacao;