// src/components/Sidebar.jsx (VERSÃO COM FILTRO RBAC)

import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext'; 
import { MENU_ITEMS } from '../sidebarConfig'; 
import '../css/Sidebar.css';


const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const { user, can, logout } = useAuth(); 
  const navigate = useNavigate();

  const [isOSMenuOpen, setIsOSMenuOpen] = useState(false);
  
  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : 'expanded'}`}>
      <div className="sidebar-header text-center">
        <h5 className="mt-2">Olá, {user.name.split(' ')[0]}</h5>
        <p className="text-muted small">{user.role}</p> 
      </div>
      
      <ul className="nav flex-column flex-grow-1">
        <li className="nav-item">
          <NavLink to="/home" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
            {!isCollapsed && <span>Home</span>}
          </NavLink>
        </li>

        <>
          <li className="nav-item">
            <a 
              href="#" 
              className="nav-link" 
              onClick={(e) => {
                e.preventDefault();
                setIsOSMenuOpen(!isOSMenuOpen);
              }}
              aria-expanded={isOSMenuOpen}
            >
              <span style={{ marginRight: '1vh', width: '1vh' }}>{isOSMenuOpen ? '▼' : '▶'}</span>
              {!isCollapsed && <span>Ordens de Serviço</span>}
            </a>
          </li>
          <ul className={`submenu ${isOSMenuOpen && !isCollapsed ? 'active' : ''}`}>
            {can('VISUALIZAR_CORRETIVA') && (
              <li><NavLink to="/corretiva" className="nav-link sub-link">Corretiva</NavLink></li>
            )}
            {can('VISUALIZAR_PREVENTIVA') && (
              <li><NavLink to="/preventiva" className="nav-link sub-link">Preventiva</NavLink></li>
            )}
            <li><NavLink to="/instalacao" className="nav-link sub-link">Instalação</NavLink></li>
          </ul>
        </>

        {MENU_ITEMS
          .filter(item => !['/', '/corretiva', '/preventiva', '/instalacao'].includes(item.path)) 
          .map((item) => {
            const isPermRequired = item.requiredPermission;
            if (!isPermRequired || can(isPermRequired)) {
              return (
                <li className="nav-item" key={item.path}>
                  <NavLink 
                    to={item.path} 
                    className={({ isActive }) => 
                      "nav-link" + (isActive ? " active" : "")
                    }
                  >
                    {/* Espaço para o ícone a ser adicionado depois */}
                    {!isCollapsed && <span>{item.label}</span>}
                  </NavLink>
                </li>
              );
            }
            return null;
          })}

        {/* Botão de Sair / Trocar Usuário */}
        <li className="nav-item mt-auto mb-2">
          <button onClick={handleLogout} className="nav-link text-start w-100">
            {!isCollapsed && <span>Sair</span>}
          </button>
        </li>
      </ul>
      
    </div>
  );
};

export default Sidebar;