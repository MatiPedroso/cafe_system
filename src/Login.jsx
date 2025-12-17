import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [dni, setDni] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Credenciales hardcodeadas (en producción deberían venir del backend)
    if (dni === '12345678' && password === 'mozo123') {
      onLogin();
      navigate('/operador');
    } else {
      setError('DNI o contraseña incorrectos');
      setDni('');
      setPassword('');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Acceso Operativo</h2>
          <p>Ingresá tus credenciales de mozo</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="dni">DNI</label>
            <input
              type="text"
              id="dni"
              value={dni}
              onChange={(e) => setDni(e.target.value)}
              placeholder="Ingresá tu DNI"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresá tu contraseña"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn">
            Iniciar Sesión
          </button>

          <button 
            type="button" 
            className="back-btn"
            onClick={() => navigate('/cliente')}
          >
            Volver al Menú
          </button>
        </form>

        <div className="login-info">
          <p><strong>Datos de prueba:</strong></p>
          <p>DNI: 12345678</p>
          <p>Contraseña: mozo123</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
