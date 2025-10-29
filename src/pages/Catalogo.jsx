import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/Catalogo.css";
import gen2 from "../assets/gen2.jpg";
import lightplus from "../assets/lightplus.jpg";
import skyrise from "../assets/skyrise.jpg";
import { FaTimes, FaInfoCircle, FaWeightHanging, FaTachometerAlt, FaArrowsAltV, FaShieldAlt } from "react-icons/fa"; // Removido FaSearchPlus

// -------------------------------------------------------------------
// 1. DADOS DE ESPECIFICAÇÕES ADICIONAIS
// -------------------------------------------------------------------

const especificacoesElevadores = {
    "Gen2 Comfort": {
        caracteristicas: [
            "Sistema Gen2 sem engrenagens",
            "Cintas planas (Flat belts) de poliuretano",
            "Regeneração de energia (ReGen Drive)",
            "Operação silenciosa e suave",
        ],
        segmento: "Comercial e Residencial de Médio Porte",
        info_extra: "Foco em sustentabilidade e experiência do usuário. Ideal para modernizações devido ao design compacto."
    },
    "Gen2 Light Plus": {
        caracteristicas: [
            "Solução Machine-Room-Less (MRL)",
            "Cintas planas para menor manutenção",
            "Design modular e instalação rápida",
            "Baixo consumo de energia",
        ],
        segmento: "Residencial de Baixo e Médio Porte",
        info_extra: "A opção mais eficiente em custo-benefício para edifícios com até 15 andares."
    },
    "Gen 2 Skyrise": {
        caracteristicas: [
            "Tecnologia CompassPlus™ para gestão de tráfego",
            "Velocidade de até 12.5 m/s",
            "Elevador de tração para super arranha-céus",
            "Sistema de segurança avançado",
        ],
        segmento: "Arranha-céus (Super-talls) e Complexos Empresariais",
        info_extra: "Projetado para lidar com alto volume de tráfego em edifícios icônicos e muito altos."
    },
};

// -------------------------------------------------------------------
// NOVO COMPONENTE: MODAL DE IMAGEM (LIGHTBOX) REFINADO
// -------------------------------------------------------------------
const ImageModal = ({ src, alt, isOpen, onClose }) => {
    // Adiciona uma pequena transição para a entrada e saída do modal
    const modalTransitionStyle = {
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? 'auto' : 'none', // Permite cliques apenas quando visível
        transition: 'opacity 0.3s ease-in-out', // Transição suave de opacidade
    };

    return (
        // Overlay (Fundo cinza leve)
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.7)', // Fundo cinza escuro
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 2000, 
                ...modalTransitionStyle, // Aplica a transição
            }}
            onClick={onClose} 
        >
            {/* Modal Content - Estilos mais suaves */}
            <div
                style={{
                    position: 'relative',
                    maxWidth: '90%', // Aumenta um pouco para a imagem
                    maxHeight: '90%',
                    backgroundColor: 'white', // Fundo branco suave
                    borderRadius: '8px',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.4)', // Sombra mais proeminente
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '10px', // Um pouco de padding interno
                }}
                onClick={(e) => e.stopPropagation()} // Impede que o clique feche o modal
            >
                {/* Botão de fechar (posicionado dentro do modal, mas no canto superior direito) */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '10px', // Mais próximo da borda
                        right: '10px', // Mais próximo da borda
                        background: 'transparent',
                        border: 'none',
                        color: '#333', // Cor escura para contrastar com o branco
                        fontSize: '24px', // Um pouco menor
                        cursor: 'pointer',
                        zIndex: 2010, // Garante que o botão esteja acima da imagem
                    }}
                >
                    <FaTimes />
                </button>
                <img
                    src={src}
                    alt={alt}
                    style={{
                        maxWidth: '100%',
                        maxHeight: 'calc(100vh - 80px)', // Ajusta a altura máxima considerando o botão e padding
                        display: 'block',
                        borderRadius: '4px',
                        objectFit: 'contain', // Garante que a imagem se ajuste sem cortar
                    }}
                />
            </div>
        </div>
    );
};


