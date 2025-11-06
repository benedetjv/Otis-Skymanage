import React, { useState } from "react";
import { FaUsers, FaTimes, FaUserAlt, FaCheckCircle, FaClipboardList, FaPlus, FaPhone, FaMapMarkerAlt, FaChartLine, FaGavel, FaLightbulb, FaTools } from "react-icons/fa";

// MOCK DE USUÁRIO LOGADO (Simulação de Login)
// ALTERE ESTE OBJETO PARA TESTAR AS PERMISSÕES
// Para ver as abas HRD e Metas: use ADMIN_LOGGED_IN
const MOCK_LOGGED_IN_USER = { credential: 'AD-06' }; 
// const MOCK_LOGGED_IN_USER = { credential: 'TM-01' }; // Exemplo de um Técnico


// Mock de usuários (USADO useState para permitir adições)
const USUARIOS_INICIAIS = [
    // Campos: id, nome, cargo, email, telefone, filial, status, endereco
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
    { id: 18, nome: "Larissa Gomes", cargo: "Atendimento ao Cliente", email: "larissa.gomes@otis.com", telefone: "(31) 98765-2425", filial: "Belo Horizonte", status: "Ativo", endereco: "Av. dos Clientes, 505" },
    { id: 19, nome: "Vinicius Ramos", cargo: "Supervisor(a) de Fabricação", email: "vinicius.ramos@otis.com", telefone: "(41) 98765-2627", filial: "Curitiba", status: "Ativo", endereco: "Alameda da Fábrica, 305" },
    { id: 20, nome: "Patrícia Dias", cargo: "Engenheiro(a) de Projetos", email: "patricia.dias@otis.com", telefone: "(51) 98765-2829", filial: "Porto Alegre", status: "Ativo", endereco: "Av. dos Projetos, 206" },
    { id: 21, nome: "Eduardo Nogueira", cargo: "Técnico(a) de Manutenção", email: "eduardo.nogueira@otis.com", telefone: "(11) 98765-3031", filial: "São Paulo", status: "Ativo", endereco: "Rua das Técnicas, 106" },
    { id: 22, nome: 'Ana Silveira', cargo: 'Administrador(a)', email: 'ana.geral@otis.com', telefone: '(11) 98765-1234', filial: 'São Paulo Matriz', status: "Ativo", endereco: "Rua dos Projetos, 235" },
    { id: 23, nome: 'João Esmirna de Souza', cargo: 'Atendimento ao Cliente', email: 'joao.esmirna@otis.com', telefone: '(11) 99999-0001', filial: 'Rio de Janeiro', status: "Ativo", endereco: "Av. das Fabricações, 762" },
    { id: 24, nome: 'Maria Brandão', cargo: 'Supervisor(a) de Fabricação', email: 'maria.brandao@otis.com', telefone: '(11) 99999-0002', filial: 'São Paulo Fábrica', status: "Ativo", endereco: "Av. da Fábrica, 1734" },
    { id: 25, nome: 'Pedro Junqueira', cargo: "Supervisor(a) de Instalações", email: 'pedro.inst@otis.com', telefone: '(21) 99999-0003', filial: 'Minas Gerais', status: "Ativo", endereco: "Rua dos Projetos, 523"},
];

const CODIGOS_CARGO = {
    "Técnico(a) de Manutenção": "TM-01",
    "Engenheiro(a) de Projetos": "EP-02",
    "Supervisor(a) de Fabricação": "SF-03",
    "Supervisor(a) de Instalações": "SI-04",
    "Atendimento ao Cliente": "AC-05",
    "Administrador(a)": "AD-06",
};

