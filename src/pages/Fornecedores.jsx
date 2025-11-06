import React, { useState } from "react";
import { FaTruck, FaPlus, FaEdit, FaTrash, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaDollarSign, FaBuilding, FaInfoCircle } from "react-icons/fa";
import "../css/FornecedoresModerno.css";
import "../css/Animations.css";

const initialFornecedores = [
  {
    id: 1, nome: "Metalúrgica Silva", contato: "(11) 99999-1111", email: "contato@metalurgicasilva.com",
    categoria: "Estruturas", cnpj: "12.345.678/0001-90", endereco: "Av. das Indústrias, 100", tempoResposta: "24h", valorMedio: "R$ 10.000",
    lastUpdate: "10/11/2025", status: "Ativo"
  },
  {
    id: 2, nome: "Elétrica Luz Forte", contato: "(11) 98888-2222", email: "vendas@luzforte.com",
    categoria: "Elétrica", cnpj: "98.765.432/0001-12", endereco: "Rua das Lâmpadas, 200", tempoResposta: "12h", valorMedio: "R$ 5.000",
    lastUpdate: "09/11/2025", status: "Ativo"
  },
  {
    id: 3, nome: "Vidraçaria Cristal", contato: "(11) 97777-3333", email: "atendimento@cristal.com",
    categoria: "Vidros", cnpj: "11.222.333/0001-44", endereco: "Av. Cristalina, 50", tempoResposta: "48h", valorMedio: "R$ 7.500",
    lastUpdate: "08/11/2025", status: "Inativo"
  },
  {
    id: 4, nome: "Hidráulica Aqua", contato: "(11) 96666-4444", email: "suporte@aqua.com",
    categoria: "Hidráulica", cnpj: "55.666.777/0001-88", endereco: "Rua das Águas, 300", tempoResposta: "24h", valorMedio: "R$ 6.000",
    lastUpdate: "07/11/2025", status: "Ativo"
  },
  {
    id: 5, nome: "Pinturas Premium", contato: "(11) 95555-5555", email: "orcamento@premium.com",
    categoria: "Pintura", cnpj: "99.888.777/0001-22", endereco: "Av. Cores, 150", tempoResposta: "36h", valorMedio: "R$ 4.500",
    lastUpdate: "06/11/2025", status: "Ativo"
  },
];

