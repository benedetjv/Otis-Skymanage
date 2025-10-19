import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import ChatGerenteCliente from './pages/ChatGerenteCliente.jsx';
import ChatTemporario from './pages/ChatTemporario.jsx';
import MaquinasFerramentas from './pages/MaquinasFerramentas.jsx';
import Home from './pages/Home.jsx';
import RecuperarSenha from './pages/RecuperarSenha.jsx';
import Corretiva from './pages/Corretiva.jsx';
import Preventiva from './pages/Preventiva.jsx';
import Instalacao from './pages/Instalacao.jsx';
import Rastreamento from './pages/Rastreamento.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Estoque from './pages/Estoque.jsx';
import Fornecedores from './pages/Fornecedores.jsx';
import Filiais from './pages/Filiais.jsx';
import Clientes from './pages/Clientes.jsx';
import Login from './pages/Login.jsx';
import Buscar from "./pages/Buscar.jsx";
import Catalogo from './pages/Catalogo.jsx';
import './css/App.css';


const App = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <Router>
      <div className="app">
        <Sidebar isCollapsed={isSidebarCollapsed} setIsCollapsed={setIsSidebarCollapsed} />
        <Header 
          isSidebarCollapsed={isSidebarCollapsed} 
          toggleSidebar={toggleSidebar} 
          className={isSidebarCollapsed ? 'collapsed' : 'expanded'} 
        />
        <div className="main-content" style={{ marginTop: '60px', marginLeft: isSidebarCollapsed ? '0' : '220px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/corretiva" element={<Corretiva />} />
            <Route path="/preventiva" element={<Preventiva />} />
            <Route path="/instalacao" element={<Instalacao />} />
            <Route path="/recuperar-senha" element={<RecuperarSenha />} />
            <Route path="/rastreamento" element={<Rastreamento />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/estoque" element={<Estoque />} />
            <Route path="/fornecedores" element={<Fornecedores />} />
            <Route path="/filiais" element={<Filiais />} />
            <Route path="/chat-temporario" element={<ChatTemporario />} />
            <Route
              path="/chat-gerente-cliente"
              element={<ChatGerenteCliente />}
            />
            <Route
              path="/maquinas-ferramentas"
              element={<MaquinasFerramentas />}
            />
            <Route path="/login" element={<Login />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/buscar" element={<Buscar />} />
            <Route path="/catalogo" element={<Catalogo />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;