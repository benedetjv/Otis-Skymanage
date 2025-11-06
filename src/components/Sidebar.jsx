// src/components/Sidebar.jsx (VERSÃO COM FILTRO RBAC)

import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext'; 
import { MENU_ITEMS } from '../sidebarConfig'; 
import '../css/Sidebar.css';

// MOCKS DE DADOS DE USUÁRIOS (Copie do Perfil.jsx ou crie um arquivo de mocks centralizado)
const availableUsers = {
    'RESP_GERAL': { id: 'user_resp_geral', name: 'Ana Geral Silveira', role: 'RESP_GERAL', credential: 'ADMIN_00', username: 'ana.geral', email: 'ana.geral@otis.com', phone: '(11) 98765-1234', filial: 'São Paulo Matriz', departamento: 'Administração Geral', dataAdmissao: '2018-05-15', hrdScore: 95, specialist: 'Governança Global' },
    'RESP_VENDA': { id: 'user_resp_venda', name: 'João Vendas', role: 'RESP_VENDA', credential: 'VENDAS_01', username: 'joao.vendas', email: 'joao.vendas@otis.com', phone: '(11) 99999-0001', filial: 'Rio de Janeiro', departamento: 'Vendas', dataAdmissao: '2022-01-10', hrdScore: 93, specialist: 'Contratos Grandes (Acima de 50 und.)' },
    'RESP_FABRICACAO': { id: 'user_resp_fab', name: 'Maria Fabricação', role: 'RESP_FABRICACAO', credential: 'FAB_02', username: 'maria.fab', email: 'maria.fab@otis.com', phone: '(11) 99999-0002', filial: 'São Paulo Fábrica', departamento: 'Produção', dataAdmissao: '2020-07-20', hrdScore: 92, specialist: 'Cabines Customizadas e Otimização OEE' },
    'RESP_INSTALACAO': { id: 'user_resp_instal', name: 'Pedro Instalação', role: 'RESP_INSTALACAO', credential: 'INSTAL_03', username: 'pedro.inst', email: 'pedro.inst@otis.com', phone: '(21) 99999-0003', filial: 'Minas Gerais', departamento: 'Instalação', dataAdmissao: '2021-04-05', hrdScore: 91, specialist: 'Segurança NR-18 e Montagens Complexas' },
    'CLIENTE': { id: 'user_client', name: 'Empresa Alfa', role: 'CLIENTE', credential: 'CLIENTE_10', username: 'alfa.client', email: 'contato@alfa.com', phone: '(11) 55555-1212', filial: 'N/A', departamento: 'N/A', dataAdmissao: '2019-03-01', hrdScore: null, specialist: null }, // Cliente não tem hrdScore/specialist
};


const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const { user: authUser, can, logout } = useAuth(); // Renomeie 'user' para 'authUser'
  const navigate = useNavigate();

  const [isOSMenuOpen, setIsOSMenuOpen] = useState(false);
  
  if (!authUser) { // Use authUser para verificar se há um usuário logado
    return null;
  }

  // Combine as informações do usuário logado (authUser) com os detalhes do availableUsers
  const user = availableUsers[authUser.role] ? { ...authUser, ...availableUsers[authUser.role] } : authUser;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Função para formatar o nome da role
  const formatRoleName = (role) => {
    return role.replace(/_/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
  };

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : 'expanded'}`}>
      <div className="sidebar-header text-center">
        {/* Use user.name e formatRoleName(user.role) */}
        <h5 className="mt-2">Olá, {user.name.split(' ')[0]}</h5> 
        <p className="text-light small">{formatRoleName(user.role)}</p> 
      </div>
      
      <ul className="nav flex-column flex-grow-1">
        <li className="nav-item">
          <NavLink to="/home" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
            <i className="fas fa-home me-2"></i> {/* Exemplo de ícone, ajuste conforme sua biblioteca */}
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
              <i className={`fas ${isOSMenuOpen ? 'fa-chevron-down' : 'fa-chevron-right'} me-2`}></i> {/* Ícone de seta */}
              {!isCollapsed && <span>Ordens de Serviço</span>}
            </a>
          </li>
          <ul className={`submenu ${isOSMenuOpen && !isCollapsed ? 'active' : ''}`}>
            {can('VISUALIZAR_CORRETIVA') && (
              <li><NavLink to="/corretiva" className="nav-link sub-link"><i className="fas fa-wrench me-2"></i> Corretiva</NavLink></li>
            )}
            {can('VISUALIZAR_PREVENTIVA') && (
              <li><NavLink to="/preventiva" className="nav-link sub-link"><i className="fas fa-tools me-2"></i> Preventiva</NavLink></li>
            )}
            <li><NavLink to="/instalacao" className="nav-link sub-link"><i className="fas fa-hammer me-2"></i> Instalação</NavLink></li>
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
                    {/* Exemplo de ícone, substitua por seu ícone real */}
                    <i className={`fas ${item.icon || 'fa-circle'} me-2`}></i> 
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
            <i className="fas fa-sign-out-alt me-2"></i> {/* Ícone de sair */}
            {!isCollapsed && <span>Sair</span>}
          </button>
        </li>
      </ul>
      
    </div>
  );
};

export default Sidebar;