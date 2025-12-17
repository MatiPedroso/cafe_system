function OrderCard({ order, onUpdateStatus }) {
  const getStatusClass = (status) => {
    const statusMap = {
      'Pendiente de pago': 'status-pendiente',
      'Pago confirmado': 'status-confirmado',
      'En preparación': 'status-preparacion',
      'Preparado': 'status-preparado',
      'Entregado': 'status-entregado',
    };
    return statusMap[status] || 'status-pendiente';
  };

  const getNextActions = (currentStatus) => {
    switch (currentStatus) {
      case 'Pendiente de pago':
        return [{ label: 'Confirmar Pago', nextStatus: 'Pago confirmado', className: 'btn-confirmar' }];
      case 'Pago confirmado':
        return [{ label: 'Iniciar Preparación', nextStatus: 'En preparación', className: 'btn-preparar' }];
      case 'En preparación':
        return [{ label: 'Marcar como Preparado', nextStatus: 'Preparado', className: 'btn-preparado' }];
      case 'Preparado':
        return [{ label: 'Entregar', nextStatus: 'Entregado', className: 'btn-entregar' }];
      default:
        return [];
    }
  };

  const actions = getNextActions(order.status);

  return (
    <div className="order-card">
      <div className="order-header">
        <div className="order-info">
          <span className="order-id">Pedido #{order.id}</span>
          <span className="customer-name">Cliente: {order.customerName}</span>
        </div>
        <span className={`order-status ${getStatusClass(order.status)}`}>
          {order.status}
        </span>
      </div>
      
      <div className="order-items">
        <h4>Productos:</h4>
        <ul>
          {order.items.map((item, index) => (
            <li key={index}>
              {item.quantity}x {item.name} - ${item.price * item.quantity}
            </li>
          ))}
        </ul>
      </div>

      {actions.length > 0 && (
        <div className="order-actions">
          {actions.map((action, index) => (
            <button
              key={index}
              className={`action-btn ${action.className}`}
              onClick={() => onUpdateStatus(order.id, action.nextStatus)}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderCard;
