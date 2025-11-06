import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api'; 
import './LoginPage.css'; 
import LogoImage from '../assets/Lg Match+.png'; 

function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); 
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false); 
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); 

  const handleCpfChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); 
    value = value.slice(0, 11); 

    if (value.length > 3) {
      value = value.replace(/^(\d{3})(\d)/, '$1.$2');
    }
    if (value.length > 7) {
      value = value.replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
    }
    if (value.length > 11) {
      value = value.replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    
    setCpf(value);
  };

  const handleBirthdateChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); 
    value = value.slice(0, 8); 

    if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d)/, '$1/$2');
    }
    if (value.length > 5) {
      value = value.replace(/^(\d{2})\/(\d{2})(\d)/, '$1/$2/$3');
    }

    setBirthdate(value);
  };
  
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  
  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    if (password !== confirmPassword) {
      setError('As senhas não coincidem. Por favor, verifique.');
      return;
    }

    setLoading(true);
    
    const cpfClean = cpf.replace(/\D/g, '');
    const birthdateClean = birthdate.split('/').reverse().join('-'); 
    
    if (cpfClean.length !== 11 || birthdate.length !== 10) {
        setError('CPF ou Data de Nascimento inválidos. Verifique o formato.');
        setLoading(false);
        return;
    }

    try {
      const userData = {
        name,
        email,
        cpf: cpfClean, 
        birthdate: birthdateClean, 
        password,
      };

      const response = await api.post('/auth/register', userData); 

      if (response.status === 201 || response.status === 200) { 
        alert('Cadastro realizado com sucesso! Faça login para continuar.'); 
        navigate('/login'); 
      }

    } catch (err) {
      console.error('Erro de Registro:', err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Falha ao conectar ao servidor. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Link to="/" className="back-arrow">&#10094;</Link> 

      <div className="login-card">
        
        <img src={LogoImage} alt="Match+ Logo" className="login-logo" />
        
        <h2 className="welcome-message">Crie sua conta</h2>

        {error && <p className="error-message error-box">{error}</p>}

        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label htmlFor="name">Nome Completo</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)}
              required placeholder="Seu nome"/>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}
              required placeholder="seuemail@exemplo.com"/>
          </div>

          <div className="form-group">
            <label htmlFor="cpf">CPF</label>
            <input 
              type="text" 
              id="cpf" 
              value={cpf} 
              onChange={handleCpfChange} 
              required 
              placeholder="000.000.000-00"
              maxLength="14" 
            />
          </div>

          <div className="form-group">
            <label htmlFor="birthdate">Data de Nascimento</label>
            <input 
              type="text" 
              id="birthdate" 
              value={birthdate} 
              onChange={handleBirthdateChange} 
              required 
              placeholder="dd/mm/aaaa"
              maxLength="10" 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <div className="password-input-wrapper">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  id="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                  placeholder="••••••••"
                />
                <span className="password-toggle-icon" onClick={togglePasswordVisibility}>
                    {showPassword ? '🙈' : '👁️'}
                </span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirme a Senha</label>
            <div className="password-input-wrapper">
                <input 
                  type={showConfirmPassword ? 'text' : 'password'} 
                  id="confirmPassword" 
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required 
                  placeholder="••••••••"
                />
                <span className="password-toggle-icon" onClick={toggleConfirmPasswordVisibility}>
                    {showConfirmPassword ? '🙈' : '👁️'}
                </span>
            </div>
          </div>


          <button type="submit" className="btn-primary-full" disabled={loading}>
            {loading ? 'Cadastrando...' : 'CADASTRAR'}
          </button>
        </form>

        <p className="login-with-text">Cadastre-se com</p>

        <button className="btn-social-google">
            <span className="google-icon-placeholder">G</span> 
            Continuar com Google
        </button>

        <p className="footer-link">
          Já possui conta? <Link to="/login" className="highlight-link">Entrar</Link>
        </p>

      </div>
    </div>
  );
}

export default RegisterPage;