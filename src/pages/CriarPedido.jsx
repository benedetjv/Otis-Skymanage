// src/pages/CriarPedido.jsx

import React, { useState, useMemo, useRef } from 'react'; 
import { FaPlus, FaCheckCircle, FaTools, FaWrench, FaShieldAlt, FaDollarSign, FaIdCard, FaMapMarkerAlt, FaCogs, FaClipboardList, FaWeightHanging, FaTachometerAlt, FaCalendarAlt, FaPaperclip, FaTimesCircle, FaUsers, FaArrowRight, FaRulerVertical, FaMoneyBillWave, FaClock, FaSatelliteDish, FaRegFileAlt, FaPhone, FaExclamationTriangle } from 'react-icons/fa';

// CHAVE DE PERSISTÊNCIA GLOBAL
const LOCAL_STORAGE_PEDIDOS_KEY = 'otis_pedidos_rastreamento';

// MOCK DE DADOS DE USUÁRIOS E EQUIPES
const FAKE_USERS_CONTEXT = {
    'RESP_GERAL': { id: 'user_resp_geral', role: 'RESP_GERAL', name: 'Ana Geral Silveira', filial: 'São Paulo Matriz' },
    'RESP_VENDA': { id: 'user_resp_venda', role: 'RESP_VENDA', name: 'João Vendas', filial: 'Rio de Janeiro' },
    'RESP_FABRICACAO': { id: 'user_resp_fab', role: 'RESP_FABRICACAO', name: 'Maria Fabricação', filial: 'São Paulo Fábrica' },
    'CLIENTE': { id: 'user_client', role: 'CLIENTE', name: 'Empresa Alfa', filial: 'N/A' },
};

const MOCK_SLA = {
    'BAIXA': { time: '72h', color: '#4285f4' },
    'MEDIA': { time: '8h', color: '#f4b400' },
    'ALTA': { time: '2h', color: '#db4437' },
};

const MOCK_VENDEDORES = ["João Vendas", "Maria Vendas", "Carlos Vendas"];
const MOCK_EQUIPES_OS = ["Equipe SP-1 (Corretiva Rápida)", "Equipe RJ-3 (Preventiva Sênior)", "Equipe MG-5 (Instalação)"];

// Dados fictícios de Clientes, Obras e Elevadores
const MOCK_CLIENTES = ["Shopping Morumbi", "Hospital Albert Einstein", "Condomínio Azul", "Construtora Sigma"];
const MOCK_ELEVADORES_EXISTENTES = ["ELEV-501 (Shopping Morumbi)", "ELEV-202 (Hospital Santa Casa)", "ELEV-901 (Iguatemi)"];
const MOCK_MODELOS_VENDA = ["Gen2 Comfort", "Gen2 Light Plus", "Gen 2 Skyrise", "Gen3 Max"];
const MOCK_OBRAS = ["Residencial Vista Azul", "Torre Central - Corporativo", "Residencial da Serra"];
const MOCK_VALORES_BASE = {
    'Gen2 Comfort': 150000,
    'Gen2 Light Plus': 120000,
    'Gen 2 Skyrise': 450000,
    'Gen3 Max': 280000,
};

// Configurações e Customizações Avançadas
const MOCK_ESPECIFICACOES_CUSTOM = {
    'Gen2 Comfort': { cabine: ['Inox Escovado', 'Inox Polido'], porta: ['Central', 'Lateral'], base_value: 150000 },
    'Gen2 Light Plus': { cabine: ['Fórmica Padrão', 'Inox Escovado'], porta: ['Central', 'Lateral'], base_value: 120000 },
    'Gen 2 Skyrise': { cabine: ['Inox Grafite', 'Vidro Panorâmico'], porta: ['Central Rápida', 'Lateral'], base_value: 450000 },
    'Gen3 Max': { cabine: ['Inox com LED', 'Acabamento Madeira'], porta: ['Central Rápida'], base_value: 280000 },
};

