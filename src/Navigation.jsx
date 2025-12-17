import { useLocation, useNavigate } from 'react-router-dom';

function Navigation({ isAuthenticated, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  // No mostrar navegación en la página de login
  if (location.pathname === '/login') {
    return null;
  }

  const handleOperadorClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate('/operador');
    }
  };

  return (
    <div className="navigation-corner">
      {location.pathname === '/cliente' && (
        <button 
          className="corner-btn admin-btn"
          onClick={handleOperadorClick}
          title="Panel Operativo"
        >
          Admin
        </button>
      )}
      
      {location.pathname === '/operador' && isAuthenticated && (
        <>
          <button 
            className="corner-btn back-to-menu-btn"
            onClick={() => navigate('/cliente')}
            title="Volver al Menú"
          >
            Menú
          </button>
          <button 
            className="corner-btn logout-corner-btn"
            onClick={() => {
              onLogout();
              navigate('/cliente');
            }}
            title="Cerrar Sesión"
          >
            Salir
          </button>
        </>
      )}
    </div>
  );
}

export default Navigation;
