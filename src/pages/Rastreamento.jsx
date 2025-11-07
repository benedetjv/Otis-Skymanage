import React, { useMemo, useState, useEffect } from "react";
import Timeline from "../components/Timeline";
import { FaMapMarkerAlt, FaChevronUp, FaChevronDown, FaCommentDots, FaExclamationTriangle, FaTimes, FaUserCircle, FaPaperPlane, FaTools, FaReply, FaCheckCircle, FaClipboardList, FaCheck, FaBan, FaArrowRight } from "react-icons/fa"; 
import { PEDIDOS as MOCK_PEDIDOS } from "../data/mockPedidos"; 
import OrderHistory from "../components/OrderHistory"; 

// =============================================================
// MOCKS MOVIDOS PARA O TOPO 
// =============================================================
const FAKE_USERS_CONTEXT = {
    'RESP_GERAL': { id: 'user_resp_geral', role: 'RESP_GERAL', name: 'Ana Geral Silveira' },
    'RESP_VENDA': { id: 'user_resp_venda', role: 'RESP_VENDA', name: 'João Vendas' },
    'RESP_FABRICACAO': { id: 'user_resp_fab', role: 'RESP_FABRICACAO', name: 'Maria Fabricação' },
    // Adicionamos o Cliente para teste
    'CLIENTE': { id: 'user_client', role: 'CLIENTE', name: 'Empresa Alfa' },
};

// 🔑 MOCK ATUALIZADO: DEFININDO O USUÁRIO LOGADO COMO 'EMPRESA ALFA' para testar a funcionalidade
const mockAuthUser = FAKE_USERS_CONTEXT['CLIENTE']; 
const useAuth = () => ({ user: mockAuthUser, loading: false }); 
// =============================================================


// CHAVE DE PERSISTÊNCIA GLOBAL
const LOCAL_STORAGE_PEDIDOS_KEY = 'otis_pedidos_rastreamento';

// DEFINIÇÃO DO ActionButton 
const ActionButton = ({ icon, label, type = 'button', onClick, color = '#041c44', style = {} }) => (
    <button
        onClick={onClick}
        type={type}
        style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 8, padding: '8px 16px', borderRadius: 6,
            backgroundColor: color, color: 'white',
            border: 'none', cursor: 'pointer', fontWeight: 'bold',
            transition: 'background 0.2s', 
            ...style 
        }}
    >
        {icon} {label}
    </button>
);


// FUNÇÃO DE PERSISTÊNCIA (PARA ATUALIZAR O HISTÓRICO COM COMENTÁRIOS)
const updatePedidoHistory = (pedidoId, newHistoryEntry, isAlert = false, replyToId = null, statusTag = null, originalLogTitle = null) => {
    
    const { user } = useAuth();
    if (!user || !user.name) {
        console.error("Erro: Usuário não autenticado ou nome ausente.");
        return false;
    }
    
    // GARANTE que o array é lido corretamente ou inicializado
    let existingPedidos = [];
    try {
        existingPedidos = JSON.parse(localStorage.getItem(LOCAL_STORAGE_PEDIDOS_KEY) || '[]');
    } catch (e) {
        console.error("Erro ao ler localStorage:", e);
        existingPedidos = [];
    }
    
    const pedidoIndex = existingPedidos.findIndex(p => p.id === pedidoId);
    
    if (pedidoIndex !== -1) {
        // Obter o label da ação para comentários
        let actionLabel = newHistoryEntry.title || "Novo Comentário"; 
        if (replyToId) actionLabel = newHistoryEntry.title || "Resposta Rápida";
        if (isAlert) actionLabel = newHistoryEntry.title || "ALERTA DE ADMIN";
        
        // CORREÇÃO: Puxa o título original do log avaliado para o actionLabel
        if (statusTag) actionLabel = `AVALIAÇÃO ${statusTag} em: ${originalLogTitle || 'Log Antigo'}`; 

        const entry = {
            id: `cmt-${Date.now()}`,
            step: existingPedidos[pedidoIndex].status, 
            timestamp: new Date().toISOString(),
            author: user.name, // 🔑 CORREÇÃO: Usa o nome dinâmico do usuário logado
            action: actionLabel, // Agora 'action' é o título (ou label)
            details: newHistoryEntry.details || newHistoryEntry.action, // 'details' é o corpo/detalhe
            isAlert: isAlert, 
            replyTo: replyToId, // Injeta o ID do item pai (se for resposta)
            statusTag: statusTag, // Tag de status para exibição
            actionLabel: actionLabel, 
        };
        
        existingPedidos[pedidoIndex].history.push(entry);
        
        localStorage.setItem(LOCAL_STORAGE_PEDIDOS_KEY, JSON.stringify(existingPedidos));
        
        // Dispara o evento para o useEffect recarregar
        window.dispatchEvent(new CustomEvent('newPedidoCreated'));
        return true;
    }
    return false;
};