// Dados fictícios de detalhes
const USER_DETAILS = USUARIOS_INICIAIS.reduce((acc, user) => {
    let details;
    const isEven = user.id % 2 === 0;
    let score = 0;

    // LÓGICA DE SCORE (IDs 1 a 5 = 99)
    if (user.id >= 1 && user.id <= 5) {
        score = 99;
    } else {
        // Lógica de score padrão (para IDs > 5)
        switch (user.cargo) {
            case "Técnico(a) de Manutenção": score = 88; break;
            case "Engenheiro(a) de Projetos": score = 95; break;
            case "Supervisor(a) de Fabricação": score = 91; break;
            case "Supervisor(a) de Instalações": score = 90; break;
            case "Atendimento ao Cliente": score = 92; break;
            case "Administrador(a)": score = 95; break;
            default: score = 75; break;
        }
    }

    // Detalhes extras
    switch (user.cargo) {
        case "Técnico(a) de Manutenção":
            details = {
                destaques: [ "Especialista em cabos de tração e balanceamento", isEven ? "Rápida solução de falhas elétricas (MTR: 2h)" : "Zero acidentes em 5 anos (Referência em SST)", "Certificação em Gen2 Pulse Advanced"],
                metas: [ "Reduzir tempo médio de reparo em 10% (Meta 1.8h)", isEven ? "Aumentar inspeções preventivas em 5%" : "Treinar novos técnicos na região Sul", "Atingir 100% de conformidade em inspeções de segurança (mensal)"],
                anotacoes: isEven ? "Necessita de foco em relatórios digitais. Recomendado para manutenção de rotina de elevadores antigos." : "Recomendado para plantões de emergência; excelente feedback de clientes no local e alta autonomia.",
                performance: { 
                    chamadosResolvidos: 85, mediaTempoResposta: "1.5h", CSAT: "92%",
                    conformidadePreventiva: "98.5%",
                    incidentesSeguranca: 0,
                    MTR_Corretiva: "2.1h",
                    badges: ["Medalha de Agilidade", "Excelência em Manutenção"]
                }
            };
            break;
        case "Engenheiro(a) de Projetos":
            details = {
                destaques: [isEven ? "Conhecimento avançado em Skyrise (Projetos > 150m)" : "Liderou 3 projetos de arranha-céus no último ano", "Especialista em otimização de espaço e fluxos de tráfego", "Vencedor do prêmio de Inovação OTIS 2024"],
                metas: ["Finalizar certificação LEED do projeto Alpha", isEven ? "Reduzir custos de material em 7%" : "Integrar BIM a 100% dos novos projetos", "Desenvolver nova solução de modernização para elevadores da série X", "Concluir 10 projetos no Q4"],
                anotacoes: isEven ? "Foco em soluções customizadas. Excelente domínio de software de simulação. Necessita de aprimoramento em negociação de prazos." : "Próximo a ser promovido a Coordenador Regional. Alta proficiência técnica.",
                performance: { 
                    projetosFinalizados: 6, conformidadeOrcamentaria: "98%", satisfacaoCliente: "95%",
                    taxaAtrasoDesenho: "0%",
                    horasDesenvolvimento: 250,
                    taxaErroProjeto: "0.2%",
                    badges: ["Inovador do Ano", "Mestre em BIM/CAD"]
                }
            };
            break;
        case "Supervisor(a) de Fabricação":
            details = {
                destaques: ["Recorde de produção de painéis (Q3)", isEven ? "Melhoria contínua na linha de montagem (OEE > 90%)" : "Liderança inspiradora com foco em 5S e Kaizen", "Especialista em processos de qualidade ISO 9001"],
                metas: ["Diminuir o desperdício (scrap rate) em 5%", isEven ? "Melhorar ergonomia do chão de fábrica e segurança" : "Implementar novo sistema de controle de qualidade automatizado", "Reduzir lead time em 1 dia", "Treinar 5 novos operadores de CNC"],
                anotacoes: "Conhecimento profundo dos processos de produção OTIS; alta capacidade de resolução de problemas de linha e gestão de pessoas.",
                performance: { 
                    eficienciaOEE: "92%", qualidade: "99.8%", treinamentoEquipe: 12,
                    taxaScrap: "0.5%",
                    leadTimeFabricacao: "14 dias",
                    volumeProducao: "250 unidades/mês",
                    badges: ["Líder de Produção", "Zero Desperdício"]
                }
            };
            break;
        case "Supervisor(a) de Instalações":
            details = {
                destaques: ["Instalação mais rápida da filial em 2024", isEven ? "Negociação eficiente com sindicatos locais" : "Gerenciamento eficaz de equipes externas e logística de canteiro de obras", "Reconhecimento por segurança NR-18"],
                metas: ["Garantir 98% de satisfação do cliente na entrega", isEven ? "Finalizar 100% dos projetos no orçamento" : "Desenvolver checklist de segurança pré-instalação digital", "Mentorar 3 novos líderes de equipe"],
                anotacoes: "Ótimo gerenciamento de riscos no canteiro de obras; prioriza sempre a segurança e o compliance. Foco em instalações de alto volume.",
                performance: { 
                    tempoMedioInstalacao: "15 dias", conformidadeSeguranca: "100%", aceiteCliente: "99%",
                    retrabalho: "1.2%",
                    projetosFinalizadosQ: 8,
                    gestaoCustos: "2% abaixo",
                    badges: ["Capacete de Ouro", "Mestre em Logística"]
                }
            };
            break;
        case "Atendimento ao Cliente":
            details = {
                destaques: ["Maior índice de resolução no primeiro contato (First Call Resolution)", isEven ? "Domínio em sistemas de CRM e IA generativa" : "Melhor avaliado pelos clientes (NPS 90)", "Especialista em gerenciamento de crise"],
                metas: ["Atingir 95% de satisfação nas pesquisas de CSAT", isEven ? "Reduzir o tempo de espera telefônica em 20%" : "Aprender Espanhol para suporte regional", "Criação de FAQs e base de conhecimento (50 artigos)"],
                anotacoes: "Extremamente paciente e empático; fundamental para retenção de clientes de grande porte. Demonstra grande habilidade em escalonamento de tickets.",
                performance: { 
                    FCR: "90%", CSAT: "96%", chamadosAbertos: 150,
                    tempoMedioAtendimento: "3 min",
                    NPS: 90,
                    escalonamento: "5%",
                    badges: ["Estrela do Suporte", "Embaixador do Cliente"]
                }
            };
            break;
        case "Administrador(a)":
            details = {
                destaques: ["Responsável pela Governança Corporativa", "Implementação bem-sucedida do novo ERP", "Referência em gestão de riscos e compliance"],
                metas: ["Otimizar processos internos para corte de custos em 15%", "Garantir auditoria externa com nota A+", "Desenvolver plano de sucessão executiva", "Treinar todos os líderes em compliance"],
                anotacoes: "Visão estratégica global e profundo conhecimento financeiro. Alto poder de decisão. Foco em expansão e aquisições (M&A).",
                performance: { 
                    conformidadeRegulatoria: "99.9%", eficienciaOperacional: "95%", reducaoCustos: "12%",
                    projetosEstrategicos: 4,
                    riscoAuditoria: "Baixo",
                    gerenciamentoUsuarios: 250,
                    badges: ["Mestre em Governança", "Estrategista Corporativo"]
                }
            };
            break;
        default:
            details = { destaques: ["Geralista eficiente"], metas: ["Integrar-se totalmente à equipe"], anotacoes: "Nenhuma informação adicional disponível.", performance: { badges: [] } };
    }
    
    details.performance.hrdScore = score; // Adiciona o score calculado
    acc[user.id] = details;
    return acc;
}, {});