// -------------------------------------------------------------------
// 2. NOVO COMPONENTE: PAINEL LATERAL (SIDEBAR)
// * Imagem agora se comporta como um link/botão
// -------------------------------------------------------------------

const DetalhesSidebar = ({ elevador, isOpen, onClose }) => {
    const [isImageModalOpen, setIsImageModalOpen] = useState(false); 

    const sidebarStyle = {
        position: 'fixed',
        top: 0,
        right: 0,
        width: '450px', 
        height: '100%',
        backgroundColor: 'white',
        boxShadow: isOpen ? '-6px 0 16px rgba(0, 0, 0, 0.3)' : 'none', 
        zIndex: 1050, 
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)', 
        transition: 'transform 0.4s ease-in-out', 
        overflowY: 'auto',
        padding: '20px',
    };

    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        opacity: isOpen ? 1 : 0, 
        pointerEvents: isOpen ? 'auto' : 'none', 
        zIndex: 1040,
        transition: 'opacity 0.4s ease-in-out', 
        cursor: 'pointer'
    };

    const detalhes = elevador ? { 
        ...elevador, 
        ...especificacoesElevadores[elevador.nome] 
    } : null;

    return (
        <>
            <div style={overlayStyle} onClick={onClose} />
            
            <div style={sidebarStyle}>
                {detalhes && (
                    <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #041c44', paddingBottom: '10px', marginBottom: '20px' }}>
                            <h4 style={{ margin: 0, color: '#041c44' }}>
                                <FaInfoCircle style={{ marginRight: '8px' }} /> Detalhes
                            </h4>
                            <button 
                                onClick={onClose} 
                                className="btn btn-sm"
                                style={{ background: 'transparent', border: 'none', color: '#041c44', fontSize: '20px' }}
                            >
                                <FaTimes />
                            </button>
                        </div>
                        
                        {/* Imagem CLICÁVEL - Agora sem o ícone de zoom, comportando-se como um link */}
                        <img 
                            src={detalhes.imagem} 
                            alt={detalhes.nome} 
                            onClick={() => setIsImageModalOpen(true)} // Abre o modal ao clicar na imagem
                            style={{ 
                                width: '100%', 
                                height: 'auto', 
                                borderRadius: '8px', 
                                marginBottom: '20px',
                                cursor: 'pointer', // Indica que é clicável
                                transition: 'transform 0.2s ease-in-out', // Efeito de hover suave
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'} // Pequeno zoom no hover
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} // Volta ao normal
                        />

                        <h3 style={{ marginBottom: '10px', color: '#0a2a66' }}>{detalhes.nome}</h3>
                        <p style={{ fontStyle: 'italic', color: '#666' }}>{detalhes.descricao}</p>

                        <h5 style={{ marginTop: '20px', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>
                            Especificações
                        </h5>
                        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                            <li style={{ marginBottom: '8px' }}><FaWeightHanging style={{ marginRight: '8px', color: '#041c44' }} /> Capacidade: {detalhes.capacidade}</li>
                            <li style={{ marginBottom: '8px' }}><FaTachometerAlt style={{ marginRight: '8px', color: '#041c44' }} /> Velocidade: {detalhes.velocidade}</li>
                            <li style={{ marginBottom: '8px' }}><FaArrowsAltV style={{ marginRight: '8px', color: '#041c44' }} /> Percurso Máximo: {detalhes.percurso}</li>
                            <li style={{ marginBottom: '8px' }}><FaShieldAlt style={{ marginRight: '8px', color: '#041c44' }} /> Segmento: {detalhes.segmento}</li>
                        </ul>

                        <h5 style={{ marginTop: '20px', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>
                            Diferenciais
                        </h5>
                        <ul style={{ paddingLeft: '20px', color: '#333' }}>
                            {detalhes.caracteristicas.map((carac, index) => (
                                <li key={index} style={{ marginBottom: '5px' }}>{carac}</li>
                            ))}
                        </ul>

                        <p style={{ marginTop: '30px', padding: '10px', border: 'none', borderRadius: '4px', fontSize: '0.9em', color: '#777' }}>
                            Informações adicionais: {detalhes.info_extra}
                        </p>

                        <button 
                            onClick={onClose} 
                            className="btn btn-otis" 
                            style={{ width: '100%', marginTop: '20px', padding: '10px' }}
                        >
                            Fechar Detalhes
                        </button>
                    </>
                )}
            </div>

            {/* MODAL DE IMAGEM */}
            <ImageModal 
                src={detalhes ? detalhes.imagem : ''}
                alt={detalhes ? detalhes.nome : ''}
                isOpen={isImageModalOpen}
                onClose={() => setIsImageModalOpen(false)}
            />
        </>
    );
};

// -------------------------------------------------------------------
// 3. COMPONENTE PRINCIPAL (CATALOGO)
// -------------------------------------------------------------------

export default function Catalogo() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedElevador, setSelectedElevador] = useState(null);

    const handleOpenDetails = (elevador) => {
        setSelectedElevador(elevador);
        setIsSidebarOpen(true);
    };

    const handleCloseDetails = () => {
        setIsSidebarOpen(false);
        setTimeout(() => setSelectedElevador(null), 400); 
    };

    const elevador = {
        nome: "Gen2 Comfort",
        imagem: gen2,
        capacidade: "1600 kg",
        velocidade: "1 m/s",
        percurso: "120 metros",
        descricao:
            "Alto conforto, eficiência energética e sem casa de máquinas em certas configurações.",
    };

    const elevador_2 = {
        nome: "Gen2 Light Plus",
        imagem: lightplus,
        capacidade: "1000 kg",
        velocidade: "1,75 m/s",
        percurso: "90 metros",
        descricao:
            "Modelo econômico, sem casa de máquinas, indicado para edifícios de menor porte.",
    };

    const elevador_3 = {
        nome: "Gen 2 Skyrise",
        imagem: skyrise,
        capacidade: "1600 kg",
        velocidade: "12,5 m/s",
        percurso: "600 metros",
        descricao: "Uso em edifícios altos e sofisticados, desempenho superior.",
    };

    const elevadores = [elevador, elevador_2, elevador_3];


    return (
        <div className="container my-5 ">
            <div className="flex-column justify-content-center align-items-center d-flex pt-5 pb-5">
                
                {elevadores.map((item, index) => (
                    <div className="col-md-10 mb-4" key={index}>
                        <div className="card-horizontal">
                            <img
                                src={item.imagem}
                                alt={item.nome}
                                className="card-img-left"
                            />
                            <div className="card-body-horizontal">
                                <h5 className="card-title card-title-otis mb-2">
                                    {item.nome}
                                </h5>
                                <p className="card-text card-text-otis mb-1">
                                    <strong className="card-text-strong">Capacidade:</strong>{" "}
                                    {item.capacidade}
                                </p>
                                <p className="card-text card-text-otis mb-1">
                                    <strong className="card-text-strong">Velocidade:</strong>{" "}
                                    {item.velocidade}
                                </p>
                                <p className="card-text card-text-otis mb-2">
                                    <strong className="card-text-strong">Percurso:</strong>{" "}
                                    {item.percurso}
                                </p>
                                <p className="card-text card-text-otis mb-3">
                                    {item.descricao}
                                </p>
                                <button 
                                    className="btn btn-otis"
                                    onClick={() => handleOpenDetails(item)}
                                >
                                    Ver Detalhes
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <DetalhesSidebar 
                elevador={selectedElevador} 
                isOpen={isSidebarOpen} 
                onClose={handleCloseDetails} 
            />
        </div>
    );
}