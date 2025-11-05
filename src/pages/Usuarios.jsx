import React, { useState, useEffect } from "react";
import { FaUsers, FaTimes, FaUserAlt, FaCheckCircle, FaClipboardList, FaPlus, FaPhone, FaMapMarkerAlt, FaChartLine } from "react-icons/fa";


const MOCK_LOGGED_IN_USER = { credential: 'ADMIN_00' }; 

const USUARIOS_INICIAIS = [
    { id: 1, nome: "Alan Carlos", cargo: "Técnico(a) de Manutenção", email: "alan.carlos@otis.com", telefone: "(11) 98765-4321", filial: "São Paulo", status: "Ativo", endereco: "Rua das Técnicas, 100" },
    { id: 2, nome: "Akira Teruya", cargo: "Engenheiro(a) de Projetos", email: "akira.teruya@otis.com", telefone: "(21) 98765-1234", filial: "Rio de Janeiro", status: "Ativo", endereco: "Av. dos Projetos, 200" },
    { id: 3, nome: "Pedro Dalmas", cargo: "Supervisor(a) de Fabricação", email: "pedro.dalmas@otis.com", telefone: "(31) 98765-5678", filial: "Belo Horizonte", status: "Férias", endereco: "Alameda da Fábrica, 300" },
    { id: 4, nome: "João Benedet", cargo: "Supervisor(a) de Instalações", email: "joao.benedet@otis.com", telefone: "(41) 98765-9012", filial: "Curitiba", status: "Ativo", endereco: "Rua das Montagens, 400" },
    { id: 5, nome: "Fabrício Magoga", cargo: "Atendimento ao Cliente", email: "fabricio.magoga@otis.com", telefone: "(51) 98765-3456", filial: "Porto Alegre", status: "Ativo", endereco: "Av. dos Clientes, 500" },
    { id: 6, nome: "Mariana Silva", cargo: "Técnico(a) de Manutenção", email: "mariana.silva@otis.com", telefone: "(11) 98765-1122", filial: "São Paulo", status: "Ativo", endereco: "Rua das Técnicas, 101" },
    { id: 7, nome: "Lucas Pereira", cargo: "Engenheiro(a) de Projetos", email: "lucas.pereira@otis.com", telefone: "(21) 98765-3344", filial: "Rio de Janeiro", status: "Ativo", endereco: "Av. dos Projetos, 201" },
    { id: 8, nome: "Carla Souza", cargo: "Supervisor(a) de Instalações", email: "carla.souza@otis.com", telefone: "(31) 98765-5566", filial: "Belo Horizonte", status: "Licença", endereco: "Rua das Montagens, 401" },
    { id: 9, nome: "Rafael Costa", cargo: "Atendimento ao Cliente", email: "rafael.costa@otis.com", telefone: "(41) 98765-7788", filial: "Curitiba", status: "Ativo", endereco: "Av. dos Clientes, 501" },
    { id: 10, nome: "Juliana Lima", cargo: "Técnico(a) de Manutenção", email: "juliana.lima@otis.com", telefone: "(51) 98765-9900", filial: "Porto Alegre", status: "Ativo", endereco: "Rua das Técnicas, 102" },
    { id: 11, nome: "Thiago Almeida", cargo: "Engenheiro(a) de Projetos", email: "thiago.almeida@otis.com", telefone: "(11) 98765-1011", filial: "São Paulo", status: "Ativo", endereco: "Av. dos Projetos, 202" },
    { id: 12, nome: "Fernanda Oliveira", cargo: "Supervisor(a) de Fabricação", email: "fernanda.oliveira@otis.com", telefone: "(21) 98765-1213", filial: "Rio de Janeiro", status: "Ativo", endereco: "Alameda da Fábrica, 302" },
    { id: 13, nome: "Gustavo Mendes", cargo: "Atendimento ao Cliente", email: "gustavo.mendes@otis.com", telefone: "(31) 98765-1415", filial: "Belo Horizonte", status: "Ativo", endereco: "Av. dos Clientes, 503" },
    { id: 14, nome: "Beatriz Santos", cargo: "Técnico(a) de Manutenção", email: "beatriz.santos@otis.com", telefone: "(41) 98765-1617", filial: "Curitiba", status: "Ativo", endereco: "Rua das Técnicas, 103" },
    { id: 15, nome: "Ricardo Ferreira", cargo: "Supervisor(a) de Instalações", email: "ricardo.ferreira@otis.com", telefone: "(51) 98765-1819", filial: "Porto Alegre", status: "Ativo", endereco: "Rua das Montagens, 403" },
    { id: 16, nome: "Camila Rocha", cargo: "Engenheiro(a) de Projetos", email: "camila.rocha@otis.com", telefone: "(11) 98765-2021", filial: "São Paulo", status: "Ativo", endereco: "Av. dos Projetos, 204" },
    { id: 17, nome: "Diego Barbosa", cargo: "Técnico(a) de Manutenção", email: "diego.barbosa@otis.com", telefone: "(21) 98765-2223", filial: "Rio de Janeiro", status: "Ativo", endereco: "Rua das Técnicas, 104" },
    { id: 18, nome: "Larissa Gomes", cargo: "Atendimento(a) ao Cliente", email: "larissa.gomes@otis.com", telefone: "(31) 98765-2425", filial: "Belo Horizonte", status: "Ativo", endereco: "Av. dos Clientes, 505" },
    { id: 19, nome: "Vinicius Ramos", cargo: "Supervisor(a) de Fabricação", email: "vinicius.ramos@otis.com", telefone: "(41) 98765-2627", filial: "Curitiba", status: "Ativo", endereco: "Alameda da Fábrica, 305" },
    { id: 20, nome: "Patrícia Dias", cargo: "Engenheiro(a) de Projetos", email: "patricia.dias@otis.com", telefone: "(51) 98765-2829", filial: "Porto Alegre", status: "Ativo", endereco: "Av. dos Projetos, 206" },
    { id: 21, nome: "Eduardo Nogueira", cargo: "Técnico(a) de Manutenção", email: "eduardo.nogueira@otis.com", telefone: "(11) 98765-3031", filial: "São Paulo", status: "Ativo", endereco: "Rua das Técnicas, 106" },
    { id: 22, nome: "João Nogueira", cargo: "Técnico(a) de Manutenção", email: "joao.nogueira@otis.com", telefone: "(11) 98765-1234", filial: "São Paulo", status: "Ativo", endereco: "Rua do Serviço, 10" },
    { id: 23, nome: "Ana Silveira", cargo: "Supervisor(a) de Instalações", email: "ana.silveira@otis.com", telefone: "(11) 98765-5678", filial: "São Paulo", status: "Ativo", endereco: "Av. dos Supervisores, 20" },
    { id: 24, nome: "Maria Oliveira", cargo: "Técnico(a) de Manutenção", email: "maria.oliveria@otis.com", telefone: "(21) 98765-9012", filial: "Rio de Janeiro", status: "Ativo", endereco: "Rua do Serviço, 11" },
    { id: 25, nome: "Paulo Souza", cargo: "Técnico(a) de Manutenção", email: "paulo.souza@otis.com", telefone: "(31) 98765-3456", filial: "Belo Horizonte", status: "Ativo", endereco: "Rua do Serviço, 12" },
    { id: 26, nome: "Lúcia Mendes", cargo: "Supervisor(a) de Fabricação", email: "lucia.mendes@otis.com", telefone: "(41) 98765-7890", filial: "Curitiba", status: "Ativo", endereco: "Alameda da Fábrica, 33" },
    { id: 27, nome: "Felipe Castro", cargo: "Técnico(a) de Manutenção", email: "felipe.castro@otis.com", telefone: "(51) 98765-2109", filial: "Porto Alegre", status: "Ativo", endereco: "Rua do Serviço, 13" },
    { id: 28, nome: "Sérgio Ramos", cargo: "Supervisor(a) de Instalações", email: "sergio.ramos@otis.com", telefone: "(11) 98765-4567", filial: "São Paulo", status: "Ativo", endereco: "Av. dos Supervisores, 22" },
    { id: 29, nome: "Rita Farias", cargo: "Supervisor(a) de Instalações", email: "rita.farias@otis.com", telefone: "(21) 98765-8901", filial: "Rio de Janeiro", status: "Ativo", endereco: "Av. dos Supervisores, 23" },
    { id: 30, nome: "Henrique Dantas", cargo: "Engenheiro(a) de Projetos", email: "henrique.dantas@otis.com", telefone: "(31) 98765-0987", filial: "Belo Horizonte", status: "Ativo", endereco: "Av. dos Projetos, 20" },
];

