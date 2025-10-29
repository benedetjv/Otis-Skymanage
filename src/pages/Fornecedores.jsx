import React, { useState } from "react";
import { FaTruck, FaTimes } from "react-icons/fa"; // Importando FaTimes para o botão de fechar

// Mock de fornecedores
const FORNECEDORES = [
  { 
    id: 1, nome: "Metalúrgica Silva", contato: "(11) 99999-1111", email: "contato@metalurgicasilva.com", 
    categoria: "Estruturas", cnpj: "12.345.678/0001-90", endereco: "Av. das Indústrias, 100", tempoResposta: "24h", valorMedio: "R$ 10.000" 
  },
  { 
    id: 2, nome: "Elétrica Luz Forte", contato: "(11) 98888-2222", email: "vendas@luzforte.com", 
    categoria: "Elétrica", cnpj: "98.765.432/0001-12", endereco: "Rua das Lâmpadas, 200", tempoResposta: "12h", valorMedio: "R$ 5.000" 
  },
  { 
    id: 3, nome: "Vidraçaria Cristal", contato: "(11) 97777-3333", email: "atendimento@cristal.com", 
    categoria: "Vidros", cnpj: "11.222.333/0001-44", endereco: "Av. Cristalina, 50", tempoResposta: "48h", valorMedio: "R$ 7.500" 
  },
  { 
    id: 4, nome: "Hidráulica Aqua", contato: "(11) 96666-4444", email: "suporte@aqua.com", 
    categoria: "Hidráulica", cnpj: "55.666.777/0001-88", endereco: "Rua das Águas, 300", tempoResposta: "24h", valorMedio: "R$ 6.000" 
  },
  { 
    id: 5, nome: "Pinturas Premium", contato: "(11) 95555-5555", email: "orcamento@premium.com", 
    categoria: "Pintura", cnpj: "99.888.777/0001-22", endereco: "Av. Cores, 150", tempoResposta: "36h", valorMedio: "R$ 4.500" 
  },
];

// Reutiliza a lógica de Fechar do componente Filiais.js
const fecharModalFornecedor = (setModalFornecedor) => {
    setModalFornecedor(null);
};


