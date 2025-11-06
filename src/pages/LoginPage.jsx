import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api'; 
import './LoginPage.css'; 
import LogoImage from '../assets/Lg Match+.png'; 

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { 
        email,
        password,
      });

      if (response.data && response.data.token) { 
        localStorage.setItem('userToken', response.data.token);
        navigate('/dashboard'); 
      } else {
         setError('Resposta inesperada do servidor. Token não encontrado.');
      }

    } catch (err) {
      console.error('Erro de Login:', err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Falha na conexão com o servidor. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        
        <img src={LogoImage} alt="Match+ Logo" className="login-logo" />
        
        <h2 className="welcome-message">Bem-vindo(a) de volta!</h2>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label htmlFor="email">Email ou Usuário</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Email@exemplo.com"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <div className="password-input-wrapper">
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                />
                <span className="password-toggle-icon">👁️</span> 
            </div>
            
            <Link to="/forgot-password" className="forgot-password-link">Esqueci a senha</Link>
          </div>

          <button type="submit" className="btn-primary-full" disabled={loading}>
            {loading ? 'Entrando...' : 'ENTRAR'}
          </button>
        </form>

        <p className="login-with-text">Faça login com</p>

        <button className="btn-social-google">
            <span className="google-icon-placeholder">G</span> 
            Continuar com Google
        </button>

        <p className="footer-link">
          Não possui conta? <Link to="/register" className="highlight-link">Cadastre-se</Link>
        </p>

      </div>
      <Link to="/" className="back-arrow">
        &#10094;
      </Link>
    </div>
  );
}

export default LoginPage;