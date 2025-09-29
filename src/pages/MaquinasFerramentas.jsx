import React, { useState } from "react";

const mockMaquinas = [
  { id: 1, nome: "Elevador A", tipo: "Máquina", status: "Em operação" },
  { id: 2, nome: "Ferramenta X", tipo: "Ferramenta", status: "Disponível" },
  { id: 3, nome: "Elevador B", tipo: "Máquina", status: "Manutenção" },
];

const MaquinasFerramentas = () => {
  const [query, setQuery] = useState("");

  const filtered = mockMaquinas.filter(
    (m) =>
      m.nome.toLowerCase().includes(query.toLowerCase()) ||
      m.tipo.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2>Máquinas / Ferramentas</h2>
      <p>Lista rápida de máquinas e ferramentas (mock).</p>

      <div style={{ marginBottom: 12 }}>
        <input
          type="text"
          placeholder="Pesquisar por nome ou tipo..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="form-control"
          style={{ maxWidth: 360 }}
        />
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Tipo</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((m) => (
            <tr key={m.id}>
              <td>{m.nome}</td>
              <td>{m.tipo}</td>
              <td>{m.status}</td>
              <td>
                <button
                  className="btn btn-sm btn-primary"
                  style={{ marginRight: 6 }}
                >
                  Detalhes
                </button>
                <button className="btn btn-sm btn-secondary">Reservar</button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={4}>Nenhum item encontrado.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MaquinasFerramentas;