export default function Fornecedores() {
  const [buscaNome, setBuscaNome] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("Todos");
  const [modalFornecedor, setModalFornecedor] = useState(null);

  // Filtra fornecedores pelo nome e categoria
  const fornecedoresFiltrados = FORNECEDORES.filter(f => {
    const matchNome = f.nome.toLowerCase().includes(buscaNome.toLowerCase());
    const matchCategoria = filtroCategoria === "Todos" || f.categoria === filtroCategoria;
    return matchNome && matchCategoria;
  });

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <FaTruck style={{ color: "#041c44" }} /> Fornecedores
        </h2>
        <button
          style={{
            background: "#041c44",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          + Adicionar Fornecedor
        </button>
      </div>

      <p style={{ color: "#6b7280" }}>
        Lista dos fornecedores cadastrados para suprimentos e serviços.
      </p>

      {/* Filtros */}
      <div className="d-flex gap-3 mb-3">
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={buscaNome}
          onChange={(e) => setBuscaNome(e.target.value)}
          style={{ maxWidth: "300px", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
        />
        <select
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          style={{ width: "200px", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
        >
          <option value="Todos">Todas as Categorias</option>
          {[...new Set(FORNECEDORES.map(f => f.categoria))].map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Tabela */}
      <table style={{
        width: "100%",
        borderCollapse: "separate",
        borderSpacing: 0,
        marginTop: 20,
        background: "white",
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}>
        <thead style={{ background: "linear-gradient(90deg, #041c44, #0a2a66)", color: "white" }}>
          <tr>
            <th style={{ padding: 14, textAlign: "left" }}>#</th>
            <th style={{ padding: 14, textAlign: "left" }}>Nome</th>
            <th style={{ padding: 14, textAlign: "left" }}>Contato</th>
            <th style={{ padding: 14, textAlign: "left" }}>E-mail</th>
            <th style={{ padding: 14, textAlign: "left" }}>Categoria</th>
            <th style={{ padding: 14, textAlign: "left" }}>CNPJ</th>
            <th style={{ padding: 14, textAlign: "left" }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {fornecedoresFiltrados.map((f, index) => (
            <tr
              key={f.id}
              style={{
                background: index % 2 === 0 ? "#f9fafb" : "white",
                transition: "0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#e5f1ff")}
              onMouseLeave={(e) => (e.currentTarget.style.background = index % 2 === 0 ? "#f9fafb" : "white")}
            >
              <td style={{ padding: 12 }}>{f.id}</td>
              <td style={{ padding: 12 }}>{f.nome}</td>
              <td style={{ padding: 12 }}>{f.contato}</td>
              <td style={{ padding: 12 }}>{f.email}</td>
              <td style={{ padding: 12 }}>{f.categoria}</td>
              <td style={{ padding: 12 }}>{f.cnpj}</td>
              <td style={{ padding: 12 }}>
                <button
                  onClick={() => setModalFornecedor(f)}
                  style={{
                    background: "#0a2a66",
                    color: "white",
                    border: "none",
                    borderRadius: 6,
                    padding: "6px 12px",
                    cursor: "pointer",
                  }}
                >
                  Detalhes
                </button>
              </td>
            </tr>
          ))}
          {fornecedoresFiltrados.length === 0 && (
            <tr>
              <td colSpan={7} style={{ padding: 12, textAlign: "center" }}>
                Nenhum fornecedor encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal */}
      {modalFornecedor && (
        <div 
          onClick={() => fecharModalFornecedor(setModalFornecedor)}
          // CORREÇÃO DO Z-INDEX e estilo do overlay para sobrepor o header
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999, // Valor alto para sobrepor qualquer elemento fixo
          }}
        >
          <div 
            // Estilo do modal (similar ao de Filiais)
            style={{
              background: "white",
              padding: 24, // Padding igual ao de Filiais
              borderRadius: 12,
              minWidth: 400,
              maxWidth: "80%",
              position: "relative",
              boxShadow: '0 5px 15px rgba(0,0,0,0.3)', // Adiciona sombra para destaque
            }}
            onClick={(e) => e.stopPropagation()} // Impede que o clique no modal feche o overlay
          >
            {/* Título e Botão de Fechar no Topo */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15 }}>
                <h3 style={{ margin: 0 }}>{modalFornecedor.nome}</h3>
                <button
                    onClick={() => fecharModalFornecedor(setModalFornecedor)}
                    style={{
                        background: "none",
                        color: "#333",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "20px",
                    }}
                >
                    <FaTimes />
                </button>
            </div>

            {/* Conteúdo Detalhado */}
            <p><strong>Contato:</strong> {modalFornecedor.contato}</p>
            <p><strong>E-mail:</strong> {modalFornecedor.email}</p>
            <p><strong>Categoria:</strong> {modalFornecedor.categoria}</p>
            <p><strong>CNPJ:</strong> {modalFornecedor.cnpj}</p>
            <p><strong>Endereço:</strong> {modalFornecedor.endereco}</p>
            <p><strong>Tempo de Resposta:</strong> {modalFornecedor.tempoResposta}</p>
            <p><strong>Valor Médio:</strong> {modalFornecedor.valorMedio}</p>

            {/* Botão Fechar no Rodapé (Padrão Filiais) */}
            <div style={{ marginTop: 20, textAlign: "right" }}>
                <button
                    onClick={() => fecharModalFornecedor(setModalFornecedor)}
                    style={{
                        background: "#0a2a66",
                        color: "white",
                        border: "none",
                        borderRadius: 6,
                        padding: "8px 16px",
                        cursor: "pointer",
                    }}
                >
                    Fechar
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}