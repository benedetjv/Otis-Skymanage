import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBars,
  FaBell,
  FaTasks,
  FaUserCircle,
  FaSearch,
} from "react-icons/fa";
import { useAuth } from "../AuthContext";
import "../css/Header.css";
import "../pages/Perfil.jsx";

const Header = ({ isSidebarCollapsed, toggleSidebar }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [term, setTerm] = useState("");

  const handleSearch = () => {
    const q = term.trim();
    if (!q) return;
    navigate(`/buscar?q=${encodeURIComponent(q)}`);
  };


  const handleNotificationsClick = () => {
    navigate("/notificacoes"); 
    console.log("Notificações clicado!"); 
  };

  const handleTasksClick = () => {
    navigate("/tarefas"); 
    console.log("Tarefas clicado!");
  };

  const handleProfileClick = () => {
    navigate("/perfil"); 
    console.log("Perfil clicado!");
  };


  return (
    <div className={`header ${isSidebarCollapsed ? "collapsed" : "expanded"}`}>
      <div className="header-content">
        <div className="header-left">
          <FaBars className="hamburger-icon" onClick={toggleSidebar} />
        </div>

        <div className="header-center">
          <div className="header-search">
            <FaSearch
              className="search-icon"
              onClick={handleSearch}
              role="button"
            />
            <input
              type="text"
              placeholder="Pesquisar..."
              className="search-input"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              aria-label="Pesquisar"
            />
          </div>
        </div>

        <div className="header-right">
          <div className="dropdown">
            <FaBell
              className="dropdown-icon"
              onClick={handleNotificationsClick}
            />
          </div>

          <div className="dropdown">
            <FaTasks
              className="dropdown-icon"
              onClick={handleTasksClick} 
            />
          </div>

          {user && (
            <div className="dropdown">
              <FaUserCircle
                className="dropdown-icon profile-icon"
                onClick={handleProfileClick} 
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;