// Função auxiliar para garantir que todos os logs tenham as chaves necessárias
const processPedidos = (pedidosArray) => {
    return pedidosArray.map(p => ({
        ...p,
        id: typeof p.id === 'number' ? p.id.toString() : p.id,
        history: (p.history || []).map(log => ({
            ...log,
            // GARANTE que todos os logs de MOCK/Antigos tenham estas chaves
            statusTag: log.statusTag || null,
            replyTo: log.replyTo || null,
            isAlert: log.isAlert || false,
            // CORREÇÃO: Se não tiver actionLabel, usa o campo 'action' como actionLabel
            actionLabel: log.actionLabel || log.action, 
            // Se for um log do mock, usa a action como details se details não existir
            details: log.details || log.action
        }))
    }));
};


// FUNÇÃO PARA CARREGAR PEDIDOS DO MOCK E DO LOCALSTORAGE 
const loadPedidosFromStorage = () => {
    // 1. Obtém mocks filtrados (sem 1001 e 1002)
    const filteredMockPedidos = MOCK_PEDIDOS.filter(p => 
        !p.id.toString().startsWith('1001') && !p.id.toString().startsWith('1002')
    );
    
    let storedPedidosRaw = localStorage.getItem(LOCAL_STORAGE_PEDIDOS_KEY);
    let finalPedidosMap = new Map();

    // Adiciona todos os Mocks ao mapa inicial
    filteredMockPedidos.forEach(p => finalPedidosMap.set(p.id.toString(), p));

    if (storedPedidosRaw) {
        let persistedPedidos = [];
        try {
            persistedPedidos = JSON.parse(storedPedidosRaw);
        } catch (e) {
            console.error("Erro ao parsear persistedPedidos:", e);
            persistedPedidos = [];
        }
        
        // Filtra persistidos (sem 1001 e 1002)
        persistedPedidos = persistedPedidos.filter(p => 
            !p.id.toString().startsWith('1001') && !p.id.toString().startsWith('1002')
        );
        
        // Sobrescreve os Mocks no mapa com a versão do LocalStorage
        persistedPedidos.forEach(p => {
            finalPedidosMap.set(p.id.toString(), p);
        });
        
        // Atualiza o LocalStorage com a lista limpa e mais recente (versão do localStorage)
        localStorage.setItem(LOCAL_STORAGE_PEDIDOS_KEY, JSON.stringify(Array.from(finalPedidosMap.values())));
        
    } else {
        // Se não houver localStorage, inicializa com o Mock filtrado
        localStorage.setItem(LOCAL_STORAGE_PEDIDOS_KEY, JSON.stringify(filteredMockPedidos));
    }
    
    // Converte o mapa de volta para um array
    let allPedidos = Array.from(finalPedidosMap.values());
    
    // PROCESSA TODOS OS PEDIDOS ANTES DE RETORNAR para garantir as chaves de inicialização
    return processPedidos(allPedidos);
};


