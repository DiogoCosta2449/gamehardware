import React from 'react';
import { useApp } from '../contexts/AppProvider';
import './SuccessPage.css';

function SuccessPage() {
  const { orders, setPage } = useApp();
  const latestOrder = orders?.[0];

  return (
    <div className="success-container">
      <div>
        <div className="success-circle">
          <i className="fas fa-check success-check"></i>
        </div>

        <h1 className="success-title">Pagamento Concluído!</h1>

        <p className="success-desc">
          A tua encomenda <strong>{latestOrder?.id || 'sem referência'}</strong> foi registada com sucesso.
        </p>

        {latestOrder && (
          <div className="success-info">
            <p><strong>Nome:</strong> {latestOrder.customer?.name}</p>
            <p>
              <strong>Morada:</strong> {latestOrder.customer?.address}, {latestOrder.customer?.zip} {latestOrder.customer?.city}
            </p>
            <p>
              <strong>Total Pago:</strong> € {latestOrder.total} via {latestOrder.paymentMethod}
            </p>
          </div>
        )}

        <button className="btn btn-primary" onClick={() => setPage('home')}>
          Voltar à Loja
        </button>
      </div>
    </div>
  );
}

export default SuccessPage;