import OrderCard from './OrderCard';

function OrderPanel({ orders, onUpdateStatus }) {
  return (
    <div className="order-panel">
      <h2>📋 Panel Operativo</h2>
      {orders.length === 0 ? (
        <div className="empty-state">
          <p>No hay pedidos aún</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <OrderCard
              key={order.id}
              order={order}
              onUpdateStatus={onUpdateStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderPanel;
