import React from 'react';
import { useApp } from '../contexts/AppProvider';
import { getStatusColor, getTrackingStep } from '../utils/orderUtils';
import OrderTracker from '../components/orders/OrderTracker';
import './OrdersPage.css';

function OrdersPage() {
  const { orders } = useApp();
  return (
    <div className="orders-container">
      <h1 className="orders-title"><i className="fas fa-box-open"></i> As Minhas Encomendas</h1>

      {orders.length === 0 ? (
        <p className="orders-empty">Ainda não efetuaste nenhuma encomenda.</p>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <strong className="order-strong">Encomenda {order.id}</strong>
                  <span className="order-date">{order.date}</span>
                </div>

                <div className="status-badge" style={{ background: getStatusColor(order.status) }}>
                  {order.status}
                </div>
              </div>

              <div className="order-body">
                <div>
                  <p className="order-label">Artigos:</p>
                  <ul className="items-list">
                    {order.items.map((item, i) => (
                      <li key={i} className="item-row">- {item.title}</li>
                    ))}
                  </ul>
                </div>

                <div className="order-total">
                  <p className="order-label">Total</p>
                  <strong className="order-total-amount">€ {order.total}</strong>
                </div>
              </div>

              <OrderTracker order={order} getTrackingStep={getTrackingStep} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;