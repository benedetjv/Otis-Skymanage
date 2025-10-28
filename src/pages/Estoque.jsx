import React, { useState } from "react";
import { FaCogs, FaPlus, FaInfoCircle, FaLink, FaImage } from "react-icons/fa";

const Estoque = () => {
  const itensIniciais = [
    { id: 1, codigo: "PEC-001", descricao: "Motor de tração", quantidade: 5, local: "SP - Matriz" },
    { id: 2, codigo: "PEC-002", descricao: "Placa de controle", quantidade: 12, local: "RJ - Filial" },
    { id: 3, codigo: "PEC-003", descricao: "Cabos de aço", quantidade: 20, local: "SP - Matriz" },
    { id: 4, codigo: "PEC-004", descricao: "Painel de botões", quantidade: 8, local: "BH - Filial" },
    { id: 5, codigo: "PEC-005", descricao: "Amortecedor hidráulico", quantidade: 10, local: "SP - Matriz" },
    { id: 6, codigo: "PEC-006", descricao: "Sistema de freio", quantidade: 7, local: "RJ - Filial" },
    { id: 7, codigo: "PEC-007", descricao: "Contrapeso de segurança", quantidade: 15, local: "BH - Filial" },
    { id: 8, codigo: "PEC-008", descricao: "Sensor de movimento", quantidade: 9, local: "SP - Matriz" },
    { id: 9, codigo: "PEC-009", descricao: "Roda de tração", quantidade: 6, local: "RJ - Filial" },
    { id: 10, codigo: "PEC-010", descricao: "Porta automática", quantidade: 11, local: "BH - Filial" },
  ];

  const [itens, setItens] = useState(itensIniciais);
  const [busca, setBusca] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDetalheOpen, setDetalheOpen] = useState(false);
  const [itemSelecionado, setItemSelecionado] = useState(null);
  const [abaAtiva, setAbaAtiva] = useState("info");

  const itensFiltrados = itens.filter(
    (item) =>
      item.descricao.toLowerCase().includes(busca.toLowerCase()) ||
      item.codigo.toLowerCase().includes(busca.toLowerCase())
  );

  const handleAdicionarItem = (novoItem) => {
    const novoId = Math.max(...itens.map((item) => item.id)) + 1;
    const itemCompleto = { ...novoItem, id: novoId };
    setItens([...itens, itemCompleto]);
    setModalOpen(false);
  };

  const handleVerDetalhes = (item) => {
    setItemSelecionado(item);
    setDetalheOpen(true);
    setAbaAtiva("info");
  };

  return (
    <div style={{ padding: 20 }}>
      {/* Título */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <FaCogs style={{ color: "#041c44" }} /> Estoque de Peças
        </h2>
      </div>

      <p style={{ color: "#6b7280" }}>
        Aqui você pode consultar e gerenciar o estoque de peças e componentes da OTIS.
      </p>

      {/* Barra de busca e botão */}
      <div className="d-flex gap-3 mb-3 align-items-center">
        <input
          type="text"
          placeholder="Buscar por código ou descrição..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{
            maxWidth: "300px",
            padding: 8,
            borderRadius: 6,
            border: "1px solid #d1d5db",
          }}
        />

        <button
          onClick={() => setModalOpen(true)}
          style={{
            background: "#041c44",
            color: "white",
            padding: "8px 16px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <FaPlus size={14} /> Novo Item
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
            <th style={{ padding: 14, textAlign: "left" }}>Código</th>
            <th style={{ padding: 14, textAlign: "left" }}>Descrição</th>
            <th style={{ padding: 14, textAlign: "left" }}>Quantidade</th>
            <th style={{ padding: 14, textAlign: "left" }}>Local</th>
            <th style={{ padding: 14, textAlign: "center" }}>Detalhes</th>
          </tr>
        </thead>
        <tbody>
          {itensFiltrados.map((item, index) => (
            <tr
              key={item.id}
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
              <td style={{ padding: 12 }}>{item.id}</td>
              <td style={{ padding: 12 }}>{item.codigo}</td>
              <td style={{ padding: 12 }}>{item.descricao}</td>
              <td style={{ padding: 12 }}>{item.quantidade}</td>
              <td style={{ padding: 12 }}>{item.local}</td>
              <td style={{ textAlign: "center", verticalAlign: "middle", padding: 12 }}>
                <button
                  onClick={() => handleVerDetalhes(item)}
                  style={{
                    background: "#041c44",
                    color: "white",
                    border: "none",
                    borderRadius: "50%",
                    width: 30,
                    height: 30,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto",
                  }}
                >
                  <FaPlus size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal de adicionar item */}
      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
        >
          <div
            style={{
              background: "#fff",
              padding: 30,
              borderRadius: 12,
              width: 400,
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <h2 style={{ marginBottom: 20, color: "#041c44" }}>Novo Item</h2>
            <div style={{ marginBottom: 10 }}>
              <label>Código</label>
              <input type="text" style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
            </div>
            <div style={{ marginBottom: 10 }}>
              <label>Descrição</label>
              <input type="text" style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
            </div>
            <div style={{ marginBottom: 10 }}>
              <label>Quantidade</label>
              <input type="number" style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label>Local</label>
              <input type="text" style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button onClick={() => setModalOpen(false)} style={{ padding: "8px 16px", borderRadius: 6, border: "1px solid #d1d5db", background: "#fff", color: "#374151" }}>Cancelar</button>
              <button onClick={() => handleAdicionarItem({codigo: "PEC-XXX", descricao: "Novo", quantidade: 0, local: "SP"})} style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#041c44", color: "#fff" }}>Adicionar</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de detalhes */}
      {isDetalheOpen && itemSelecionado && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={(e) => e.target === e.currentTarget && setDetalheOpen(false)}
        >
          <div
            style={{
              background: "#fff",
              padding: 30,
              borderRadius: 12,
              width: 500,
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <h2 style={{ color: "#041c44", marginBottom: 20 }}>{itemSelecionado.descricao}</h2>

            {/* Abas */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20, borderBottom: "1px solid #d1d5db", paddingBottom: 8 }}>
              <button onClick={() => setAbaAtiva("info")} style={{ background: abaAtiva === "info" ? "#041c44" : "#fff", color: abaAtiva === "info" ? "#fff" : "#374151", border: "1px solid #041c44", borderRadius: 6, padding: "6px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><FaInfoCircle /> Informações</button>
              <button onClick={() => setAbaAtiva("compat")} style={{ background: abaAtiva === "compat" ? "#041c44" : "#fff", color: abaAtiva === "compat" ? "#fff" : "#374151", border: "1px solid #041c44", borderRadius: 6, padding: "6px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><FaLink /> Compatibilidade</button>
              <button onClick={() => setAbaAtiva("imagens")} style={{ background: abaAtiva === "imagens" ? "#041c44" : "#fff", color: abaAtiva === "imagens" ? "#fff" : "#374151", border: "1px solid #041c44", borderRadius: 6, padding: "6px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><FaImage /> Imagens</button>
            </div>

            {/* Conteúdo das abas */}
            {abaAtiva === "info" && (
              <div>
                <p><strong>Código:</strong> {itemSelecionado.codigo}</p>
                <p><strong>Descrição:</strong> {itemSelecionado.descricao}</p>
                <p><strong>Quantidade em estoque:</strong> {itemSelecionado.quantidade}</p>
                <p><strong>Local:</strong> {itemSelecionado.local}</p>
                <p><strong>Fabricante:</strong> Otis Elevadores Ltda</p>
                <p><strong>Garantia:</strong> 12 meses</p>
                <p><strong>Categoria:</strong> Sistema de tração</p>
              </div>
            )}
            {abaAtiva === "compat" && (
              <div>
                <ul style={{ marginLeft: 16 }}>
                  <li>Compatível com linha Gen2</li>
                  <li>Compatível com modelos SkyRise</li>
                  <li>Compatível com linha Hydronic</li>
                </ul>
              </div>
            )}
            {abaAtiva === "imagens" && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <img src="https://via.placeholder.com/150" alt="Peça 1" style={{ width: 150, height: 150, borderRadius: 8, objectFit: "cover" }} />
                <img src="https://via.placeholder.com/150" alt="Peça 2" style={{ width: 150, height: 150, borderRadius: 8, objectFit: "cover" }} />
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
              <button onClick={() => setDetalheOpen(false)} style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#041c44", color: "#fff", cursor: "pointer" }}>Fechar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Estoque;