// VARIÁVEL DE VERIFICAÇÃO DE PERMISSÃO
const IS_ADMIN = MOCK_LOGGED_IN_USER.credential === 'AD-06';


// -------------------------------------------------------------------
// COMPONENTE 1: MODAL PARA ADICIONAR NOVO USUÁRIO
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

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nome || !cargo || !email || !telefone || !filial || !status) {
            alert("Por favor, preencha todos os campos obrigatórios (Nome, Cargo, E-mail, Telefone, Filial, Status).");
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
    
    const cargosDisponiveis = Object.keys(CODIGOS_CARGO);
    const filiaisDisponiveis = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Porto Alegre", "São Paulo Matriz", "São Paulo Fábrica", "Minas Gerais"];

    return (
        <div 
            style={{
                position: "fixed", top: 0, left: 0, width: "100%", height: "100%", 
                background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", 
                alignItems: "center", zIndex: 9999
            }}
            onClick={onClose}
        >
            <div 
                style={{
                    background: "white", padding: 24, borderRadius: 12, 
                    minWidth: 450, maxWidth: 600, position: "relative",
                    boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: '1px solid #ddd', paddingBottom: 10, marginBottom: 20 }}>
                    <h3 style={{ margin: 0 }}>Adicionar Novo Usuário</h3>
                    <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: '#333' }}><FaTimes /></button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {/* Linha 1: Nome e E-mail */}
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Nome:</label>
                            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>E-mail:</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} />
                        </div>
                    </div>

                    {/* Linha 2: Cargo e Telefone */}
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Cargo:</label>
                            <select value={cargo} onChange={(e) => setCargo(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}>
                                {cargosDisponiveis.map(c => (<option key={c} value={c}>{c}</option>))}
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Telefone:</label>
                            <input type="text" value={telefone} onChange={(e) => setTelefone(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} placeholder="(XX) XXXXX-XXXX"/>
                        </div>
                    </div>
                    
                    {/* Linha 3: Filial e Status */}
                    <div style={{ display: 'flex', gap: 10 }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Filial:</label>
                            <select value={filial} onChange={(e) => setFilial(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}>
                                {filiaisDisponiveis.map(f => (<option key={f} value={f}>{f}</option>))}
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Status:</label>
                            <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}>
                                <option value="Ativo">Ativo</option>
                                <option value="Férias">Férias</option>
                                <option value="Licença">Licença</option>
                                <option value="Inativo">Inativo</option>
                            </select>
                        </div>
                    </div>

                    {/* Linha 4: Endereço */}
                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: 5 }}>Endereço (Opcional):</label>
                        <input type="text" value={endereco} onChange={(e) => setEndereco(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} placeholder="Rua, número, bairro..."/>
                    </div>


                    <div style={{ textAlign: 'right', marginTop: 15 }}>
                        <button 
                            type="submit" 
                            style={{ 
                                background: "#041c44", color: "white", padding: "8px 16px", 
                                borderRadius: 6, border: "none", cursor: "pointer", fontWeight: "bold" 
                            }}
                        >
                            <FaPlus style={{marginRight: 5}}/> Adicionar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// Componente auxiliar para os Badges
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

// Componente auxiliar para os botões da aba
const TabButton = ({ icon, label, isActive, onClick, isVisible = true }) => {
    if (!isVisible) return null;
    return (
        <button
            onClick={onClick}
            style={{
                flex: 1,
                padding: '10px 5px',
                border: 'none',
                borderBottom: isActive ? '3px solid #041c44' : '3px solid transparent',
                background: isActive ? '#f8f9fa' : 'white',
                color: '#041c44',
                fontWeight: isActive ? 'bold' : 'normal',
                cursor: 'pointer',
                transition: 'background 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
                whiteSpace: 'nowrap',
                overflow: 'hidden'
            }}
        >
            {icon}
            {label}
        </button>
    );
};


// -------------------------------------------------------------------
// COMPONENTE 2: SIDEBAR DE DETALHES DO USUÁRIO (AGORA COM ABAS E HRD)
// -------------------------------------------------------------------

const UserDetailsSidebar = ({ user, isOpen, onClose, isAdmin }) => {
    const initialTab = 'info';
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
    
    // Recuperação dos dados
    const userDetails = user || {}; 
    const detalhesExtras = USER_DETAILS[userDetails.id] || { destaques: [], metas: [], anotacoes: "Nenhuma informação adicional disponível.", performance: {} };
    const performanceData = detalhesExtras.performance || {};
    // Filtra 'badges' e 'hrdScore' para serem exibidos separadamente na aba HRD
    const performanceKeys = Object.keys(performanceData).filter(k => k !== 'badges' && k !== 'hrdScore');
    const hrdScore = performanceData.hrdScore || 0;
    const badges = performanceData.badges || [];

    // Função para determinar a cor do score
    const getScoreColor = (score) => {
        if (score >= 90) return '#28a745'; // Verde
        if (score >= 80) return '#ffc107'; // Amarelo
        return '#dc3545'; // Vermelho
    };
    
    // Função para formatar chaves de performance camelCase para exibição
    const formatKey = (key) => key.replace(/([A-Z])/g, ' $1').trim().replace(/([a-z])/, (match) => match.toUpperCase()).replace(/c s a t/g, 'CSAT').replace(/h r d/g, 'HRD').replace(/e r p/g, 'ERP').replace(/o e e/g, 'OEE').replace(/n p s/g, 'NPS').replace(/f c r/g, 'FCR');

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
                        
                        {/* Tabs de Navegação - Renderização condicional baseada na permissão */}
                        <div style={{ display: 'flex', borderBottom: '1px solid #ddd', marginBottom: 15 }}>
                            <TabButton icon={<FaUserAlt />} label="Detalhes" isActive={activeTab === 'info'} onClick={() => setActiveTab('info')} />
                            <TabButton icon={<FaChartLine />} label="HRD Score" isActive={activeTab === 'hrd'} onClick={() => setActiveTab('hrd')} isVisible={IS_ADMIN} />
                            <TabButton icon={<FaClipboardList />} label="Metas" isActive={activeTab === 'metas'} onClick={() => setActiveTab('metas')} isVisible={IS_ADMIN} />
                        </div>
                        
                        {/* Conteúdo das Abas */}
                        <div style={{ paddingBottom: 60 }}> 
                            {activeTab === 'info' && (
                                <>
                                    <h3 style={{ marginBottom: '10px', color: '#0a2a66' }}>{user.cargo}</h3>
                                    <p style={{ fontStyle: 'italic', color: '#666', marginBottom: 20 }}>{user.email}</p>
                                    
                                    <h5 style={{ borderBottom: '1px solid #ddd', paddingBottom: '5px', color: '#041c44' }}><FaTools style={{marginRight: 5}}/> Informações Básicas</h5>
                                    <ul style={{ listStyle: 'none', paddingLeft: 0, fontSize: '0.95em' }}>
                                        <li style={{ marginBottom: '8px' }}>ID do Sistema: {user.id}</li>
                                        <li style={{ marginBottom: '8px' }}>Código: {CODIGOS_CARGO[user.cargo] || 'N/A'}</li>
                                        <li style={{ marginBottom: '8px' }}><FaPhone style={{marginRight: 8, color: '#333'}} /> Telefone: {user.telefone || 'N/A'}</li>
                                        <li style={{ marginBottom: '8px' }}><FaMapMarkerAlt style={{marginRight: 8, color: '#333'}} /> Filial: {user.filial || 'N/A'}</li>
                                        <li style={{ marginBottom: '8px' }}>Status: {user.status || 'N/A'}</li>
                                        <li style={{ marginBottom: '8px' }}>Endereço: {user.endereco || 'N/A'}</li>
                                    </ul>

                                    <h5 style={{ marginTop: '20px', borderBottom: '1px solid #ddd', paddingBottom: '5px', color: '#041c44' }}>
                                        <FaLightbulb style={{ marginRight: 5, color: '#f4b400' }}/> Destaques de Carreira
                                    </h5>
                                    <ul style={{ paddingLeft: '20px', color: '#333' }}>
                                        {detalhesExtras.destaques && detalhesExtras.destaques.map((destaque, index) => (
                                            <li key={index} style={{ marginBottom: '5px' }}>{destaque}</li>
                                        ))}
                                    </ul>
                                </>
                            )}
                            
                            {activeTab === 'hrd' && IS_ADMIN && ( // RENDERIZAÇÃO CONDICIONAL
                                <>
                                    <h3 style={{ marginBottom: '15px', color: '#0a2a66' }}>Histórico de Reconhecimento e Desempenho</h3>
                                    
                                    {/* Score de Engajamento */}
                                    <div style={{ marginBottom: 30, padding: 15, background: '#f0f8ff', borderRadius: 8, border: `2px solid ${getScoreColor(hrdScore)}`, textAlign: 'center' }}>
                                        <h5 style={{ margin: 0, color: '#041c44' }}>Score de Engajamento (HRD)</h5>
                                        <div style={{ fontSize: '2.5em', fontWeight: 'bold', color: getScoreColor(hrdScore), marginTop: 5 }}>
                                            {hrdScore}%
                                        </div>
                                        <p style={{ margin: 0, fontSize: '0.9em', color: '#666' }}>Indicador consolidado de satisfação e eficiência.</p>
                                    </div>

                                    {/* Badges de Reconhecimento */}
                                    <h5 style={{ borderBottom: '1px solid #ddd', paddingBottom: '5px', color: '#041c44' }}><FaCheckCircle style={{marginRight: 5, color: '#28a745'}}/> Badges de Reconhecimento</h5>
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
                                            <h5 style={{ marginTop: '30px', borderBottom: '1px solid #ddd', paddingBottom: '5px', color: '#041c44' }}><FaChartLine style={{marginRight: 5, color: '#4285f4'}}/> Métricas Operacionais</h5>
                                            <ul style={{ listStyle: 'none', paddingLeft: 0, fontSize: '0.95em', marginTop: 10 }}>
                                                {performanceKeys.map(key => (
                                                    <li key={key} style={{ marginBottom: '8px', background: '#fff', padding: '5px 8px', borderRadius: 4, borderLeft: '3px solid #0a2a66' }}>
                                                        <strong style={{ textTransform: 'capitalize' }}>{formatKey(key)}:</strong> {performanceData[key]}
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    )}
                                </>
                            )}

                            {activeTab === 'metas' && IS_ADMIN && ( // RENDERIZAÇÃO CONDICIONAL
                                <>
                                    <h3 style={{ marginBottom: '15px', color: '#0a2a66' }}>Metas e Avaliações</h3>

                                    <h5 style={{ borderBottom: '1px solid #ddd', paddingBottom: '5px', color: '#041c44' }}><FaClipboardList style={{marginRight: 5, color: '#f4b400'}}/> Metas a Cumprir (Próximo Ciclo)</h5>
                                    <ul style={{ paddingLeft: '20px', color: '#333' }}>
                                        {detalhesExtras.metas && detalhesExtras.metas.map((meta, index) => (
                                            <li key={index} style={{ marginBottom: '5px' }}>{meta}</li>
                                        ))}
                                    </ul>
                                    
                                    <h5 style={{ marginTop: '30px', borderBottom: '1px solid #ddd', paddingBottom: '5px', color: '#041c44' }}><FaGavel style={{marginRight: 5, color: '#db4437'}}/> Anotações da Supervisão (Para Acompanhamento)</h5>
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


export default function Usuarios() {
    const isAdmin = IS_ADMIN; 
    
    const [usuarios, setUsuarios] = useState(USUARIOS_INICIAIS);
    const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false);
    // Para resolver o problema de re-renderização, usamos o MOCK_LOGGED_IN_USER.credential diretamente no isAdmin
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const handleNovoUsuario = () => {
        setIsNewUserModalOpen(true);
    };
    
    const handleAddUser = (newUser) => {
        setUsuarios((prevUsuarios) => [...prevUsuarios, newUser]);
        
        // Adiciona detalhes padrão para o novo usuário
        USER_DETAILS[newUser.id] = { 
            destaques: ["Novo na equipe", "Alta motivação"],
            metas: ["Completar treinamento inicial"],
            anotacoes: `Usuário ${newUser.nome} adicionado em ${new Date().toLocaleDateString()}.`,
            performance: { inicioTrabalho: 'Recém contratado', hrdScore: 80, badges: ["Novo Recruta"] }
        };
    };
    
    const handleOpenSidebar = (user) => {
        setSelectedUser(user);
        setIsSidebarOpen(true);
    };

    const handleCloseSidebar = () => {
        setIsSidebarOpen(false);
        // Delay para permitir a transição suave da sidebar antes de limpar o conteúdo
        setTimeout(() => setSelectedUser(null), 400); 
    };

    const lastId = usuarios.length > 0 ? usuarios[usuarios.length - 1].id : 0;

    return (
        <div style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
                <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <FaUsers style={{ color: "#041c44" }} /> Gerenciamento de Usuários
                </h2>
            </div>
            <p style={{ color: "#6b7280" }}>
                Consulte os funcionários da OTIS cadastrados no sistema. Acesso às abas de HRD Score e Metas é restrito a Administradores(as).
            </p>

            {/* New User Button (Apenas visível para administradores para manter o escopo) */}
            {isAdmin && (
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
                            fontWeight: "bold",
                        }}
                    >
                        <FaPlus style={{marginRight: 5}} /> Novo Usuário
                    </button>
                </div>
            )}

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
                            <td style={{ padding: 12, fontWeight: 500 }}>{user.nome}</td>
                            <td style={{ padding: 12 }}>{user.cargo}</td>
                            <td style={{ padding: 12 }}>{user.filial || 'N/A'}</td> 
                            <td style={{ padding: 12 }}>{user.telefone || 'N/A'}</td> 
                            <td style={{ padding: 12, fontSize: '0.9em' }}>{user.email}</td>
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
            />
        </div>
    );
}