// MOCK para simular o useAuth
const mockAuthUser = FAKE_USERS_CONTEXT['RESP_VENDA']; 
const useAuth = () => ({ user: mockAuthUser, loading: false });


// ===========================================
// FUNÇÃO DE PERSISTÊNCIA (Corrigida e Centralizada)
// ===========================================
const addNewPedidoToStorage = (newPedido) => {
    let existingPedidos = JSON.parse(localStorage.getItem(LOCAL_STORAGE_PEDIDOS_KEY) || '[]');

    const currentMaxId = existingPedidos.length > 0
        ? Math.max(...existingPedidos.map(p => {
            const idNumber = parseInt(p.id.split(' - ')[0]);
            return isNaN(idNumber) ? 1077 : idNumber;
        }))
        : 1077; 

    const newId = currentMaxId + 1;
    
    const typeLabel = newPedido.type === 'VENDA/INSTALACAO' ? 'Instalação' : 
                      newPedido.type.startsWith('CORRETIVA') ? 'Corretiva' : 'Preventiva';
                      
    newPedido.id = `${newId} - ${typeLabel}`;
    
    existingPedidos.unshift(newPedido); 

    localStorage.setItem(LOCAL_STORAGE_PEDIDOS_KEY, JSON.stringify(existingPedidos));

    window.dispatchEvent(new CustomEvent('newPedidoCreated'));
};


// ===========================================
// COMPONENTES AUXILIARES
// ===========================================

const ActionButton = ({ icon, label, type = 'button', onClick, color = '#041e42' }) => (
    <button
        onClick={onClick}
        type={type}
        style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 8, padding: '10px 20px', borderRadius: 8,
            backgroundColor: color, color: 'white',
            border: 'none', cursor: 'pointer', fontWeight: 'bold',
            transition: 'background 0.2s', minWidth: 200
        }}
    >
        {icon} {label}
    </button>
);

// Componente Wrapper para estilizar o Input File (AJUSTADO)
const StyledFileInput = ({ label, onChange, name, multiple = false }) => {
    const fileRef = useRef(null);
    const [fileName, setFileName] = useState("Nenhum arquivo escolhido");

    const handleClick = () => {
        fileRef.current.click();
    };

    const handleFileChange = (e) => {
        if (onChange) onChange(e);
        const files = e.target.files;
        if (files.length > 0) {
            setFileName(files.length > 1 ? `${files.length} arquivos selecionados` : files[0].name);
        } else {
            setFileName("Nenhum arquivo escolhido");
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontWeight: 600 }}>{label}</label>
            <div 
                onClick={handleClick}
                style={{
                    display: 'flex', alignItems: 'center', cursor: 'pointer',
                    padding: '8px 15px', borderRadius: 6, border: '1px solid #041e42',
                    backgroundColor: '#041e42', color: 'white',
                    transition: 'background 0.2s', fontSize: '0.9rem',
                    height: 40 
                }}
            >
                <FaPaperclip style={{ marginRight: 8 }} />
                <span style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', flexGrow: 1 }}>
                    {fileName}
                </span>
                
                <input
                    type="file"
                    ref={fileRef}
                    name={name}
                    multiple={multiple}
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />
            </div>
            <small style={{ color: '#6b7280', fontSize: '0.75rem' }}>Clique na caixa acima para selecionar.</small>
        </div>
    );
};


