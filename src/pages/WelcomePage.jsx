import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Welcomepage.css'; 
import LogoImage from '../assets/Lg Match+.png'; 

const NavBar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="logo-placeholder">
        <img src={LogoImage} alt="Match+ Logo" className="logo-img" />
      </Link>
      
      <div className="nav-links">
        <Link 
          to="/sobre" 
          className={`nav-item ${isActive('/sobre') ? 'active-link' : ''}`}
        >
          Sobre nós
        </Link>
        
        <Link 
          to="/contato" 
          className={`nav-item ${isActive('/contato') ? 'active-link' : ''}`}
        >
          Contato
        </Link>
        
        <Link to="/login" className="btn-entrar">
          Entrar
        </Link>
      </div>
    </nav>
  );
};

const WelcomePage = () => {
  return (
    <div className="welcome-container">
      
      <NavBar />

      <main className="hero-section">
        
        <div className="message-block">
          <p>+ CONEXÃO</p>
          <p>+ SEGURANÇA</p>
          <p>+ AFINIDADE</p>
          <p className="highlight">EM UM SÓ</p>
          <p className="highlight">LUGAR</p>
        </div>
        <div className="action-block">
          <div className="central-logo-placeholder">
            <img src={LogoImage} alt="Logo Central" className="central-logo-img" />
          </div>
          <div className="button-group">
            <Link to="/register" className="btn btn-primary">
              CRIAR CONTA
            </Link>
            <Link to="/login" className="btn btn-secondary">
              ENTRAR
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WelcomePage;