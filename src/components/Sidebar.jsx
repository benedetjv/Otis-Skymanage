// src/components/Sidebar.jsx

import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext'; 
import { MENU_ITEMS } from '../sidebarConfig'; 
import '../css/Sidebar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
    faHome, 
    faSignOutAlt, 
    faWrench, 
    faTools, 
    faHammer, 
    faChevronDown, 
    faChevronRight, 
    faShieldAlt,
    // Ícones Personalizados para MENU_ITEMS
    faMapMarkerAlt, // Rastreamento
    faCogs,        // Estoque
    faTruckMoving,  // Fornecedores
    faUsers,        // Clientes e Usuários
    faUserTie,
    faBookOpen,     // Catálogo
    faCodeBranch,   // Filiais
    faMinus,         // Ícone de fallback (se necessário)
    faShoppingCart, // NOVO ÍCONE: Criar Pedido
} from '@fortawesome/free-solid-svg-icons';

const availableUsers = {
    'RESP_GERAL': { id: 'user_resp_geral', name: 'Ana Geral Silveira', role: 'RESP_GERAL', credential: 'ADMIN_00', username: 'ana.geral', email: 'ana.geral@otis.com', phone: '(11) 98765-1234', filial: 'São Paulo Matriz', departamento: 'Administração Geral', dataAdmissao: '2018-05-15', hrdScore: 95, specialist: 'Governança Global' },
    'RESP_VENDA': { id: 'user_resp_venda', name: 'João Vendas', role: 'RESP_VENDA', credential: 'VENDAS_01', username: 'joao.vendas', email: 'joao.vendas@otis.com', phone: '(11) 99999-0001', filial: 'Rio de Janeiro', departamento: 'Vendas', dataAdmissao: '2022-01-10', hrdScore: 93, specialist: 'Contratos Grandes (Acima de 50 und.)' },
    'RESP_FABRICACAO': { id: 'user_resp_fab', name: 'Maria Fabricação', role: 'RESP_FABRICACAO', credential: 'FAB_02', username: 'maria.fab', email: 'maria.fab@otis.com', phone: '(11) 99999-0002', filial: 'São Paulo Fábrica', departamento: 'Produção', dataAdmissao: '2020-07-20', hrdScore: 92, specialist: 'Cabines Customizadas e Otimização OEE' },
    'RESP_INSTALACAO': { id: 'user_resp_instal', name: 'Pedro Instalação', role: 'RESP_INSTALACAO', credential: 'INSTAL_03', username: 'pedro.inst', email: 'pedro.inst@otis.com', phone: '(21) 99999-0003', filial: 'Minas Gerais', departamento: 'Instalação', dataAdmissao: '2021-04-05', hrdScore: 91, specialist: 'Segurança NR-18 e Montagens Complexas' },
    'CLIENTE': { id: 'user_client', name: 'Empresa Alfa', role: 'CLIENTE', credential: 'CLIENTE_10', username: 'alfa.client', email: 'contato@alfa.com', phone: '(11) 55555-1212', filial: 'N/A', departamento: 'N/A', dataAdmissao: '2019-03-01', hrdScore: null, specialist: null },
};

// Mapeamento dos labels para os ícones importados
const IconMap = {
    'Rastreamento': faMapMarkerAlt,
    'Criar Pedido': faShoppingCart, // NOVO MAPA ADICIONADO
    'Estoque': faCogs,
    'Fornecedores': faTruckMoving,
    'Clientes': faUserTie,
    'Catálogo': faBookOpen,
    'Filiais': faCodeBranch,
    'Usuários': faUsers,
};

// Item manual que será injetado no início
const createOrderMenuItem = { label: 'Criar Pedido', path: '/criar-pedido', requiredPermission: 'CRIAR_PEDIDO' };


