import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Sidebar from './components/Sidebar.jsx';
import Modal from './components/Modal.jsx';
import './css/App.css'; // para o conteúdo principal

const App = () => {
  const [isModalOpen, setModalOpen] = useState(false); // useState agora funciona

  return (
    <div className="app">
      <Sidebar onOrdensClick={() => setModalOpen(true)} />
      
      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        <h2>Ordens de Serviço</h2>
        <p>Selecione o tipo de ordem:</p>
        <ul>
          <li>Corretiva</li>
          <li>Preventiva</li>
          <li>Instalação</li>
        </ul>
      </Modal>

      <div className="main-content">
        <h1>Dashboard OTIS</h1>
      </div>
    </div>
  );
};

export default App;