const modalOverlayStyle = {
// ... (código CSS)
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

const modalContentStyle = {
// ... (código CSS)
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

// -------------------------------------------------------------
// MODAL DE COMENTÁRIO/RESPOSTA
// -------------------------------------------------------------

const CommentModal = ({ pedidoId, onClose, onCommentSubmit, currentStepLabel, targetEntry }) => {
    const { user } = useAuth();
    // Apenas RESP_GERAL pode marcar como Alerta Crítico
    const isAdmin = user && user.role === 'RESP_GERAL';
    
    // Se for uma resposta, preenche a caixa de texto com a referência
    const initialBody = targetEntry ? `Em resposta a ${targetEntry.author}:\n\n` : '';
    
    // NOVO ESTADO: Título para o novo comentário
    const [commentTitle, setCommentTitle] = useState(targetEntry ? `Resposta a ${targetEntry.actionLabel}` : ''); 
    const [commentBody, setCommentBody] = useState(initialBody);
    const [isAlert, setIsAlert] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (commentBody.trim().length < 5) {
            alert("O corpo do comentário deve ter pelo menos 5 caracteres.");
            return;
        }
        if (commentTitle.trim().length < 3) {
            alert("O título do comentário deve ter pelo menos 3 caracteres.");
            return;
        }

        onCommentSubmit(
            pedidoId, 
            {
                author: user.name, // 🔑 CORRETO
                title: commentTitle.trim(), // Título customizado
                action: commentBody.trim(), // Corpo da mensagem
                details: commentBody.trim(),
            }, 
            isAlert, 
            targetEntry ? targetEntry.id : null
        );
        
        onClose(); 
    };

    return (
        <div style={modalOverlayStyle}>
            <div 
                style={{ ...modalContentStyle, maxWidth: 600 }}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ddd', paddingBottom: 10, marginBottom: 15 }}>
                    <h4 style={{ margin: 0, color: '#041c44' }}>
                        <FaCommentDots /> {targetEntry ? `Responder: ${targetEntry.author}` : 'Adicionar Novo Comentário/Alerta'}
                    </h4>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}><FaTimes /></button>
                </div>

                {targetEntry && (
                    <blockquote style={{ borderLeft: '4px solid #4285f4', paddingLeft: 10, margin: '0 0 15px 0', fontSize: '0.9em', background: '#f0f8ff' }}>
                        <p style={{ margin: 0, fontWeight: 'bold' }}>Referência ({targetEntry.author}): {targetEntry.actionLabel}</p>
                        <p style={{ margin: 0, fontStyle: 'italic', maxHeight: '50px', overflow: 'hidden' }}>{targetEntry.details}</p>
                    </blockquote>
                )}

                <form onSubmit={handleSubmit}>
                    {/* CAMPO: Título */}
                    <input
                        type="text"
                        value={commentTitle}
                        onChange={(e) => setCommentTitle(e.target.value)}
                        placeholder={targetEntry ? `Título da sua resposta (Ex: Confirmação Rápida)` : `Título do Novo Comentário/Alerta`}
                        style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', marginBottom: 10, fontWeight: 'bold' }}
                        required
                    />

                    {/* CORPO DA MENSAGEM */}
                    <textarea
                        value={commentBody}
                        onChange={(e) => setCommentBody(e.target.value)}
                        rows="5"
                        placeholder="Detalhes da sua anotação ou resposta..."
                        style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', resize: 'vertical', marginBottom: 10 }}
                        required
                    />
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        
                        {isAdmin && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: isAlert ? '#db4437' : '#041c44' }}>
                                <input type="checkbox" id="alertCheckbox" checked={isAlert} onChange={(e) => setIsAlert(e.target.checked)} style={{ transform: 'scale(1.2)' }}/>
                                <label htmlFor="alertCheckbox" style={{ fontWeight: 600, fontSize: '0.9em' }}>
                                    <FaExclamationTriangle style={{ color: isAlert ? '#db4437' : '#f4b400', marginRight: 5 }} /> 
                                    Marcar como Alerta Crítico
                                </label>
                            </div>
                        )}
                        
                        <ActionButton 
                            icon={<FaPaperPlane />} 
                            label={isAdmin && isAlert ? 'Enviar Alerta' : 'Enviar Comentário'} 
                            type="submit" 
                            color={isAdmin && isAlert ? '#db4437' : '#4285f4'} 
                            style={{ marginLeft: 'auto', minWidth: '150px' }}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};


// -------------------------------------------------------------
// COMPONENTE PRINCIPAL RASTREAMENTO
// -------------------------------------------------------------

