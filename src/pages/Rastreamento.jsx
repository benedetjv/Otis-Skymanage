import React, { useMemo, useState } from "react";
import Timeline from "../components/Timeline";
import { FaMapMarkerAlt, FaChevronUp, FaChevronDown } from "react-icons/fa"; 
import { PEDIDOS } from "../data/mockPedidos"; 
import OrderHistory from "../components/OrderHistory"; 

// Estilo para o background escuro que cobre toda a tela (Overlay)
const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000, 
};

// Estilo para o conteúdo do Modal (a janela branca)
const modalContentStyle = {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '12px', 
    width: '90%',
    maxWidth: '800px',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
};


export default function Rastreamento() {
    
    // --- ESTILIZAÇÃO DA BARRA DE ROLAGEM DO MODAL (REVERTIDO PARA O CÓDIGO ANTIGO) ---
    const scrollbarStyles = `
        /* Estiliza o track (fundo da barra) */
        .custom-scrollbar::-webkit-scrollbar-track {
            background-color: #f1f1f1; 
            border-radius: 10px;
        }

        /* Estiliza o handle (a barra de rolagem em si) */
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: #b2b2b2ff; /* COR DO CÓDIGO ANTIGO */
            border-radius: 10px;
        }

        /* Define a largura da barra de rolagem */
        .custom-scrollbar::-webkit-scrollbar {
            width: 8px; /* Largura reduzida (mais fina) */
            height: 8px;
        }
    `;
    // ---------------------------------------------------------------------

  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroCliente, setFiltroCliente] = useState("");
  const [filtroObra, setFiltroObra] = useState("");
  const [filtroPedido, setFiltroPedido] = useState("");
  const [filtroMesEntrega, setFiltroMesEntrega] = useState("");
  const [openHistoryFor, setOpenHistoryFor] = useState(null); 

  // pedidos filtrados dinamicamente
  const pedidosFiltrados = useMemo(() => {
    return PEDIDOS.filter((p) => {
      const matchStatus = filtroStatus ? p.status === filtroStatus : true;
      const matchCliente = filtroCliente ? p.cliente === filtroCliente : true;
      const matchObra = filtroObra ? p.obra === filtroObra : true;
      const matchPedido = filtroPedido
        ? p.id.toString().includes(filtroPedido)
        : true;
      const matchMesEntrega = filtroMesEntrega
        ? new Date(p.previsaoEntrega).getMonth() === parseInt(filtroMesEntrega)
        : true;

      return matchStatus && matchCliente && matchObra && matchPedido && matchMesEntrega;
    });
  }, [filtroStatus, filtroCliente, filtroObra, filtroPedido, filtroMesEntrega]);

  // opções únicas para cada filtro
  const statusUnicos = [...new Set(PEDIDOS.map((p) => p.status))];
  const clientesUnicos = [...new Set(PEDIDOS.map((p) => p.cliente))];
  const obrasUnicas = [...new Set(PEDIDOS.map((p) => p.obra))];

  // meses do ano
  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  // Função para encontrar o pedido completo pelo ID
  const getPedidoById = (pedidoId) => {
    return PEDIDOS.find(p => p.id === pedidoId);
  };

  // Encontra o pedido atual para o modal
  const currentPedido = openHistoryFor ? getPedidoById(openHistoryFor) : null;


  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "40px 16px",
        background: "#f9fafb",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
        {/* INJETA ESTILOS GLOBAIS PARA CUSTOMIZAR A SCROLLBAR */}
        <style dangerouslySetInnerHTML={{ __html: scrollbarStyles }} />
        
      <div style={{ width: "100%", maxWidth: 920 }}>
        <h2
          style={{
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <FaMapMarkerAlt style={{ color: "#041c44" }} /> Acompanhar Pedido
        </h2>
        <p style={{ color: "#6b7280", textAlign: "center" }}>
          Visualize as etapas do pedido, previsão e responsável atual.
        </p>

        <div style={{ display: "grid", gap: 16, marginTop: 24 }}>
          {/* filtros */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <label style={{ fontWeight: 600, marginRight: 6 }}>Status:</label>
              <select
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
                style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
              >
                <option value="">Todos</option>
                {statusUnicos.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontWeight: 600, marginRight: 6 }}>Cliente:</label>
              <select
                value={filtroCliente}
                onChange={(e) => setFiltroCliente(e.target.value)}
                style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
              >
                <option value="">Todos</option>
                {clientesUnicos.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontWeight: 600, marginRight: 6 }}>Obra:</label>
              <select
                value={filtroObra}
                onChange={(e) => setFiltroObra(e.target.value)}
                style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
              >
                <option value="">Todas</option>
                {obrasUnicas.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontWeight: 600, marginRight: 6 }}>Pedido #:</label>
              <input
                type="text"
                value={filtroPedido}
                onChange={(e) => setFiltroPedido(e.target.value)}
                placeholder="Digite o número do pedido"
                style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
              />
            </div>

            <div>
              <label style={{ fontWeight: 600, marginRight: 6 }}>Mês de entrega:</label>
              <select
                value={filtroMesEntrega}
                onChange={(e) => setFiltroMesEntrega(e.target.value)}
                style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}
              >
                <option value="">Todos</option>
                {meses.map((mes, index) => (
                  <option key={mes} value={index}>
                    {mes}
                  </option>
                ))}
              </select>
            </div>
            </div>

          {/* lista de pedidos filtrados */}
          {pedidosFiltrados.length > 0 ? (
            pedidosFiltrados.map((pedido) => (
              <div
                key={pedido.id}
                style={{
                  padding: 16,
                  border: "1px solid #e5e7eb",
                  borderRadius: 12,
                  background: "white",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  marginBottom: 16,
                }}
              >
                <h3 style={{ margin: 0 }}>Pedido #{pedido.id}</h3>
                <div style={{ color: "#6b7280", marginTop: 4 }}>
                  Cliente: <strong style={{ color: "#111827" }}>{pedido.cliente}</strong>{" "}
                  &nbsp;•&nbsp; Obra: <strong style={{ color: "#111827" }}>{pedido.obra}</strong>
                </div>

                <div style={{ marginTop: 16 }}>
                  <Timeline statusAtual={pedido.status} />
                </div>

                <div style={{ display: "grid", gap: 8, marginTop: 16 }}>
                  <div>
                    <strong>Modelo:</strong> {pedido.modelo}
                  </div>
                  <div>
                    <strong>Status atual:</strong> {pedido.status}
                  </div>
                  <div>
                    <strong>Previsão de entrega:</strong>{" "}
                    {new Date(pedido.previsaoEntrega).toLocaleDateString()}
                  </div>
                  <div>
                    <strong>Responsável atual:</strong> {pedido.responsavelAtual}
                  </div>
                  <div>
                    <strong>Observações:</strong> {pedido.observacoes}
                  </div>
                </div>

                {/* BOTão DE VER HISTÓRICO - Agora abre o modal */}
                <div style={{ marginTop: 16 }}>
                  <button
                    onClick={() => setOpenHistoryFor(pedido.id)} // Abrir o modal
                    style={{
                      padding: "8px 16px", borderRadius: 6, border: "1px solid #041c44", 
                      background: "#041c44", 
                      color: "white", 
                      cursor: "pointer", fontWeight: "bold", 
                      display: "flex", alignItems: "center", gap: 8
                    }}
                  >
                    Ver Histórico
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", color: "#6b7280" }}>
              Nenhum pedido encontrado com os filtros selecionados.
            </p>
          )}

          {/* observação */}
          <div style={{ fontSize: 12, color: "#6b7280" }}>
            * Lead time mínimo considerado para instalação: 30 dias. Itens
            importados: 60–90 dias (para efeito de planejamento na venda).
          </div>
        </div>
      </div>
    
    {/* ==================================================================== */}
    {/* MODAL DE HISTÓRICO - Aparece se openHistoryFor não for nulo */}
    {/* ==================================================================== */}
    {currentPedido && (
        <div style={modalOverlayStyle} onClick={() => setOpenHistoryFor(null)}>
            <div 
                // Aplica a classe de customização da scrollbar
                className="custom-scrollbar"
                style={modalContentStyle} 
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15, paddingBottom: 10, borderBottom: '1px solid #ddd' }}>
                    <strong>Histórico do Pedido #{currentPedido.id} - {currentPedido.obra}</strong>
                    <button
                        onClick={() => setOpenHistoryFor(null)}
                        style={{
                            padding: "6px 12px", borderRadius: 6, border: "1px solid #041e42", // CORRIGIDO PARA #041E42
                            background: "#041e42", color: "white", cursor: "pointer", 
                            fontSize: '0.9em', fontWeight: 'bold'
                        }}
                    >
                        Fechar
                    </button>
                </div>

                {/* Renderiza o histórico com o status atual para agrupamento */}
                <OrderHistory
                    history={currentPedido.history}
                    currentStatus={currentPedido.status}
                />
            </div>
        </div>
    )}
    {/* ==================================================================== */}

    </div>
  );
}