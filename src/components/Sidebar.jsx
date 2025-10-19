import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/Sidebar.css';
import logo from '../assets/OtisLogo.png';

const linkDestino = "/";
const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
const [isOrdensOpen, setOrdensOpen] = useState(false);

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className='logo'>
        <Link to="/">
          <img src={logo} alt='Logo Otis' />
        </Link>
      </div>
      <ul>
        <li><Link to="/">Home</Link></li>

        <li onClick={() => setOrdensOpen(!isOrdensOpen)} className="menu-item">
          Ordens de Serviço
          <span className="arrow">{isOrdensOpen ? '▼' : '►'}</span>
        </li>

        <ul className={`submenu ${isOrdensOpen ? 'active' : ''}`}>
          <li><Link to="/corretiva">Corretiva</Link></li>
          <li><Link to="/preventiva">Preventiva</Link></li>
          <li><Link to="/instalacao">Instalação</Link></li>
          <li><Link to="/rastreamento">Rastreamento</Link></li>
          <li><Link to="/chat-temporario">Chat Temporário</Link></li>
          <li><Link to="/chat-gerente-cliente">Contato ao Gerente</Link></li>
          <li><Link to="/maquinas-ferramentas">Máquinas/Ferramentas</Link></li>
        </ul>

        <li><Link to="/estoque">Estoque</Link></li>
        <li><Link to="/filiais">Filiais</Link></li>
        <li><Link to="/usuarios">Usuários</Link></li>
        <li><Link to="/fornecedores">Fornecedores</Link></li>
        <li><Link to="/clientes">Clientes</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/catalogo">Catálogo</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;