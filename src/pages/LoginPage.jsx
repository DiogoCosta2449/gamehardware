import React, { useState } from 'react';
import { useApp } from '../contexts/AppProvider';
import './LoginPage.css';

function LoginPage() {
  const { login, setPage } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const success = login(username, password);
    if (success) {
      setUsername('');
      setPassword('');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Entra na tua conta GameHardware</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Utilizador
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Manuel ou Diogo"
              required
            />
          </label>
          <label>
            Senha
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="senha123 ou admin123"
              required
            />
          </label>
          <button type="submit" className="btn btn-primary">
            Entrar
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setPage('home')}>
            Voltar
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
