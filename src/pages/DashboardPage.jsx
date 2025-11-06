import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css'; 

function DashboardPage() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('userToken'); 
    navigate('/login');
    alert('Sessão encerrada com sucesso.');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="logo-text">match+ Dashboard</h1>
        <nav>
          <button onClick={handleLogout} className="btn-logout">
            Sair
          </button>
        </nav>
      </header>

      <main className="dashboard-content">
        <h2>Bem-vindo(a) ao Match+!</h2>
        <p>Você acessou uma área protegida. Login Funcional!</p>
        <div className="card-info">
            <p><strong>Status do Backend:</strong> Aguardando dados do usuário após login.</p>
            <p><strong>Próximos Passos do BDD:</strong> Implementar a rota de perfil (`/api/v1/user/profile`) e enviar os dados do usuário.</p>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;