const CODIGOS_CARGO = {
    "Técnico(a) de Manutenção": "TM-01",
    "Engenheiro(a) de Projetos": "EP-02",
    "Supervisor(a) de Fabricação": "SF-03",
    "Supervisor(a) de Instalações": "SI-04",
    "Atendimento ao Cliente": "AC-05",
};

// Dados fictícios de detalhes (Base inicial para o localStorage)
const USER_DETAILS = USUARIOS_INICIAIS.reduce((acc, user) => {
    let details;
    let score = 0;
    
    let baseScore = 75; 
    switch (user.cargo) {
        case "Técnico de Manutenção": baseScore = 88; break;
        case "Engenheiro de Projetos": baseScore = 95; break;
        case "Supervisor de Fabricação": baseScore = 91; break;
        case "Supervisor de Instalações": baseScore = 83; break;
        case "Atendimento ao Cliente": baseScore = 98; break;
        default: baseScore = 75; break;
    }

    // Lógica para gerar scores iniciais
    const hash = user.id * 13; 
    const variation = (hash % 9) - 4; 
    score = Math.round(baseScore + variation); 
    score = Math.min(99, Math.max(70, score)); 

    const isHighPerformer = (user.id % 3 === 0);
    const isOdd = user.id % 2 !== 0;

    // ... (Definição dos detalhes baseados no cargo) ...
    switch (user.cargo) {
        case "Técnico de Manutenção":
            details = {
                destaques: [
                    "Especialista em cabos de tração", 
                    isOdd ? "Rápida solução de falhas elétricas (MTR: 2h)" : "Zero acidentes em 5 anos (Referência em SST)", 
                    "Certificação em Gen2 Pulse"
                ],
                metas: [ 
                    "Reduzir tempo médio de reparo em 10%", 
                    isHighPerformer ? "Treinar novos técnicos na região Sul" : "Atingir 100% de conformidade em inspeções de segurança", 
                    "Focar em relatórios digitais"
                ],
                anotacoes: isOdd ? "Recomendado para plantões de emergência; excelente feedback de clientes no local." : "Necessita de foco em relatórios digitais. Recomendado para manutenção de rotina.",
                performance: { 
                    chamadosResolvidos: 85, mediaTempoResposta: "1.5h", CSAT: "92%",
                    badges: ["Medalha de Agilidade", "Excelência em Manutenção"]
                }
            };
            break;
        case "Engenheiro de Projetos":
            details = {
                destaques: [
                    isOdd ? "Conhecimento avançado em Skyrise (Projetos > 150m)" : "Liderou 3 projetos de arranha-céus no último ano", 
                    "Especialista em otimização de espaço", 
                    isHighPerformer ? "Vencedor do prêmio de Inovação" : "Alto domínio de software BIM/CAD"
                ],
                metas: [
                    "Finalizar certificação LEED do projeto Alpha", 
                    isOdd ? "Integrar BIM a 100% dos novos projetos" : "Reduzir custos de material em 7%", 
                    "Desenvolver nova solução de modernização"
                ],
                anotacoes: isOdd ? "Excelente domínio de software de simulação. Ótimo para projetos customizados." : "Próximo a ser promovido; foco em grandes projetos de infraestrutura.",
                performance: { 
                    projetosFinalizados: 6, conformidadeOrcamentaria: "98%", satisfacaoCliente: "95%",
                    badges: ["Inovador do Ano", "Mestre em BIM/CAD"]
                }
            };
            break;
        case "Supervisor de Fabricação":
            details = {
                destaques: [
                    "Recorde de produção de painéis", 
                    isOdd ? "Melhoria contínua na linha de montagem (OEE > 90%)" : "Liderança inspiradora", 
                    "Especialista em processos de qualidade ISO"
                ],
                metas: [
                    "Diminuir o desperdício em 5%", 
                    isOdd ? "Implementar novo sistema de controle de qualidade" : "Melhorar ergonomia do chão de fábrica", 
                    "Reduzir lead time em 1 dia"
                ],
                anotacoes: "Conhecimento profundo dos processos de produção OTIS; alta capacidade de resolução de problemas de linha.",
                performance: { 
                    eficienciaOEE: "92%", qualidade: "99.8%", treinamentoEquipe: 12,
                    badges: ["Líder de Produção", "Zero Desperdício"]
                }
            };
            break;
        case "Supervisor de Instalações":
            details = {
                destaques: [
                    "Instalação mais rápida em 2024", 
                    isOdd ? "Negociação eficiente com sindicatos" : "Gerenciamento eficaz de equipes externas", 
                    isHighPerformer ? "Reconhecimento por segurança" : "Alta conformidade regulatória"
                ],
                metas: [
                    "Garantir 98% de satisfação do cliente", 
                    isOdd ? "Mentorar 3 novos líderes" : "Finalizar 100% dos projetos no orçamento", 
                    "Desenvolver checklist de segurança pré-instalação"
                ],
                anotacoes: "Ótimo gerenciamento de riscos no canteiro de obras; prioriza sempre a segurança.",
                performance: { 
                    tempoMedioInstalacao: "15 dias", conformidadeSeguranca: "100%", aceiteCliente: "99%",
                    badges: ["Capacete de Ouro", "Mestre em Logística"]
                }
            };
            break;
        case "Atendimento ao Cliente":
            details = {
                destaques: [
                    "Maior índice de resolução no primeiro contato (First Call Resolution)", 
                    isOdd ? "Melhor avaliado pelos clientes" : "Domínio em sistemas de CRM", 
                    "Especialista em gerenciamento de crise"
                ],
                metas: [
                    "Atingir 95% de satisfação nas pesquisas de CSAT", 
                    isOdd ? "Criação de FAQs e base de conhecimento" : "Reduzir o tempo de espera telefônica em 20%", 
                    "Aprender Espanhol para suporte regional"
                ],
                anotacoes: "Extremamente paciente e empático; fundamental para retenção de clientes de grande porte.",
                performance: { 
                    FCR: "90%", CSAT: "96%", chamadosAbertos: 150,
                    badges: ["Estrela do Suporte", "Embaixador do Cliente"]
                }
            };
            break;
        default:
            details = { destaques: ["Geralista eficiente"], metas: ["Integrar-se totalmente à equipe"], anotacoes: "Nenhuma informação adicional disponível.", performance: { badges: [] } };
    }
    
    details.performance.hrdScore = score; 
    details.performance.lastFeedback = null; // Inicializa com null
    acc[user.id] = details;
    return acc;
}, {});