// Função para formatar o preço
const formatCurrency = (value) => {
    return `R$ ${value.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
};


// ===========================================
// LÓGICA DE CÁLCULO DE ORÇAMENTO (EXPANDIDA)
// ===========================================

const calculateBudget = (formData, specs) => {
    const base = specs.base_value || MOCK_VALORES_BASE[formData.modelo] || 100000;
    let total = base * formData.quantidade;
    let markup = 1.15; // Markup base de 15%

    // --- 1. Ajuste por Especificações Básicas ---
    
    // Capacidade (Multiplicador de 0.0001 por kg sobre o total)
    total *= 1 + (formData.capacidade / 1000) * 0.15; 

    // Velocidade (Multiplicador de 10% por m/s sobre o total)
    total *= 1 + (formData.velocidade * 0.10);

    // Tensão (380V é 2% mais complexo/caro)
    if (formData.tensao === '380V') {
        total *= 1.02;
    }

    // --- 2. Ajuste por Customização e Complexidade ---

    // Customização de Cabine (10%)
    if (formData.acabamentoCabine.includes('Vidro') || formData.acabamentoCabine.includes('Madeira')) {
        total *= 1.10;
    }
    
    // Tipo de Porta (Central Rápida é 5% mais caro que Central/Lateral)
    if (formData.tipoPorta.includes('Rápida')) {
        total *= 1.05;
    }

    // Altura (Andares) - Complexidade de instalação e material (1% por andar acima de 10)
    if (formData.andares > 10) {
        const alturaFator = 1 + ((formData.andares - 10) * 0.01);
        total *= alturaFator; 
    }
    
    // Tecnologia (Monitoramento Avançado)
    if (formData.monitoramento === 'AVANCADO') {
        total *= 1.05; // +5% IoT/Sensores adicionais
    }

    // --- 3. Finalização Financeira ---

    // Aplica Markup de Venda
    total *= markup;
    
    // Desconto por Condição de Pagamento (À VISTA)
    if (formData.pagamento === 'A_VISTA') {
        total *= 0.95; // 5% de desconto
    }

    return total;
};


// ===========================================
// SEÇÃO 1: NOVO PEDIDO DE VENDA / INSTALAÇÃO
// ===========================================

const NovaVendaSection = ({ onSubmit, user }) => {
    const [formData, setFormData] = useState({
        cliente: MOCK_CLIENTES[0],
        obra: MOCK_OBRAS[0],
        modelo: MOCK_MODELOS_VENDA[0],
        quantidade: 1,
        prazo: 60,
        capacidade: 630,
        velocidade: 1.0,
        andares: 10,
        tensao: '220V',
        vendedor: user.name,
        acabamentoCabine: MOCK_ESPECIFICACOES_CUSTOM[MOCK_MODELOS_VENDA[0]].cabine[0],
        tipoPorta: MOCK_ESPECIFICACOES_CUSTOM[MOCK_MODELOS_VENDA[0]].porta[0],
        monitoramento: 'PADRAO',
        pagamento: '30_60_90',
        observacoes: ''
    });

    const specs = MOCK_ESPECIFICACOES_CUSTOM[formData.modelo] || { cabine: [], porta: [], base_value: 0 };
    const custoPreliminar = useMemo(() => calculateBudget(formData, specs), [formData, specs]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            let newState = { ...prev, [name]: (name === 'quantidade' || name === 'prazo' || name === 'capacidade' || name === 'velocidade' || name === 'andares') ? Number(value) : value };
            
            // Lógica para redefinir customizações ao mudar o modelo
            if (name === 'modelo' && MOCK_ESPECIFICACOES_CUSTOM[value]) {
                const newSpecs = MOCK_ESPECIFICACOES_CUSTOM[value];
                newState.acabamentoCabine = newSpecs.cabine[0] || '';
                newState.tipoPorta = newSpecs.porta[0] || '';
            }
            return newState;
        });
    };

    const handleFileChange = (e) => {
        // Simulação de manipulação de arquivo
        const files = e.target.files;
        setFormData(prev => ({
            ...prev,
            anexos: files.length > 0 ? `${files.length} arquivos anexados` : '',
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.cliente || !formData.obra || !formData.modelo || formData.quantidade < 1) {
            alert("Por favor, preencha todos os campos obrigatórios na seção de Venda/Instalação.");
            return;
        }

        const newPedido = {
            cliente: formData.cliente,
            obra: formData.obra,
            modelo: `${formData.modelo} (${formData.quantidade} un.) - ${formData.acabamentoCabine}`,
            status: 'Proposta', 
            previsaoEntrega: new Date(Date.now() + formData.prazo * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            responsavelAtual: formData.vendedor,
            observacoes: formData.observacoes || `Orçamento Preliminar: ${formatCurrency(custoPreliminar)}.`,
            history: [
                {
                    id: 'v1',
                    step: 1,
                    timestamp: new Date().toISOString(),
                    author: user.name,
                    action: "Pedido de Venda/Instalação ABERTO",
                    details: `Pedido inicial para ${formData.quantidade} unidade(s) do modelo ${formData.modelo}. Orçamento estimado: ${formatCurrency(custoPreliminar)}.`,
                }
            ],
            type: 'VENDA/INSTALACAO',
        };
        
        onSubmit(newPedido);
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, padding: 20 }}>
            
            <div style={{ gridColumn: 'span 4', borderBottom: '1px solid #ddd', paddingBottom: 10, marginBottom: 10 }}>
                <h4 style={{ margin: 0, color: '#0a2a66' }}><FaDollarSign style={{ marginRight: 8 }} /> 1. Venda, Engenharia e Orçamento Preliminar</h4>
            </div>

            {/* Linha 1: Base do Cliente e Vendas (4 colunas) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Cliente:</label>
                <select name="cliente" value={formData.cliente} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    {MOCK_CLIENTES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Obra/Local:</label>
                <select name="obra" value={formData.obra} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    {MOCK_OBRAS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Modelo Base:</label>
                <select name="modelo" value={formData.modelo} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    {MOCK_MODELOS_VENDA.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}><FaUsers style={{ marginRight: 5 }} /> Vendedor Responsável:</label>
                <select name="vendedor" value={formData.vendedor} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    {MOCK_VENDEDORES.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
            </div>


            {/* Linha 2: Especificações Técnicas Fundamentais (4 colunas) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}><FaWeightHanging style={{ marginRight: 5 }} /> Capacidade (kg):</label>
                <input type="number" name="capacidade" value={formData.capacidade} onChange={handleChange} min="300" max="2500" style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}><FaTachometerAlt style={{ marginRight: 5 }} /> Velocidade (m/s):</label>
                <input type="number" name="velocidade" value={formData.velocidade} onChange={handleChange} min="0.5" max="12.5" step="0.1" style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}><FaRulerVertical style={{ marginRight: 5 }} /> Nº de Andares:</label>
                <input type="number" name="andares" value={formData.andares} onChange={handleChange} min="2" max="100" style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Quantidade de Unidades:</label>
                <input type="number" name="quantidade" value={formData.quantidade} onChange={handleChange} min="1" style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            </div>

            {/* Linha 3: Customizações e Opções Avançadas (4 colunas) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Acabamento Cabine:</label>
                <select name="acabamentoCabine" value={formData.acabamentoCabine} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    {specs.cabine.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
                {/* Campo Vazio 1 */}
                <div style={{ height: 40 }}></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Tipo de Porta:</label>
                <select name="tipoPorta" value={formData.tipoPorta} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    {specs.porta.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                 {/* Campo Vazio 2 */}
                <div style={{ height: 40 }}></div>
            </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}><FaSatelliteDish style={{ marginRight: 5 }} /> Monitoramento Remoto:</label>
                <select name="monitoramento" value={formData.monitoramento} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    <option value="PADRAO">Padrão (Básico)</option>
                    <option value="AVANCADO">Avançado (IoT/Prevenção de Falhas)</option>
                </select>
                 {/* Campo Vazio 3 */}
                <div style={{ height: 40 }}></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Tensão:</label>
                <select name="tensao" value={formData.tensao} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    <option value="220V">220V Trifásico</option>
                    <option value="380V">380V Trifásico</option>
                </select>
                 {/* Campo Vazio 4 */}
                <div style={{ height: 40 }}></div>
            </div>

            {/* Linha 4: Financeiro e Prazo (4 colunas) */}
            <div style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Condição de Pagamento:</label>
                <select name="pagamento" value={formData.pagamento} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                    <option value="30_60_90">30/60/90 Dias</option>
                    <option value="A_VISTA">À Vista (Desconto 5%)</option>
                    <option value="FINANCIADO">Financiado (12x)</option>
                </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}><FaCalendarAlt style={{ marginRight: 5 }} /> Prazo Estimado (dias):</label>
                <input type="number" name="prazo" value={formData.prazo} onChange={handleChange} min="30" style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            </div>
            {/* Espaço do Orçamento (2 colunas) */}
            <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div style={{ padding: 15, background: '#e6fff0', borderRadius: 8, border: '1px solid #b3ffc6', textAlign: 'center' }}>
                    <p style={{ margin: 0, fontWeight: 700, color: '#0f9d58' }}><FaMoneyBillWave /> ORÇAMENTO PRELIMINAR</p>
                    <h3 style={{ margin: '5px 0 0', fontSize: '1.8rem', color: '#041e42' }}>{formatCurrency(custoPreliminar)}</h3>
                    <small style={{ color: '#6b7280' }}>(Cálculo de complexidade aplicado, valor não finalizado)</small>
                </div>
            </div>

            {/* Linha 5: Observações e Anexos (2 colunas cada) */}
            <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 15 }}>
                <label style={{ fontWeight: 600 }}>Observações e Requisitos Legais:</label>
                <textarea name="observacoes" value={formData.observacoes} onChange={handleChange} rows="3" style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db', resize: 'vertical' }} placeholder="Ex: Necessário Certificação LEED. Prazo de interdição da rua crítico." />
            </div>
            <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 5 }}>
                <StyledFileInput 
                    label="Anexos de Projeto (Upload):" 
                    name="anexos" 
                    onChange={handleFileChange} 
                    multiple={true} 
                />
            </div>

            <div style={{ gridColumn: 'span 4', textAlign: 'right', marginTop: 20 }}>
                <ActionButton icon={<FaCheckCircle />} label="Criar Pedido de Venda e Iniciar Processo" type="submit" color="#0f9d58" />
            </div>
        </form>
    );
};

// ===========================================
// NOVO COMPONENTE: AVISO DE SLA (Para preencher o espaço)
// ===========================================

const SLAWarning = ({ priority }) => {
    // Definido o SLA dinamicamente aqui (já estava no código, mas agora é mais central)
    const MOCK_SLA = {
        'BAIXA': { time: '72h', color: '#4285f4' },
        'MEDIA': { time: '8h', color: '#f4b400' },
        'ALTA': { time: '2h', color: '#db4437' },
    };
    const sla = MOCK_SLA[priority] || MOCK_SLA['MEDIA'];
    
    return (
        <div style={{ 
            padding: 15, // Espaçamento interno
            background: sla.color === '#db4437' ? '#fde0e0' : (sla.color === '#f4b400' ? '#fffbe6' : '#e6f0ff'),
            borderLeft: `5px solid ${sla.color}`,
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
        }}>
            <FaExclamationTriangle size={20} style={{ color: sla.color }} />
            <div>
                <strong style={{ color: '#041c44', fontSize: '0.95em' }}>
                    SLA de Atendimento Estimado: {sla.time}
                </strong>
                <p style={{ margin: 0, fontSize: '0.8em', color: '#6b7280' }}>
                    A equipe será mobilizada em {sla.time} após a abertura da OS, devido à prioridade {priority.toLowerCase()}.
                </p>
            </div>
        </div>
    );
};


// ===========================================
// SEÇÃO 2: NOVA ORDEM DE SERVIÇO (OS) (AJUSTADA)
// ===========================================

const NovaOSSection = ({ onSubmit, user }) => {
    const [formData, setFormData] = useState({
        tipo: 'CORRETIVA',
        elevadorId: MOCK_ELEVADORES_EXISTENTES[0],
        prioridade: 'MEDIA',
        equipeAlocacao: MOCK_EQUIPES_OS[0],
        descricao: '',
        dataAgendamento: '',
        faturamento: 'CONTRATO', 
        laudoAnexo: '',
        contatoEmergencia: '' // Adicionado para manter o estado
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleFileChangeOS = (e) => {
        const files = e.target.files;
        setFormData(prev => ({
            ...prev,
            laudoAnexo: files.length > 0 ? `${files.length} arquivos anexados` : '',
        }));
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.elevadorId || !formData.descricao) {
            alert("Selecione o Elevador e preencha a Descrição do Problema.");
            return;
        }

        const initialStatus = formData.tipo === 'PREVENTIVA' && formData.dataAgendamento ? 'Programação do Serviço' : 'Aberta';
        
        const newOS = {
            cliente: formData.elevadorId.split('(')[1]?.replace(')', '').trim() || 'Cliente Existente',
            obra: formData.elevadorId.split('(')[0]?.trim(), 
            modelo: formData.elevadorId.split('(')[0]?.trim(),
            status: initialStatus,
            previsaoEntrega: formData.dataAgendamento || 'Próximo dia útil',
            responsavelAtual: formData.equipeAlocacao,
            observacoes: formData.descricao,
            history: [
                {
                    id: 'os1',
                    step: 1,
                    timestamp: new Date().toISOString(),
                    author: user.name,
                    action: `OS ${formData.tipo} ABERTA - Prioridade: ${formData.prioridade}`,
                    details: `Serviço solicitado no elevador ${formData.elevadorId}. Equipe pré-alocada: ${formData.equipeAlocacao}. Faturamento: ${formData.faturamento}. Contato: ${formData.contatoEmergencia}. Anexo de Laudo: ${formData.laudoAnexo || 'Nenhum'}.`,
                }
            ],
            type: formData.tipo,
        };
        
        onSubmit(newOS);
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20, padding: 20 }}>
            
            <div style={{ gridColumn: 'span 1', borderBottom: '1px solid #ddd', paddingBottom: 10, marginBottom: 10 }}>
                <h4 style={{ margin: 0, color: '#0a2a66' }}><FaWrench style={{ marginRight: 8 }} /> 2. Ordem de Serviço (Corretiva/Preventiva)</h4>
            </div>

            {/* Início da Grade de 2 Colunas para campos rápidos */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
                
                {/* COLUNA 1: CAMPOS DE SERVIÇO */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
                    
                    {/* 1. Elevador */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <label style={{ fontWeight: 600 }}>Elevador Existente:</label>
                        <select name="elevadorId" value={formData.elevadorId} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                            {MOCK_ELEVADORES_EXISTENTES.map(id => <option key={id} value={id}>{id}</option>)}
                        </select>
                    </div>
                    
                    {/* 2. Tipo de Serviço */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <label style={{ fontWeight: 600 }}>Tipo de Serviço:</label>
                        <select name="tipo" value={formData.tipo} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                            <option value="CORRETIVA">Corretiva (Falha)</option>
                            <option value="PREVENTIVA">Preventiva (Agendada)</option>
                        </select>
                    </div>

                    {/* 3. Faturamento */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <label style={{ fontWeight: 600 }}><FaRegFileAlt style={{ marginRight: 5 }} /> Faturamento:</label>
                        <select name="faturamento" value={formData.faturamento} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                            <option value="CONTRATO">Contrato de Manutenção (Incluso)</option>
                            <option value="AVULSO">Serviço Avulso (Cobrança Extra)</option>
                        </select>
                    </div>
                    
                    {/* 4. Anexo */}
                    <StyledFileInput 
                        label="Anexo de Laudo/Foto (Falha):" 
                        name="laudoAnexo" 
                        onChange={handleFileChangeOS} 
                        multiple={false} 
                    />
                </div>

                {/* COLUNA 2: CAMPOS DE ALOCAÇÃO E CONTATO */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>

                    {/* 1. Prioridade */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <label style={{ fontWeight: 600 }}>Prioridade:</label>
                        <select name="prioridade" value={formData.prioridade} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                            <option value="BAIXA">Baixa (Estética)</option>
                            <option value="MEDIA">Média (Ajuste)</option>
                            <option value="ALTA">Alta (Elevador Parado)</option>
                        </select>
                    </div>
                    
                    {/* 2. Equipe */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <label style={{ fontWeight: 600 }}><FaTools style={{ marginRight: 5 }} /> Equipe de Alocação:</label>
                        <select name="equipeAlocacao" value={formData.equipeAlocacao} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
                            {MOCK_EQUIPES_OS.map(e => <option key={e} value={e}>{e}</option>)}
                        </select>
                    </div>

                    {/* 3. Tempo Estimado / Data Agendamento */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        {formData.tipo === 'PREVENTIVA' ? (
                            <>
                                <label style={{ fontWeight: 600 }}><FaCalendarAlt style={{ marginRight: 5 }} /> Data Desejada:</label>
                                <input type="date" name="dataAgendamento" value={formData.dataAgendamento} onChange={handleChange} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
                            </>
                        ) : (
                            <>
                                <label style={{ fontWeight: 600 }}><FaClock style={{ marginRight: 5 }} /> Tempo Estimado de Chegada:</label>
                                <input type="text" value="90 min (SLA Padrão)" readOnly disabled style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db', background: '#f8f8f8' }} />
                            </>
                        )}
                    </div>
                    
                    {/* 4. Contato Emergência */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <label style={{ fontWeight: 600 }}><FaPhone style={{ marginRight: 5 }} /> Contato no Local (Emergência):</label>
                        <input name="contatoEmergencia" type="text" placeholder="(XX) XXXXX-XXXX" onChange={handleChange} value={formData.contatoEmergencia} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
                        <small style={{ color: '#6b7280', fontSize: '0.75rem' }}>Pessoa a ser contatada na obra.</small>
                    </div>
                </div>
            </div>

            {/* NOVO COMPONENTE SLA WARNING (Agora dentro da estrutura do formulário, ocupando a linha) */}
            {/* O SLA Warning deve ser posicionado antes da Descrição Detalhada */}
            <div style={{ gridColumn: 'span 1' }}>
                <SLAWarning priority={formData.prioridade} />
            </div>

            {/* SEÇÃO DA DESCRIÇÃO DETALHADA (Agora ocupa a linha inteira, abaixo do SLA e dos campos menores) */}
            {/* Foi removido o 'gridColumn: span 2' para que o campo ocupe todo o container principal (1fr) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontWeight: 600 }}>Descrição Detalhada do Problema:</label>
                <textarea name="descricao" value={formData.descricao} onChange={handleChange} rows="6" style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db', flexGrow: 1, resize: 'vertical' }} placeholder="Detalhe a falha (corretiva) ou a requisição específica (preventiva)." />
            </div>
            
            <div style={{ gridColumn: 'span 1', textAlign: 'left', marginTop: 10 }}>
                <ActionButton icon={<FaClipboardList />} label="Abrir Ordem de Serviço" type="submit" color="#db4437" />
            </div>
        </form>
    );
};

// ===========================================
// COMPONENTE PRINCIPAL
// ===========================================

export default function CriarPedido() {
    const { user, loading } = useAuth();
    
    const hasPermission = useMemo(() => {
        return user && (user.role === 'RESP_GERAL' || user.role === 'RESP_VENDA');
    }, [user]);

    const [submissionStatus, setSubmissionStatus] = useState(null); 
    const [lastOrder, setLastOrder] = useState(null);

    if (loading) {
        return <div style={{ padding: 20 }}>Carregando dados...</div>;
    }

    if (!hasPermission) {
        return (
            <div style={{ padding: 40, textAlign: 'center', background: '#f9fafb', minHeight: '100vh' }}>
                <h2 style={{ color: '#db4437' }}><FaTimesCircle style={{marginRight: 10}} /> Acesso Negado</h2>
                <p style={{ color: '#6b7280' }}>Sua função ({user?.role || 'N/A'}) não tem permissão para criar pedidos ou ordens de serviço.</p>
                <p style={{ color: '#6b7280' }}>Apenas Responsável Geral e Responsável de Venda podem acessar esta funcionalidade.</p>
            </div>
        );
    }
    
    const handleSubmission = (orderData) => {
        addNewPedidoToStorage(orderData);
        
        setLastOrder({
            id: orderData.id.split(' - ')[0], 
            type: orderData.type,
            details: orderData.details,
            status: orderData.status,
            date: new Date().toLocaleDateString('pt-BR')
        });

        setSubmissionStatus('success');
        setTimeout(() => setSubmissionStatus(null), 8000); 
    };


    return (
        <div style={{ display: "flex", justifyContent: "center", padding: "40px 16px", background: "#f9fafb", minHeight: "100vh", boxSizing: "border-box" }}>
            <div style={{ width: "100%", maxWidth: 1200 }}>
                
                {/* TÍTULO PRINCIPAL */}
                <h2 style={{ textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: '#041c44' }}>
                    <FaPlus style={{ fontSize: '1.2em' }} /> Central de Criação de Pedidos OTIS
                </h2>
                <p style={{ color: "#6b7280", textAlign: "center", marginBottom: 30 }}>
                    Painel completo para iniciar novos projetos de instalação ou ordens de serviço complexas.
                </p>

                {submissionStatus === 'success' && (
                    <div style={{ padding: 15, background: '#e6fff0', border: '1px solid #b3ffc6', borderRadius: 8, marginBottom: 20, textAlign: 'center', fontWeight: 'bold', color: '#0f9d58' }}>
                        <FaCheckCircle style={{ marginRight: 10 }} /> Pedido #{lastOrder.id} ({lastOrder.type}) criado com sucesso! Status inicial: **{lastOrder.status}**.
                    </div>
                )}
                
                {/* GRID DE SEÇÕES */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 30 }}>
                    
                    {/* SEÇÃO DE VENDA / INSTALAÇÃO */}
                    <div style={{ 
                        background: 'white', 
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                        borderRadius: 12, 
                        border: '1px solid #e5e7eb' 
                    }}>
                        <NovaVendaSection onSubmit={handleSubmission} user={user} />
                    </div>

                    {/* SEÇÃO DE ORDEM DE SERVIÇO */}
                    <div style={{ 
                        background: 'white', 
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                        borderRadius: 12, 
                        border: '1px solid #e5e7eb' 
                    }}>
                        <NovaOSSection onSubmit={handleSubmission} user={user} />
                    </div>

                </div>

                <div style={{ marginTop: 40, padding: 20, background: '#f0f8ff', borderRadius: 8, border: '1px solid #cce5ff' }}>
                    <h4 style={{ color: '#0a2a66' }}>Resumo Operacional para o Processo</h4>
                    <p style={{ margin: 0, color: '#111827', fontSize: '0.9em' }}>
                        A criação de pedidos inicia um fluxo de trabalho (workflow): Proposta 🠖 Aprovação 🠖 Fabricação/Programação 🠖 Entrega/Execução. As informações detalhadas fornecidas aqui são cruciais para a precisão do planejamento de carga da fábrica e a alocação de recursos de instalação.
                    </p>
                </div>
            </div>
        </div>
    );
}