export default function Rastreamento() {
    const { user } = useAuth();
    // 🔒 Checagem mantida apenas para controlar o botão de alerta.
    const isRESP_GERAL = user && user.role === 'RESP_GERAL'; 
    
    const scrollbarStyles = `
    .custom-scrollbar::-webkit-scrollbar-track { background-color: transparent; border-radius: 10px; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #909090; border-radius: 10px; }
    .custom-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
`;
    
    const [pedidos, setPedidos] = useState(() => loadPedidosFromStorage());
    const [openHistoryFor, setOpenHistoryFor] = useState(null); 
    const [isCommentModalOpen, setIsCommentModalOpen] = useState(false); 
    const [targetEntry, setTargetEntry] = useState(null); 

    // Efeito para escutar o evento de criação de novo pedido OU novo comentário
    useEffect(() => {
        const handleUpdate = () => {
            setPedidos(loadPedidosFromStorage()); 
        };
        window.addEventListener('newPedidoCreated', handleUpdate);
        
        return () => {
            window.removeEventListener('newPedidoCreated', handleUpdate);
        };
    }, []);

    // Função de Submissão de Comentário (passada para AddComment)
    const handleCommentSubmit = (pedidoId, newEntry, isAlert, replyToId) => {
        // A checagem de autorização foi removida. Todos podem salvar.
        const success = updatePedidoHistory(pedidoId, newEntry, isAlert, replyToId, null, null); 
        if (!success) {
            console.error("Falha na submissão de comentário.");
        }
        setIsCommentModalOpen(false); // Fecha o modal após o sucesso
        setTargetEntry(null);
    };

    // Função para abrir o modal de comentário/resposta (será passada ao OrderHistory)
    const openCommentModal = (entry = null) => {
        if (!openHistoryFor) return;
        
        setTargetEntry(entry);
        setIsCommentModalOpen(true);
    };
    
    // Funções de Ação no Balão do Histórico (Mock)
    const handleActionOnEntry = (action, entry) => {
        // REMOVIDA A CHECAGEM DE RESTRICÃO: Todos podem realizar as ações
        
        if (action === 'reply') {
            const currentPedido = getPedidoById(openHistoryFor);
            if(currentPedido) { 
                setOpenHistoryFor(currentPedido.id); 
                openCommentModal(entry); // Abre o modal em modo de resposta
            }
        } else if (action === 'concluido' || action === 'pendente' || action === 'critico') {
            // Simula a adição da avaliação ao histórico
            const currentPedido = getPedidoById(openHistoryFor); 
            if(!currentPedido) return; 
            
            const evaluation = action.toUpperCase();
            // Detalhes do log de avaliação
            const actionDetails = `Status do item de histórico (ID: ${entry.id}) foi marcado como ${evaluation} por ${user.name}.`; 
            
            updatePedidoHistory(
                currentPedido.id, 
                {
                    author: user.name, // 🔑 CORRIGIDO: Nome do usuário logado
                    title: `Avaliação: ${evaluation}`, // Título customizado para o log entry
                    action: actionDetails, // Corpo/Detalhes do log
                    details: actionDetails,
                }, 
                action === 'critico', 
                null, 
                evaluation, 
                // Passa o título do LOG que está sendo avaliado para ser exibido no log de avaliação
                entry.actionLabel || entry.action 
            ); 
        }
    };


    // Filtros e Memos (Mantido)
    const [filtroStatus, setFiltroStatus] = useState("");
    const [filtroCliente, setFiltroCliente] = useState("");
    const [filtroObra, setFiltroObra] = useState("");
    const [filtroPedido, setFiltroPedido] = useState("");
    const [filtroMesEntrega, setFiltroMesEntrega] = useState("");

    const pedidosFiltrados = useMemo(() => {
// ... (código do filtro mantido)
        return pedidos.filter((p) => {
            const matchStatus = filtroStatus ? p.status === filtroStatus : true;
            const matchCliente = filtroCliente ? p.cliente === filtroCliente : true;
            const matchObra = filtroObra ? p.obra === filtroObra : true;
            const pedidoIdBase = p.id.toString().split(' - ')[0]; 
            const matchPedido = filtroPedido ? pedidoIdBase.includes(filtroPedido) : true;
            
            let matchMesEntrega = true;
            if (filtroMesEntrega) {
                 if (p.previsaoEntrega && p.previsaoEntrega.includes('-')) {
                     const targetMonth = parseInt(filtroMesEntrega);
                     const dateFromIso = new Date(p.previsaoEntrega);
                     matchMesEntrega = dateFromIso instanceof Date && !isNaN(dateFromIso) && dateFromIso.getMonth() === targetMonth;
                 } else {
                     matchMesEntrega = false;
                 }
            }
            return matchStatus && matchCliente && matchObra && matchPedido && matchMesEntrega;
        });
    }, [pedidos, filtroStatus, filtroCliente, filtroObra, filtroPedido, filtroMesEntrega]);

    const statusUnicos = [...new Set(pedidos.map((p) => p.status))];
    const clientesUnicos = [...new Set(pedidos.map((p) => p.cliente))];
    const obrasUnicas = [...new Set(pedidos.map((p) => p.obra))];
    const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

    const getPedidoById = (pedidoId) => pedidos.find(p => p.id === pedidoId);
    const currentPedido = openHistoryFor ? getPedidoById(openHistoryFor) : null;
    
    const ETAPAS = ["Proposta", "Aprovação", "Execução", "Awarding", "Programação do Serviço", "Conclusão", "Feedback"];
    const currentStepLabel = currentPedido ? ETAPAS[ETAPAS.indexOf(currentPedido.status)] || currentPedido.status : "N/A";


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
                        {/* Outros filtros (Cliente, Obra, Pedido #, Mês de entrega) - Mantidos */}
                        <div>
                            <label style={{ fontWeight: 600, marginRight: 6 }}>Cliente:</label>
                            <select value={filtroCliente} onChange={(e) => setFiltroCliente(e.target.value)} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}>
                                <option value="">Todos</option>
                                {clientesUnicos.map((c) => (<option key={c}>{c}</option>))}
                            </select>
                        </div>
                        <div>
                            <label style={{ fontWeight: 600, marginRight: 6 }}>Obra:</label>
                            <select value={filtroObra} onChange={(e) => setFiltroObra(e.target.value)} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}>
                                <option value="">Todas</option>
                                {obrasUnicas.map((o) => (<option key={o}>{o}</option>))}
                            </select>
                        </div>
                        <div>
                            <label style={{ fontWeight: 600, marginRight: 6 }}>Pedido #:</label>
                            <input type="text" value={filtroPedido} onChange={(e) => setFiltroPedido(e.target.value)} placeholder="Digite o número do pedido" style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
                        </div>
                        <div>
                            <label style={{ fontWeight: 600, marginRight: 6 }}>Mês de entrega:</label>
                            <select value={filtroMesEntrega} onChange={(e) => setFiltroMesEntrega(e.target.value)} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}>
                                <option value="">Todos</option>
                                {meses.map((mes, index) => (<option key={mes} value={index}>{mes}</option>))}
                            </select>
                        </div>
                    </div>

                    {/* lista de pedidos filtrados */}
                    {pedidosFiltrados.length > 0 ? (
                        pedidosFiltrados.map((pedido) => (
                            <div
// ... (código JSX do cartão de pedido mantido)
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
                                        {pedido.previsaoEntrega && pedido.previsaoEntrega.includes('-')
                                            ? new Date(pedido.previsaoEntrega).toLocaleDateString()
                                            : pedido.previsaoEntrega || 'N/A'
                                        }
                                    </div>
                                    <div>
                                        <strong>Responsável atual:</strong> {pedido.responsavelAtual}
                                    </div>
                                    <div>
                                        <strong>Observações:</strong> {pedido.observacoes}
                                    </div>
                                </div>

                                {/* ALINHAMENTO DO BOTÃO HISTÓRICO À ESQUERDA */}
                                <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-start', gap: 10 }}>
                                    <button
                                        onClick={() => setOpenHistoryFor(pedido.id)}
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
            {/* MODAL PRINCIPAL DO HISTÓRICO*/}
            {/* ==================================================================== */}
            {currentPedido && (
                <div style={modalOverlayStyle} onClick={() => setOpenHistoryFor(null)}>
                    <div 
                        className="custom-scrollbar"
                        style={modalContentStyle} 
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15, paddingBottom: 10, borderBottom: '1px solid #ddd' }}>
                            <strong>Histórico do Pedido #{currentPedido.id} - {currentPedido.obra}</strong>
                            <button
                                onClick={() => setOpenHistoryFor(null)}
                                style={{
                                    padding: "6px 12px", borderRadius: 6, border: "1px solid #041e42",
                                    background: "#041e42", color: "white", cursor: "pointer", 
                                    fontSize: '0.9em', fontWeight: 'bold'
                                }}
                            >
                                <FaTimes style={{marginRight: 5}} /> Fechar
                            </button>
                        </div>
                        
                        {/* Histórico do Pedido (AGORA INTERATIVO) */}
                        <OrderHistory
                            history={currentPedido.history}
                            currentStatus={currentPedido.status}
                            onEntryAction={handleActionOnEntry} 
                        />
                        
                        {/* 🔑 BOTÃO AGORA DISPONÍVEL PARA TODOS */}
                        <div style={{ marginTop: 20, paddingTop: 15, borderTop: '1px solid #eee' }}>
                             <ActionButton
                                icon={<FaCommentDots />}
                                label="Adicionar Novo Comentário/Alerta"
                                onClick={() => openCommentModal(null)}
                                color="#4285f4"
                                style={{ minWidth: '250px' }}
                            />
                        </div>
                        
                    </div>
                </div>
            )}
            
            {/* ==================================================================== */}
            {/* MODAL DE COMENTÁRIO/RESPOSTA (Sobrecarga) */}
            {/* ==================================================================== */}
            {isCommentModalOpen && openHistoryFor && (
                <CommentModal 
                    pedidoId={openHistoryFor} 
                    onClose={() => {setIsCommentModalOpen(false); setTargetEntry(null);}} 
                    onCommentSubmit={handleCommentSubmit}
                    currentStepLabel={currentStepLabel}
                    targetEntry={targetEntry}
                />
            )}
        </div>
    );
}