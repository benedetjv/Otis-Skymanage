import React from "react";

// Viramos funcionários da OTIS rapaziada
const USUARIOS = [
  { id: 1, nome: "Alan Carlos", cargo: "Técnico de Manutenção", email: "alan.carlos@otis.com" },
  { id: 2, nome: "Akira Teruya", cargo: "Engenheiro de Projetos", email: "akira.teruya@otis.com" },
  { id: 3, nome: "Pedro Dalmas", cargo: "Supervisor de Fabricação", email: "pedro.dalmas@otis.com" },
  { id: 4, nome: "João Benedet", cargo: "Supervisor de Instalações", email: "joao.benedet@otis.com" },
  { id: 5, nome: "Fabrício Magoga", cargo: "Atendimento ao Cliente", email: "fabricio.magoga@otis.com" },
];

// Mapeamento cargo → código
const CODIGOS_CARGO = {
  "Técnico de Manutenção": "TM-01",
  "Engenheiro de Projetos": "EP-02",
  "Supervisor de Fabricação": "SF-03",
  "Supervisor de Instalações": "SI-04",
  "Atendimento ao Cliente": "AC-04",
};

export default function Usuarios() {
  const handleNovoUsuario = () => {
    alert("Futuro modal que o Akira vai fazer (akira escreveu isso)");
  };

  return (
    <div
      style={{
        marginLeft: "220px",
        display: "flex",
        justifyContent: "center",
        padding: "40px 16px",
        background: "#f9fafb",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <div style={{ width: "100%", maxWidth: 920 }}>
        <h2 style={{ textAlign: "center" }}>👥 Usuários</h2>
        <p style={{ textAlign: "center", color: "#6b7280" }}>
          Consulte os funcionários da OTIS cadastrados no sistema.
        </p>

        {/* Botão Novo Usuário */}
        <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 12 }}>
          <button
            onClick={handleNovoUsuario}
            style={{
              padding: "8px 16px",
              backgroundColor: "#041c44",
              color: "white",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            + Novo Usuário
          </button>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "white",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <thead style={{ background: "#f3f4f6" }}>
            <tr>
              <th style={{ padding: 12, borderBottom: "1px solid #e5e7eb", textAlign: "left" }}>ID</th>
              <th style={{ padding: 12, borderBottom: "1px solid #e5e7eb", textAlign: "left" }}>Código</th>
              <th style={{ padding: 12, borderBottom: "1px solid #e5e7eb", textAlign: "left" }}>Nome</th>
              <th style={{ padding: 12, borderBottom: "1px solid #e5e7eb", textAlign: "left" }}>Cargo</th>
              <th style={{ padding: 12, borderBottom: "1px solid #e5e7eb", textAlign: "left" }}>E-mail</th>
            </tr>
          </thead>
          <tbody>
            {USUARIOS.map((user) => (
              <tr key={user.id}>
                <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>{user.id}</td>
                <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>{CODIGOS_CARGO[user.cargo]}</td>
                <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>{user.nome}</td>
                <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>{user.cargo}</td>
                <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
