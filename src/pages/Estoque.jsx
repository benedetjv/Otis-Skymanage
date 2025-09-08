import React, { useState } from "react";
import { Table, Form, Button } from "react-bootstrap";
import "../css/estoque.css"; 

const Estoque = () => {
  const itensIniciais = [
    { id: 1, codigo: "PEC-001", descricao: "Motor de tração", quantidade: 5, local: "SP - Matriz" },
    { id: 2, codigo: "PEC-002", descricao: "Placa de controle", quantidade: 12, local: "RJ - Filial" },
    { id: 3, codigo: "PEC-003", descricao: "Cabos de aço", quantidade: 20, local: "SP - Matriz" },
    { id: 4, codigo: "PEC-004", descricao: "Painel de botões", quantidade: 8, local: "BH - Filial" },
  ];

  const [itens, setItens] = useState(itensIniciais);
  const [busca, setBusca] = useState("");

  const itensFiltrados = itens.filter(
    (item) =>
      item.descricao.toLowerCase().includes(busca.toLowerCase()) ||
      item.codigo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2>🧰 Estoque de Peças</h2>
      <p>Aqui você pode consultar e gerenciar o estoque de peças e componentes da OTIS.</p>

      {/* Barra de busca e o botão */}
      <div className="d-flex gap-3 mb-3 align-items-center">
        <Form.Control
          type="text"
          placeholder="Buscar por código ou descrição..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{ maxWidth: "300px" }}
        />

        <Button className="btn-estoque">➕ Novo Item</Button>
      </div>

      {/* Tabela */}
      <Table bordered hover responsive className="estoque-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Código</th>
            <th>Descrição</th>
            <th>Quantidade</th>
            <th>Local</th>
          </tr>
        </thead>
        <tbody>
          {itensFiltrados.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.codigo}</td>
              <td>{item.descricao}</td>
              <td>{item.quantidade}</td>
              <td>{item.local}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Estoque;