const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const { user: authUser, can, logout } = useAuth(); 
  const navigate = useNavigate();

  const [isOSMenuOpen, setIsOSMenuOpen] = useState(false);
  
  if (!authUser) { 
    return null;
  }

  const user = availableUsers[authUser.role] ? { ...authUser, ...availableUsers[authUser.role] } : authUser;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatRoleName = (role) => {
    return role.replace(/_/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
  };

  // Combinar o item de criação de pedido com o resto dos itens do menu, garantindo que ele vá abaixo de Rastreamento (se Rastreamento for o primeiro item em MENU_ITEMS)
  const filteredMenuItems = MENU_ITEMS
          .filter(item => !['/', '/corretiva', '/preventiva', '/instalacao'].includes(item.path));
    
  // Encontra a posição do Rastreamento para inserir "Criar Pedido" logo depois
  const rastreamentoIndex = filteredMenuItems.findIndex(item => item.label === 'Rastreamento');
  let finalMenuItems = [...filteredMenuItems];

  // Se Rastreamento for encontrado e o item Criar Pedido não estiver na lista original (assumindo que ele não está)
  if (rastreamentoIndex !== -1 && !finalMenuItems.some(item => item.label === 'Criar Pedido')) {
    finalMenuItems.splice(rastreamentoIndex + 1, 0, createOrderMenuItem);
  } else if (rastreamentoIndex === -1 && !finalMenuItems.some(item => item.label === 'Criar Pedido')) {
     // Caso Rastreamento não esteja na lista, colocamos Criar Pedido no topo do bloco dinâmico
     finalMenuItems.unshift(createOrderMenuItem);
  }


  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : 'expanded'}`}>
      <div className="sidebar-header text-center">
        <h5 className="mt-2">Olá, {user.name.split(' ')[0]}</h5> 
        <p className="text-light small">{formatRoleName(user.role)}</p> 
      </div>
      
      <ul className="nav flex-column flex-grow-1">
        <li className="nav-item">
          <NavLink to="/home" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
            <FontAwesomeIcon icon={faHome} className="me-2" />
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
              <FontAwesomeIcon 
                  icon={isOSMenuOpen ? faChevronDown : faChevronRight} 
                  className="me-2" 
              />
              {!isCollapsed && <span>Ordens de Serviço</span>}
            </a>
          </li>
          <ul className={`submenu ${isOSMenuOpen && !isCollapsed ? 'active' : ''}`}>
            {can('VISUALIZAR_CORRETIVA') && (
              <li><NavLink to="/corretiva" className="nav-link sub-link"><FontAwesomeIcon icon={faWrench} className="me-2" /> Corretiva</NavLink></li>
            )}
            {can('VISUALIZAR_PREVENTIVA') && (
              <li><NavLink to="/preventiva" className="nav-link sub-link"><FontAwesomeIcon icon={faShieldAlt} className="me-2" /> Preventiva</NavLink></li>
            )}
            <li><NavLink to="/instalacao" className="nav-link sub-link"><FontAwesomeIcon icon={faTools} className="me-2" /> Instalação</NavLink></li>
          </ul>
        </>

        {finalMenuItems // Usando a lista final com o novo item inserido
          .map((item) => {
            const isPermRequired = item.requiredPermission;
            // Obter o ícone mapeado, usando faMinus como fallback
            const iconToUse = IconMap[item.label] || faMinus; 
            
            if (!isPermRequired || can(isPermRequired)) {
              return (
                <li className="nav-item" key={item.path}>
                  <NavLink 
                    to={item.path} 
                    className={({ isActive }) => 
                      "nav-link" + (isActive ? " active" : "")
                    }
                  >
                    <FontAwesomeIcon 
                        icon={iconToUse} // Usando o ícone personalizado
                        className="me-2 fa-sm" // Mantendo o tamanho pequeno (fa-sm)
                    />
                    {!isCollapsed && <span>{item.label}</span>}
                  </NavLink>
                </li>
              );
            }
            return null;
          })}

        <li className="nav-item mt-auto mb-2">
          <button onClick={handleLogout} className="nav-link text-start w-100">
            <FontAwesomeIcon icon={faSignOutAlt} className="me-2" />
            {!isCollapsed && <span>Sair</span>}
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;