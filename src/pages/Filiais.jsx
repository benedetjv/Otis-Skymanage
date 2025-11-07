import React, { useState } from "react";
import { FaBuilding, FaPlus, FaEdit, FaTrash, FaPhone, FaUser, FaMapMarkerAlt, FaInfoCircle, FaCodeBranch } from "react-icons/fa";
import "../css/FiliaisModerno.css";
import "../css/Animations.css";

const initialFiliais = [
  { id: 1, nome: "Filial São Paulo", endereco: "Av. Paulista, 1000", telefone: "(11) 3333-1111", responsavel: "Carlos Souza", cnpj: "12.345.678/0001-01", lastUpdate: "10/11/2025", status: "Ativa" },
  { id: 2, nome: "Filial Rio de Janeiro", endereco: "Rua das Laranjeiras, 500", telefone: "(21) 2222-2222", responsavel: "Mariana Oliveira", cnpj: "98.765.432/0001-02", lastUpdate: "09/11/2025", status: "Ativa" },
  { id: 3, nome: "Filial Belo Horizonte", endereco: "Av. Afonso Pena, 1200", telefone: "(31) 4444-3333", responsavel: "Fernanda Silva", cnpj: "11.222.333/0001-03", lastUpdate: "08/11/2025", status: "Ativa" },
  { id: 4, nome: "Filial Curitiba", endereco: "Rua XV de Novembro, 900", telefone: "(41) 5555-4444", responsavel: "Ricardo Almeida", cnpj: "22.333.444/0001-04", lastUpdate: "07/11/2025", status: "Ativa" },
  { id: 5, nome: "Filial Porto Alegre", endereco: "Av. Borges de Medeiros, 700", telefone: "(51) 6666-5555", responsavel: "Juliana Costa", cnpj: "33.444.555/0001-05", lastUpdate: "06/11/2025", status: "Ativa" },
];

const Filiais = () => {
  const [filiais, setFiliais] = useState(initialFiliais);
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedFilial, setSelectedFilial] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleOpenModal = (filial) => {
    setSelectedFilial(filial);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedFilial(null);
    setModalOpen(false);
  };

  const handleOpenDeleteModal = (filial) => {
    setSelectedFilial(filial);
    setDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setSelectedFilial(null);
    setDeleteModalOpen(false);
  };

  const handleOpenDetailsModal = (filial) => {
    setSelectedFilial(filial);
    setDetailsModalOpen(true);
  };

  const handleCloseDetailsModal = () => {
    setSelectedFilial(null);
    setDetailsModalOpen(false);
  };

  const handleDelete = () => {
    setFiliais(filiais.filter((f) => f.id !== selectedFilial.id));
    handleCloseDeleteModal();
  };

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newFilial = {
      id: selectedFilial ? selectedFilial.id : Date.now(),
      nome: formData.get("nome"),
      endereco: formData.get("endereco"),
      telefone: formData.get("telefone"),
      responsavel: formData.get("responsavel"),
      cnpj: formData.get("cnpj"),
      lastUpdate: new Date().toLocaleDateString('pt-BR'),
      status: formData.get("status"),
    };

    if (selectedFilial) {
      setFiliais(filiais.map((f) => (f.id === selectedFilial.id ? newFilial : f)));
    } else {
      setFiliais([...filiais, newFilial]);
    }
    handleCloseModal();
  };

  const filteredFiliais = filiais.filter(
    (filial) =>
      filial.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      filial.responsavel.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="filiais-container">
      <div className="filiais-header">
        <h2 className="filiais-title">
          <FaCodeBranch/> Filiais
        </h2>
        <input
          type="text"
          placeholder="Buscar por nome ou responsável..."
          className="filiais-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="add-filial-btn" onClick={() => handleOpenModal(null)}>
          <FaPlus /> Nova Filial
        </button>
      </div>

      <div className="filiais-grid">
        {filteredFiliais.map((filial) => (
          <div key={filial.id} className="filial-card">
            <div className="filial-card-header">
              <h3 className="filial-card-title">{filial.nome}</h3>
              <span className={`filial-card-status ${filial.status === 'Ativa' ? 'ativa' : 'inativa'}`}>{filial.status}</span>
            </div>
            <div className="filial-card-body">
              <p><FaMapMarkerAlt /> {filial.endereco}</p>
              <p><FaPhone /> {filial.telefone}</p>
              <p><FaUser /> {filial.responsavel}</p>
            </div>
            <div className="filial-card-footer">
              <p className="filial-card-last-update">Última atualização: {filial.lastUpdate}</p>
              <div>
                <button onClick={() => handleOpenDetailsModal(filial)}><FaInfoCircle /></button>
                <button onClick={() => handleOpenModal(filial)}><FaEdit /></button>
                <button onClick={() => handleOpenDeleteModal(filial)}><FaTrash /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedFilial ? "Editar Filial" : "Nova Filial"}</h2>
            <form onSubmit={handleSave}>
              <input type="text" name="nome" placeholder="Nome" defaultValue={selectedFilial?.nome} required />
              <input type="text" name="endereco" placeholder="Endereço" defaultValue={selectedFilial?.endereco} required />
              <input type="text" name="telefone" placeholder="Telefone" defaultValue={selectedFilial?.telefone} required />
              <input type="text" name="responsavel" placeholder="Responsável" defaultValue={selectedFilial?.responsavel} required />
              <input type="text" name="cnpj" placeholder="CNPJ" defaultValue={selectedFilial?.cnpj} required />
              <select name="status" defaultValue={selectedFilial?.status} required>
                <option value="Ativa">Ativa</option>
                <option value="Inativa">Inativa</option>
              </select>
              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal}>Cancelar</button>
                <button type="submit">{selectedFilial ? "Salvar" : "Adicionar"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="modal-overlay" onClick={handleCloseDeleteModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Confirmar Exclusão</h2>
            <p>Tem certeza que deseja excluir a filial "{selectedFilial?.nome}"?</p>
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
            <h2>{selectedFilial?.nome}</h2>
            <div className="filial-details">
              <p><FaMapMarkerAlt /> <strong>Endereço:</strong> {selectedFilial?.endereco}</p>
              <p><FaPhone /> <strong>Telefone:</strong> {selectedFilial?.telefone}</p>
              <p><FaUser /> <strong>Responsável:</strong> {selectedFilial?.responsavel}</p>
              <p><FaBuilding /> <strong>CNPJ:</strong> {selectedFilial?.cnpj}</p>
              <p><strong>Status:</strong> <span className={`filial-card-status ${selectedFilial?.status === 'Ativa' ? 'ativa' : 'inativa'}`}>{selectedFilial?.status}</span></p>
              <p><strong>Última atualização:</strong> {selectedFilial?.lastUpdate}</p>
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

export default Filiais;