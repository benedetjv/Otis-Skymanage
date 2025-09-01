
import React from 'react';

// CSS
import '../css/sidebar.css'; 

// Assets
import logo from '../assets/OtisLogo.png';



const Sidebar = ({ onOrdensClick }) => { // <-- aqui
  return (
    <div className="sidebar">
      <div className='logo'>
        <img src={logo} alt='Logo Otis' />
      </div>
      <ul>
        <li>Home</li>
        <li onClick={onOrdensClick}>Ordens de Serviço</li>
        <li>Estoque</li>
        <li>Filiais</li>
        <li>Usuários</li>
        <li>Fornecedores</li>
        <li>Clientes</li>
      </ul>
    </div>
  );
};

export default Sidebar;