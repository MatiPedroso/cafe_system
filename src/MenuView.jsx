import { useState } from 'react';

const MENU_DATA = {
  bebidas: {
    name: 'Bebidas',
    icon: '',
    subcategories: {
      calientes: {
        name: 'Calientes',
        products: [
          { id: 1, name: 'Café Espresso', price: 2500 },
          { id: 2, name: 'Café con Leche', price: 2800 },
          { id: 3, name: 'Capuchino', price: 3200 },
          { id: 4, name: 'Té', price: 2000 },
          { id: 5, name: 'Chocolate Caliente', price: 3000 },
        ]
      },
      frias: {
        name: 'Frías',
        products: [
          { id: 6, name: 'Café Frappé', price: 3500 },
          { id: 7, name: 'Jugo de Naranja', price: 2800 },
          { id: 8, name: 'Jugo de Pomelo', price: 2800 },
          { id: 9, name: 'Limonada', price: 2500 },
          { id: 10, name: 'Coca Cola', price: 2200 },
          { id: 11, name: 'Agua Mineral', price: 1800 },
        ]
      }
    }
  },
  comidas: {
    name: 'Comidas',
    icon: '',
    subcategories: {
      panificados: {
        name: 'Panificados',
        products: [
          { id: 12, name: 'Medialunas x3', price: 1800 },
          { id: 13, name: 'Croissant', price: 2200 },
          { id: 14, name: 'Tostadas x2', price: 1500 },
        ]
      },
      sandwiches: {
        name: 'Sandwiches',
        products: [
          { id: 15, name: 'Tostado Jamón y Queso', price: 3200 },
          { id: 16, name: 'Tostado Completo', price: 3500 },
          { id: 17, name: 'Sandwich de Miga x3', price: 2800 },
        ]
      },
      platos: {
        name: 'Platos',
        products: [
          { id: 18, name: 'Ensalada Caesar', price: 4500 },
          { id: 19, name: 'Pasta del Día', price: 5200 },
          { id: 20, name: 'Milanesa con Papas', price: 5800 },
        ]
      }
    }
  },
  postres: {
    name: 'Postres',
    icon: '',
    subcategories: {
      dulces: {
        name: 'Dulces',
        products: [
          { id: 21, name: 'Brownie', price: 2800 },
          { id: 22, name: 'Cheesecake', price: 3500 },
          { id: 23, name: 'Tiramisú', price: 3800 },
          { id: 24, name: 'Helado (2 bochas)', price: 2500 },
        ]
      }
    }
  }
};

// Obtener todos los productos para inicializar quantities
const getAllProducts = () => {
  const products = [];
  Object.values(MENU_DATA).forEach(category => {
    Object.values(category.subcategories).forEach(subcategory => {
      products.push(...subcategory.products);
    });
  });
  return products;
};

const ALL_PRODUCTS = getAllProducts();

function MenuView({ onCreateOrder }) {
  const [quantities, setQuantities] = useState(
    ALL_PRODUCTS.reduce((acc, product) => ({ ...acc, [product.id]: 0 }), {})
  );
  const [expandedCategories, setExpandedCategories] = useState({
    bebidas: false,
    comidas: false,
    postres: false,
  });
  const [showNameModal, setShowNameModal] = useState(false);
  const [customerName, setCustomerName] = useState('');

  const toggleCategory = (categoryKey) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryKey]: !prev[categoryKey],
    }));
  };

  const handleQuantityChange = (productId, delta) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(0, prev[productId] + delta),
    }));
  };

  const handleConfirmClick = () => {
    const items = ALL_PRODUCTS.filter(product => quantities[product.id] > 0);
    if (items.length > 0) {
      setShowNameModal(true);
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (customerName.trim()) {
      const items = ALL_PRODUCTS.filter(product => quantities[product.id] > 0).map(product => ({
        ...product,
        quantity: quantities[product.id],
      }));

      onCreateOrder(items, customerName.trim());
      
      // Reset
      setQuantities(ALL_PRODUCTS.reduce((acc, product) => ({ ...acc, [product.id]: 0 }), {}));
      setCustomerName('');
      setShowNameModal(false);
    }
  };

  const handleCancelModal = () => {
    setShowNameModal(false);
    setCustomerName('');
  };

  const hasItems = Object.values(quantities).some(q => q > 0);
  const totalItems = Object.values(quantities).reduce((sum, q) => sum + q, 0);

  return (
    <div className="menu-view">
      <div className="menu-header">
        <h2>Menú</h2>
        {totalItems > 0 && (
          <div className="cart-badge">
            {totalItems} {totalItems === 1 ? 'producto' : 'productos'}
          </div>
        )}
      </div>

      {Object.entries(MENU_DATA).map(([categoryKey, category]) => (
        <div key={categoryKey} className="category-section">
          <div 
            className="category-title-wrapper"
            onClick={() => toggleCategory(categoryKey)}
          >
            <h3 className="category-title">
              {category.icon} {category.name}
            </h3>
            <span className="toggle-icon">
              {expandedCategories[categoryKey] ? '▼' : '▶'}
            </span>
          </div>
          
          {expandedCategories[categoryKey] && (
            <div className="category-content">
              {Object.entries(category.subcategories).map(([subKey, subcategory]) => (
                <div key={subKey} className="subcategory-section">
                  <h4 className="subcategory-title">{subcategory.name}</h4>
                  <div className="products-grid">
                    {subcategory.products.map(product => (
                      <div key={product.id} className="product-card">
                        <div className="product-info">
                          <h5>{product.name}</h5>
                          <div className="product-price">${product.price}</div>
                        </div>
                        <div className="product-controls">
                          <div className="quantity-control">
                            <button
                              className="quantity-btn"
                              onClick={() => handleQuantityChange(product.id, -1)}
                              disabled={quantities[product.id] === 0}
                            >
                              -
                            </button>
                            <span className="quantity-display">{quantities[product.id]}</span>
                            <button
                              className="quantity-btn"
                              onClick={() => handleQuantityChange(product.id, 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <button
        className="confirm-btn"
        onClick={handleConfirmClick}
        disabled={!hasItems}
      >
        Confirmar Pedido {totalItems > 0 && `(${totalItems})`}
      </button>

      {showNameModal && (
        <div className="modal-overlay" onClick={handleCancelModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>¿A qué nombre dejamos el pedido?</h3>
            <form onSubmit={handleSubmitOrder}>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ingresá tu nombre"
                autoFocus
                required
                className="name-input"
              />
              <div className="modal-buttons">
                <button type="submit" className="modal-btn confirm-modal-btn">
                  Confirmar
                </button>
                <button type="button" onClick={handleCancelModal} className="modal-btn cancel-modal-btn">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default MenuView;
