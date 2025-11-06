import React, { useState } from "react";
import { FaUserTie, FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import "../css/Clientes.css";

const initialClientes = [
  { id: 1, nome: "Shopping Paulista", contato: "Fernanda Ribeiro", telefone: "(11) 4002-8922", email: "fernanda@shoppingpaulista.com" },
  { id: 2, nome: "Hospital Santa Casa", contato: "Dr. João Alves", telefone: "(11) 3333-4444", email: "joao@santacasa.org" },
  { id: 3, nome: "Condomínio Azul", contato: "Marcos Silva", telefone: "(11) 95555-1111", email: "marcos@condominioazul.com" },
  { id: 4, nome: "Escritório Central", contato: "Patrícia Gomes", telefone: "(21) 92222-3333", email: "patricia@centraloffice.com" },
  { id: 5, nome: "Hotel Copacabana", contato: "Ricardo Torres", telefone: "(21) 93333-2222", email: "ricardo@copahotel.com" },
];

const Clientes = () => {
  const [clientes, setClientes] = useState(initialClientes);
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleOpenModal = (cliente) => {
    setSelectedCliente(cliente);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedCliente(null);
    setModalOpen(false);
  };

  const handleOpenDeleteModal = (cliente) => {
    setSelectedCliente(cliente);
    setDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setSelectedCliente(null);
    setDeleteModalOpen(false);
  };

  const handleDelete = () => {
    setClientes(clientes.filter((c) => c.id !== selectedCliente.id));
    handleCloseDeleteModal();
  };

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newCliente = {
      id: selectedCliente ? selectedCliente.id : Date.now(),
      nome: formData.get("nome"),
      contato: formData.get("contato"),
      telefone: formData.get("telefone"),
      email: formData.get("email"),
    };

    if (selectedCliente) {
      setClientes(clientes.map((c) => (c.id === selectedCliente.id ? newCliente : c)));
    } else {
      setClientes([...clientes, newCliente]);
    }
    handleCloseModal();
  };

  const filteredClientes = clientes.filter(
    (cliente) =>
      cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.contato.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="clientes-container">
      <div className="clientes-header">
        <h2 className="clientes-title">
          <FaUserTie /> Clientes
        </h2>
        <input
          type="text"
          placeholder="Buscar por nome ou contato..."
          className="clientes-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="add-cliente-btn" onClick={() => handleOpenModal(null)}>
          <FaPlus /> Novo Cliente
        </button>
      </div>

      <p className="clientes-subtitle">Aqui estão os clientes cadastrados no sistema OTIS.</p>

      <div className="clientes-grid">
        {filteredClientes.map((cliente) => (
          <div key={cliente.id} className="cliente-card">
            <div className="cliente-card-header">
              <h3 className="cliente-card-title">
                <FaUserTie /> {cliente.nome}
              </h3>
              <div className="cliente-card-actions">
                <button onClick={() => handleOpenModal(cliente)}><FaEdit /></button>
                <button onClick={() => handleOpenDeleteModal(cliente)}><FaTrash /></button>
              </div>
            </div>
            <p><strong>Contato:</strong> {cliente.contato}</p>
            <p><strong>Telefone:</strong> {cliente.telefone}</p>
            <p><strong>Email:</strong> {cliente.email}</p>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedCliente ? "Editar Cliente" : "Novo Cliente"}</h2>
            <form onSubmit={handleSave}>
              <input type="text" name="nome" placeholder="Nome" defaultValue={selectedCliente?.nome} required />
              <input type="text" name="contato" placeholder="Contato" defaultValue={selectedCliente?.contato} required />
              <input type="text" name="telefone" placeholder="Telefone" defaultValue={selectedCliente?.telefone} required />
              <input type="email" name="email" placeholder="Email" defaultValue={selectedCliente?.email} required />
              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal}>Cancelar</button>
                <button type="submit">{selectedCliente ? "Salvar" : "Adicionar"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="modal-overlay" onClick={handleCloseDeleteModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Confirmar Exclusão</h2>
            <p>Tem certeza que deseja excluir o cliente "{selectedCliente?.nome}"?</p>
            <div className="modal-actions">
              <button type="button" onClick={handleCloseDeleteModal}>Cancelar</button>
              <button type="button" className="delete-btn" onClick={handleDelete}>Excluir</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clientes;