// Função para carregar os dados detalhados (priorizando o localStorage)
const loadUsersData = () => {
    // Carrega o que está no localStorage ou usa o mock inicial.
    const storedDetails = JSON.parse(localStorage.getItem('USER_DETAILS_STORAGE_KEY'));
    const initialData = storedDetails || USER_DETAILS;
    // Garante que o localStorage seja inicializado se não estiver.
    if (!storedDetails) {
        localStorage.setItem('USER_DETAILS_STORAGE_KEY', JSON.stringify(initialData));
    }
    return initialData;
};


// -------------------------------------------------------------------
// COMPONENTE 1: MODAL PARA ADICIONAR NOVO USUÁRIO
// (Mantido, mas simplificado para o escopo)
// -------------------------------------------------------------------
const NewUserModal = ({ isOpen, onClose, onAdd, lastId }) => {
    const [nome, setNome] = useState('');
    const [cargo, setCargo] = useState(Object.keys(CODIGOS_CARGO)[0]);
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [filial, setFilial] = useState('São Paulo');
    const [status, setStatus] = useState('Ativo');
    const [endereco, setEndereco] = useState(''); 

    if (!isOpen) return null;

    const cargosDisponiveis = Object.keys(CODIGOS_CARGO);
    const filiaisDisponiveis = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Porto Alegre"];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nome || !cargo || !email || !telefone || !filial || !status) {
            alert("Por favor, preencha todos os campos obrigatórios.");
            return;
        }

        const novoUsuario = {
            id: lastId + 1,
            nome,
            cargo,
            email,
            telefone,
            filial,
            status,
            endereco,
        };

        onAdd(novoUsuario);
        onClose(); 
    };

    return (
        <div 
            style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", 
                    background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", 
                    alignItems: "center", zIndex: 9999 }}
            onClick={onClose}
        >
            <div 
                style={{ background: "white", padding: 24, borderRadius: 12, 
                        minWidth: 450, maxWidth: 600, position: "relative",
                        boxShadow: '0 5px 15px rgba(0,0,0,0.3)' }}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: '1px solid #ddd', paddingBottom: 10, marginBottom: 20 }}>
                    <h3 style={{ margin: 0 }}>Adicionar Novo Usuário</h3>
                    <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: '#333' }}><FaTimes /></button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {/* Campos do formulário... (mantidos) */}
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div style={{ flex: 1 }}><label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Nome:</label><input type="text" value={nome} onChange={(e) => setNome(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} /></div>
                        <div style={{ flex: 1 }}><label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>E-mail:</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} /></div>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div style={{ flex: 1 }}><label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Cargo:</label><select value={cargo} onChange={(e) => setCargo(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}>{cargosDisponiveis.map(c => (<option key={c} value={c}>{c}</option>))}</select></div>
                        <div style={{ flex: 1 }}><label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Telefone:</label><input type="text" value={telefone} onChange={(e) => setTelefone(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} placeholder="(XX) XXXXX-XXXX"/></div>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div style={{ flex: 1 }}><label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Filial:</label><select value={filial} onChange={(e) => setFilial(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}>{filiaisDisponiveis.map(f => (<option key={f} value={f}>{f}</option>))}</select></div>
                        <div style={{ flex: 1 }}><label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Status:</label><select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}><option value="Ativo">Ativo</option><option value="Férias">Férias</option><option value="Licença">Licença</option><option value="Inativo">Inativo</option></select></div>
                    </div>
                    <div><label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Endereço (Opcional):</label><input type="text" value={endereco} onChange={(e) => setEndereco(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} placeholder="Rua, número, bairro..."/></div>

                    <div style={{ textAlign: 'right', marginTop: 15 }}>
                        <button type="submit" style={{ background: "#041c44", color: "white", padding: "8px 16px", borderRadius: 6, border: "none", cursor: "pointer", fontWeight: "bold" }}>
                            <FaPlus style={{marginRight: 5}}/> Adicionar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// Componente auxiliar para os Badges (Mantido)
const Badge = ({ label }) => (
    <span style={{ 
        background: '#e5f1ff', 
        color: '#041c44', 
        padding: '5px 10px', 
        borderRadius: 15, 
        fontSize: '0.8em', 
        fontWeight: 'bold',
        border: '1px solid #cce5ff',
        whiteSpace: 'nowrap'
    }}>
        {label}
    </span>
);

// Componente auxiliar para os botões da aba (Mantido)
const TabButton = ({ icon, label, isActive, onClick, isVisible = true }) => {
    if (!isVisible) return null; 
    return (
        <button
            onClick={onClick}
            style={{
                flex: 1, padding: '10px 5px', border: 'none',
                borderBottom: isActive ? '3px solid #041c44' : '3px solid transparent',
                background: isActive ? '#f8f9fa' : 'white',
                color: '#041c44', fontWeight: isActive ? 'bold' : 'normal',
                cursor: 'pointer', transition: 'background 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                whiteSpace: 'nowrap', overflow: 'hidden'
            }}
        >
            {icon}
            {label}
        </button>
    );
};


// -------------------------------------------------------------------
// COMPONENTE 2: SIDEBAR DE DETALHES DO USUÁRIO (ATUALIZADO)
// -------------------------------------------------------------------

const UserDetailsSidebar = ({ user, isOpen, onClose, isAdmin, allUsersDetails }) => {
    // Usa o userDetails atualizado do prop allUsersDetails
    const userDetails = user || {}; 
    const detalhesExtras = allUsersDetails[userDetails.id] || { destaques: [], metas: [], anotacoes: "Nenhuma informação adicional disponível.", performance: {} };
    const performanceData = detalhesExtras.performance || {};

    const initialTab = isAdmin ? 'info' : 'info';
    const [activeTab, setActiveTab] = useState(initialTab); 

    const sidebarStyle = {
        position: 'fixed', top: 0, right: 0, width: '450px', height: '100%', backgroundColor: 'white',
        boxShadow: isOpen ? '-6px 0 16px rgba(0, 0, 0, 0.3)' : 'none', zIndex: 1050, 
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)', 
        transition: 'transform 0.4s ease-in-out', 
        overflowY: 'auto', padding: '20px',
    };

    const overlayStyle = {
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.4)',
        opacity: isOpen ? 1 : 0, pointerEvents: isOpen ? 'auto' : 'none', zIndex: 1040,
        transition: 'opacity 0.4s ease-in-out', 
        cursor: 'pointer'
    };
    
    // Filtra 'badges', 'hrdScore' e 'lastFeedback' para serem exibidos separadamente na aba HRD
    const performanceKeys = Object.keys(performanceData).filter(k => k !== 'badges' && k !== 'hrdScore' && k !== 'lastFeedback');
    const hrdScore = performanceData.hrdScore || 0;
    const badges = performanceData.badges || [];
    const lastFeedback = performanceData.lastFeedback; // NOVO: Captura o último feedback

    const getScoreColor = (score) => {
        if (score >= 90) return '#28a745'; 
        if (score >= 80) return '#ffc107';
        return '#dc3545'; 
    };

    return (
        <>
            {/* Overlay (Fundo) */}
            <div style={overlayStyle} onClick={onClose} />
            
            {/* Sidebar Container */}
            <div style={sidebarStyle}>
                {user && ( 
                    <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #041c44', paddingBottom: '10px', marginBottom: '10px' }}>
                            <h4 style={{ margin: 0, color: '#041c44' }}>
                                <FaUserAlt style={{ marginRight: '8px' }} /> {user.nome}
                            </h4>
                            <button onClick={onClose} className="btn btn-sm" style={{ background: 'transparent', border: 'none', color: '#041c44', fontSize: '20px' }}><FaTimes /></button>
                        </div>
                        
                        {/* Tabs de Navegação */}
                        <div style={{ display: 'flex', borderBottom: '1px solid #ddd', marginBottom: 15 }}>
                            <TabButton icon={<FaUserAlt />} label="Detalhes" isActive={activeTab === 'info'} onClick={() => setActiveTab('info')} />
                            <TabButton icon={<FaChartLine />} label="HRD Score" isActive={activeTab === 'hrd'} onClick={() => setActiveTab('hrd')} isVisible={isAdmin} />
                            <TabButton icon={<FaClipboardList />} label="Metas" isActive={activeTab === 'metas'} onClick={() => setActiveTab('metas')} isVisible={isAdmin} />
                        </div>
                        
                        {/* Conteúdo das Abas */}
                        <div style={{ paddingBottom: 60 }}> 
                            {activeTab === 'info' && (
                                <>
                                    {/* ... Conteúdo da aba Detalhes (Mantido) ... */}
                                    <h3 style={{ marginBottom: '10px', color: '#0a2a66' }}>{user.cargo}</h3>
                                    <p style={{ fontStyle: 'italic', color: '#666', marginBottom: 20 }}>{user.email}</p>
                                    
                                    <h5 style={{ borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Informações Básicas</h5>
                                    <ul style={{ listStyle: 'none', paddingLeft: 0, fontSize: '0.95em' }}>
                                        <li style={{ marginBottom: '8px' }}>ID do Sistema: {user.id}</li>
                                        <li style={{ marginBottom: '8px' }}>Código: {CODIGOS_CARGO[user.cargo] || 'N/A'}</li>
                                        <li style={{ marginBottom: '8px' }}><FaPhone style={{marginRight: 8, color: '#333'}} /> Telefone: {user.telefone || 'N/A'}</li>
                                        <li style={{ marginBottom: '8px' }}><FaMapMarkerAlt style={{marginRight: 8, color: '#333'}} /> Filial: {user.filial || 'N/A'}</li>
                                        <li style={{ marginBottom: '8px' }}>Status: {user.status || 'N/A'}</li>
                                        <li style={{ marginBottom: '8px' }}>Endereço: {user.endereco || 'N/A'}</li>
                                    </ul>

                                    <h5 style={{ marginTop: '20px', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>
                                        <FaCheckCircle style={{ marginRight: 5, color: '#28a745' }}/> Destaques
                                    </h5>
                                    <ul style={{ paddingLeft: '20px', color: '#333' }}>
                                        {detalhesExtras.destaques && detalhesExtras.destaques.map((destaque, index) => (
                                            <li key={index} style={{ marginBottom: '5px' }}>{destaque}</li>
                                        ))}
                                    </ul>
                                </>
                            )}
                            
                            {activeTab === 'hrd' && isAdmin && (
                                <>
                                    <h3 style={{ marginBottom: '15px', color: '#0a2a66' }}>Histórico de Reconhecimento e Desempenho</h3>
                                    
                                    {/* Score de Engajamento */}
                                    <div style={{ marginBottom: 30, padding: 15, background: '#f0f8ff', borderRadius: 8, border: '1px solid #cce5ff', textAlign: 'center' }}>
                                        <h5 style={{ margin: 0, color: '#041c44' }}>Score de Engajamento (HRD)</h5>
                                        <div style={{ fontSize: '2.5em', fontWeight: 'bold', color: getScoreColor(hrdScore), marginTop: 5 }}>
                                            {hrdScore}%
                                        </div>
                                        <p style={{ margin: 0, fontSize: '0.9em', color: '#666' }}>Indicador consolidado de satisfação e eficiência.</p>
                                    </div>

                                    {/* Último Feedback (Adicionado) */}
                                    <h5 style={{ marginTop: '30px', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>
                                        Último Feedback Recebido
                                    </h5>
                                    {lastFeedback ? (
                                        <blockquote style={{ 
                                            padding: 15, 
                                            borderLeft: `4px solid ${lastFeedback.rating === 1 ? '#dc3545' : (lastFeedback.rating >= 4 ? '#28a745' : '#ffc107')}`,
                                            background: '#f8f9fa', 
                                            borderRadius: 4, 
                                            color: '#333', 
                                            margin: '10px 0'
                                        }}>
                                            <div style={{ fontSize: '0.9em', color: '#666', marginBottom: 5 }}>
                                                <strong style={{ marginRight: 10 }}>{lastFeedback.type || 'Ordem de Serviço'}</strong> 
                                                <span style={{ fontStyle: 'italic' }}>({new Date(lastFeedback.date).toLocaleDateString()})</span>
                                            </div>
                                            <p style={{ margin: '5px 0 0 0', fontStyle: "italic", color: lastFeedback.rating === 1 ? '#dc3545' : '#333' }}>
                                                "{lastFeedback.message}"
                                            </p>
                                            <footer style={{ marginTop: 5, fontSize: "0.9em", color: "#666" }}>
                                                Classificação: {'⭐'.repeat(lastFeedback.rating)}
                                            </footer>
                                        </blockquote>
                                    ) : (
                                        <p style={{color: '#999', fontStyle: 'italic'}}>Nenhum feedback de ordem de serviço registrado.</p>
                                    )}

                                    {/* Badges de Reconhecimento */}
                                    <h5 style={{ marginTop: '30px', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Badges de Reconhecimento</h5>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
                                        {badges.length > 0 ? (
                                            badges.map((badge, index) => (
                                                <Badge key={index} label={badge} />
                                            ))
                                        ) : (
                                            <p style={{color: '#999', fontStyle: 'italic'}}>Nenhum badge concedido ainda.</p>
                                        )}
                                    </div>
                                    
                                    {/* Métricas de Performance */}
                                    {performanceKeys.length > 0 && (
                                        <>
                                            <h5 style={{ marginTop: '30px', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Métricas Operacionais</h5>
                                            <ul style={{ listStyle: 'none', paddingLeft: 0, fontSize: '0.95em', marginTop: 10 }}>
                                                {performanceKeys.map(key => (
                                                    <li key={key} style={{ marginBottom: '8px', background: '#fff', padding: '5px 8px', borderRadius: 4, borderLeft: '3px solid #0a2a66' }}>
                                                        <strong style={{ textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}:</strong> {performanceData[key]}
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    )}
                                </>
                            )}

                            {activeTab === 'metas' && isAdmin && ( 
                                <>
                                    {/* ... Conteúdo da aba Metas (Mantido) ... */}
                                    <h3 style={{ marginBottom: '15px', color: '#0a2a66' }}>Metas e Anotações</h3>

                                    <h5 style={{ borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Metas a Cumprir</h5>
                                    <ul style={{ paddingLeft: '20px', color: '#333' }}>
                                        {detalhesExtras.metas && detalhesExtras.metas.map((meta, index) => (
                                            <li key={index} style={{ marginBottom: '5px' }}>{meta}</li>
                                        ))}
                                    </ul>
                                    
                                    <h5 style={{ marginTop: '30px', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Anotações da Supervisão</h5>
                                    <p style={{ padding: '10px', background: '#f8f9fa', borderRadius: '4px', fontSize: '0.9em', color: '#777' }}>
                                        {detalhesExtras.anotacoes}
                                    </p>
                                </>
                            )}
                        </div>
                        
                        {/* Botão Fechar Fixo */}
                        <button 
                            onClick={onClose} 
                            style={{ 
                                width: '100%', padding: '10px',
                                background: '#0a2a66', color: 'white', border: 'none', borderRadius: 0, cursor: 'pointer', fontWeight: 'bold',
                                position: 'absolute', bottom: 0, left: 0, right: 0,
                                borderTop: '1px solid #041c44', 
                            }}
                        >
                            Fechar
                        </button>
                    </>
                )}
            </div>
        </>
    );
};

// -------------------------------------------------------------------
// COMPONENTE PRINCIPAL: USUARIOS.JS (ATUALIZADO)
// -------------------------------------------------------------------

export default function Usuarios() {
    const isAdmin = MOCK_LOGGED_IN_USER.credential === 'ADMIN_00'; 
    
    const [usuarios] = useState(USUARIOS_INICIAIS);
    const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    
    // NOVO: Estado para gerenciar os detalhes de performance carregados do Local Storage
    const [allUsersDetails, setAllUsersDetails] = useState(() => loadUsersData()); 

    // Função para recarregar o USER_DETAILS do localStorage
    const reloadUsersDetails = () => {
        const storedDetails = JSON.parse(localStorage.getItem('USER_DETAILS_STORAGE_KEY') || '{}');
        setAllUsersDetails(storedDetails);
        // Não é necessário atualizar selectedUser, pois a Sidebar consome allUsersDetails diretamente.
    };

    // NOVO: Efeito para escutar o evento global 'hrdScoreUpdated'
    useEffect(() => {
        const handleHrdScoreUpdate = () => {
            reloadUsersDetails();
        };

        window.addEventListener('hrdScoreUpdated', handleHrdScoreUpdate);
        
        // Limpeza do listener
        return () => {
            window.removeEventListener('hrdScoreUpdated', handleHrdScoreUpdate);
        };
    }, []); 

    const handleNovoUsuario = () => {
        setIsNewUserModalOpen(true);
    };
    
    const handleAddUser = (newUser) => {
        // Lógica para adicionar novo usuário na lista principal (mantida)
        // Nota: setUsuarios não é usada aqui pois o array principal é hardcoded para simplicidade, 
        // mas em um sistema real setUsuarios seria atualizado.
        
        const newDetails = { 
            destaques: ["Novo na equipe", "Alta motivação"],
            metas: ["Completar treinamento inicial"],
            anotacoes: `Usuário ${newUser.nome} adicionado em ${new Date().toLocaleDateString()}.`,
            performance: { inicioTrabalho: 'Recém contratado', hrdScore: 80, badges: ["Novo Recruta"], lastFeedback: null }
        };
        
        // Atualiza o estado e o localStorage
        setAllUsersDetails(prevDetails => {
            const updated = { ...prevDetails, [newUser.id]: newDetails };
            localStorage.setItem('USER_DETAILS_STORAGE_KEY', JSON.stringify(updated));
            return updated;
        });
        
        // Simula a adição ao array original (apenas para manter a tabela visualmente completa)
        USUARIOS_INICIAIS.push(newUser); 
    };
    
    const handleOpenSidebar = (user) => {
        setSelectedUser(user);
        setIsSidebarOpen(true);
    };

    const handleCloseSidebar = () => {
        setIsSidebarOpen(false);
        setTimeout(() => setSelectedUser(null), 400); 
    };

    const lastId = usuarios.length > 0 ? usuarios[usuarios.length - 1].id : 0;

    return (
        <div style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
                <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <FaUsers style={{ color: "#041c44" }} /> Usuários
                </h2>
            </div>
            <p style={{ color: "#6b7280" }}>
                Consulte os funcionários da OTIS cadastrados no sistema.
            </p>

            {/* New User Button */}
            <div style={{ marginBottom: 12 }}>
                <button
                    onClick={handleNovoUsuario}
                    style={{
                        background: "#041c44",
                        color: "white",
                        padding: "8px 16px",
                        borderRadius: 6,
                        border: "none",
                        cursor: "pointer",
                    }}
                >
                    <FaPlus style={{marginRight: 5}} /> Novo Usuário
                </button>
            </div>

            <table
                style={{
                    width: "100%", borderCollapse: "separate", borderSpacing: 0, 
                    marginTop: 20, background: "white", borderRadius: 12, 
                    overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
            >
                <thead
                    style={{
                        background: "linear-gradient(90deg, #041c44, #0a2a66)",
                        color: "white",
                    }}
                >
                    <tr>
                        <th style={{ padding: 14, textAlign: "left" }}>ID</th>
                        <th style={{ padding: 14, textAlign: "left" }}>Código</th>
                        <th style={{ padding: 14, textAlign: "left" }}>Nome</th>
                        <th style={{ padding: 14, textAlign: "left" }}>Cargo</th>
                        <th style={{ padding: 14, textAlign: "left" }}>Filial</th> 
                        <th style={{ padding: 14, textAlign: "left" }}>Telefone</th> 
                        <th style={{ padding: 14, textAlign: "left" }}>E-mail</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((user, index) => (
                        <tr
                            key={user.id}
                            onClick={() => handleOpenSidebar(user)} 
                            style={{
                                background: index % 2 === 0 ? "#f9fafb" : "white",
                                transition: "0.2s",
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#e5f1ff")}
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.background =
                                    index % 2 === 0 ? "#f9fafb" : "white")
                            }
                        >
                            <td style={{ padding: 12 }}>{user.id}</td>
                            <td style={{ padding: 12 }}>{CODIGOS_CARGO[user.cargo] || 'N/A'}</td>
                            <td style={{ padding: 12 }}>{user.nome}</td>
                            <td style={{ padding: 12 }}>{user.cargo}</td>
                            <td style={{ padding: 12 }}>{user.filial || 'N/A'}</td> 
                            <td style={{ padding: 12 }}>{user.telefone || 'N/A'}</td> 
                            <td style={{ padding: 12 }}>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            {/* Modal para adicionar novo usuário */}
            <NewUserModal 
                isOpen={isNewUserModalOpen} 
                onClose={() => setIsNewUserModalOpen(false)}
                onAdd={handleAddUser}
                lastId={lastId}
            />

            {/* Sidebar de Detalhes do Usuário */}
            <UserDetailsSidebar
                user={selectedUser}
                isOpen={isSidebarOpen}
                onClose={handleCloseSidebar}
                isAdmin={isAdmin} 
                allUsersDetails={allUsersDetails} // PROP ATUALIZADA
            />
        </div>
    );
}