const Fornecedores = () => {
  const [fornecedores, setFornecedores] = useState(initialFornecedores);
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedFornecedor, setSelectedFornecedor] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("Todos");

  const handleOpenModal = (fornecedor) => {
    setSelectedFornecedor(fornecedor);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedFornecedor(null);
    setModalOpen(false);
  };

  const handleOpenDeleteModal = (fornecedor) => {
    setSelectedFornecedor(fornecedor);
    setDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setSelectedFornecedor(null);
    setDeleteModalOpen(false);
  };

  const handleOpenDetailsModal = (fornecedor) => {
    setSelectedFornecedor(fornecedor);
    setDetailsModalOpen(true);
  };

  const handleCloseDetailsModal = () => {
    setSelectedFornecedor(null);
    setDetailsModalOpen(false);
  };

  const handleDelete = () => {
    setFornecedores(fornecedores.filter((f) => f.id !== selectedFornecedor.id));
    handleCloseDeleteModal();
  };

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newFornecedor = {
      id: selectedFornecedor ? selectedFornecedor.id : Date.now(),
      nome: formData.get("nome"),
      contato: formData.get("contato"),
      email: formData.get("email"),
      categoria: formData.get("categoria"),
      cnpj: formData.get("cnpj"),
      endereco: formData.get("endereco"),
      tempoResposta: formData.get("tempoResposta"),
      valorMedio: formData.get("valorMedio"),
      lastUpdate: new Date().toLocaleDateString('pt-BR'),
      status: formData.get("status"),
    };

    if (selectedFornecedor) {
      setFornecedores(fornecedores.map((f) => (f.id === selectedFornecedor.id ? newFornecedor : f)));
    } else {
      setFornecedores([...fornecedores, newFornecedor]);
    }
    handleCloseModal();
  };

  const filteredFornecedores = fornecedores
    .filter(
      (fornecedor) =>
        fornecedor.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fornecedor.categoria.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(
      (fornecedor) =>
        filterCategory === "Todos" || fornecedor.categoria === filterCategory
    );

  const categories = ["Todos", ...new Set(initialFornecedores.map((f) => f.categoria))];

  return (
    <div className="fornecedores-container">
      <div className="fornecedores-header">
        <h2 className="fornecedores-title">
          <FaTruck /> Fornecedores
        </h2>
        <div className="fornecedores-filters">
          <input
            type="text"
            placeholder="Buscar por nome ou categoria..."
            className="fornecedores-search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="fornecedores-category-filter"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <button className="add-fornecedor-btn" onClick={() => handleOpenModal(null)}>
          <FaPlus /> Novo Fornecedor
        </button>
      </div>

      <div className="fornecedores-grid">
        {filteredFornecedores.map((fornecedor) => (
          <div key={fornecedor.id} className="fornecedor-card">
            <div className="fornecedor-card-header">
              <h3 className="fornecedor-card-title">{fornecedor.nome}</h3>
              <span className={`fornecedor-card-status ${fornecedor.status === 'Ativo' ? 'ativo' : 'inativo'}`}>{fornecedor.status}</span>
            </div>
            <div className="fornecedor-card-body">
              <p><FaEnvelope /> {fornecedor.email}</p>
              <p><FaClock /> {fornecedor.tempoResposta}</p>
              <p><FaDollarSign /> {fornecedor.valorMedio}</p>
            </div>
            <div className="fornecedor-card-footer">
              <p className="fornecedor-card-last-update">Última atualização: {fornecedor.lastUpdate}</p>
              <div>
                <button onClick={() => handleOpenDetailsModal(fornecedor)}><FaInfoCircle /></button>
                <button onClick={() => handleOpenModal(fornecedor)}><FaEdit /></button>
                <button onClick={() => handleOpenDeleteModal(fornecedor)}><FaTrash /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedFornecedor ? "Editar Fornecedor" : "Novo Fornecedor"}</h2>
            <form onSubmit={handleSave}>
              <input type="text" name="nome" placeholder="Nome" defaultValue={selectedFornecedor?.nome} required />
              <input type="text" name="contato" placeholder="Contato" defaultValue={selectedFornecedor?.contato} required />
              <input type="email" name="email" placeholder="Email" defaultValue={selectedFornecedor?.email} required />
              <input type="text" name="categoria" placeholder="Categoria" defaultValue={selectedFornecedor?.categoria} required />
              <input type="text" name="cnpj" placeholder="CNPJ" defaultValue={selectedFornecedor?.cnpj} required />
              <input type="text" name="endereco" placeholder="Endereço" defaultValue={selectedFornecedor?.endereco} required />
              <input type="text" name="tempoResposta" placeholder="Tempo de Resposta" defaultValue={selectedFornecedor?.tempoResposta} required />
              <input type="text" name="valorMedio" placeholder="Valor Médio" defaultValue={selectedFornecedor?.valorMedio} required />
              <select name="status" defaultValue={selectedFornecedor?.status} required>
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
              </select>
              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal}>Cancelar</button>
                <button type="submit">{selectedFornecedor ? "Salvar" : "Adicionar"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="modal-overlay" onClick={handleCloseDeleteModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Confirmar Exclusão</h2>
            <p>Tem certeza que deseja excluir o fornecedor "{selectedFornecedor?.nome}"?</p>
            <div className="modal-actions">
              <button type="button" onClick={handleCloseDeleteModal}>Cancelar</button>
              <button type="button" className="delete-btn" onClick={handleDelete}>Excluir</button>
            </div>
          </div>
        </div>
      )}

      {isDetailsModalOpen && (
        <div className="modal-overlay" onClick={handleCloseDetailsModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedFornecedor?.nome}</h2>
            <div className="fornecedor-details">
              <p><FaPhone /> <strong>Contato:</strong> {selectedFornecedor?.contato}</p>
              <p><FaEnvelope /> <strong>Email:</strong> {selectedFornecedor?.email}</p>
              <p><FaBuilding /> <strong>CNPJ:</strong> {selectedFornecedor?.cnpj}</p>
              <p><FaMapMarkerAlt /> <strong>Endereço:</strong> {selectedFornecedor?.endereco}</p>
              <p><FaClock /> <strong>Tempo de Resposta:</strong> {selectedFornecedor?.tempoResposta}</p>
              <p><FaDollarSign /> <strong>Valor Médio:</strong> {selectedFornecedor?.valorMedio}</p>
              <p><strong>Categoria:</strong> {selectedFornecedor?.categoria}</p>
              <p><strong>Status:</strong> <span className={`fornecedor-card-status ${selectedFornecedor?.status === 'Ativo' ? 'ativo' : 'inativo'}`}>{selectedFornecedor?.status}</span></p>
              <p><strong>Última atualização:</strong> {selectedFornecedor?.lastUpdate}</p>
            </div>
            <div className="modal-actions">
              <button type="button" onClick={handleCloseDetailsModal}>Fechar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fornecedores;

