import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MenuView from './MenuView';
import OrderPanel from './OrderPanel';
import Navigation from './Navigation';
import Login from './Login';
import './App.css';

function App() {
  const [orders, setOrders] = useState([]);
  const [nextOrderId, setNextOrderId] = useState(1);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleCreateOrder = (items, customerName) => {
    const newOrder = {
      id: nextOrderId,
      customerName,
      items,
      status: 'Pendiente de pago',
    };
    setOrders(prev => [...prev, newOrder]);
    setNextOrderId(prev => prev + 1);
  };

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  return (
    <BrowserRouter>
      <div className="app">
        <div className="app-header">
          <h1>Cafe-bar Incade</h1>
          <p>Café & Delicias</p>
        </div>
        
        <Navigation isAuthenticated={isAuthenticated} onLogout={handleLogout} />

        <Routes>
          <Route path="/" element={<Navigate to="/cliente" replace />} />
          <Route 
            path="/cliente" 
            element={
              <div className="page-container">
                <MenuView onCreateOrder={handleCreateOrder} />
              </div>
            } 
          />
          <Route 
            path="/login" 
            element={<Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/operador" 
            element={
              isAuthenticated ? (
                <div className="page-container">
                  <OrderPanel orders={orders} onUpdateStatus={handleUpdateStatus} />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
