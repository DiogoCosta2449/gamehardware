import React from 'react';

function OrderTracker({ order, getTrackingStep }) {
  const currentStep = getTrackingStep(order.status);

  const steps = [
    { key: 0, title: 'Pagamento confirmado', icon: 'fa-credit-card' },
    { key: 1, title: 'Em preparação', icon: 'fa-box-open' },
    { key: 2, title: 'Enviado', icon: 'fa-truck' },
    { key: 3, title: 'Entregue', icon: 'fa-check' }
  ];

  return (
    <div
      style={{
        marginTop: '1.5rem',
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '1.25rem'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b' }}>Estado atual</p>
          <strong style={{ color: '#1e3a8a', fontSize: '1.05rem' }}>{order.status}</strong>
        </div>

        {order.cttCode && (
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b' }}>Código CTT</p>
            <strong style={{ color: '#1e3a8a', letterSpacing: '1px' }}>{order.cttCode}</strong>
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '1rem'
        }}
      >
        {steps.map((step, index) => {
          const isDone = currentStep >= step.key;
          const isCurrent = currentStep === step.key;

          return (
            <React.Fragment key={step.key}>
              <div style={{ flex: 1, textAlign: 'center', minWidth: '80px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    margin: '0 auto 0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isDone ? '#3b82f6' : '#e5e7eb',
                    color: isDone ? 'white' : '#64748b',
                    border: isCurrent ? '3px solid #bfdbfe' : 'none',
                    fontSize: '1rem',
                    fontWeight: 'bold'
                  }}
                >
                  <i className={`fas ${step.icon}`}></i>
                </div>

                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: isCurrent ? 700 : 600,
                    color: isCurrent ? '#1e3a8a' : '#64748b',
                    lineHeight: 1.3
                  }}
                >
                  {step.title}
                </div>
              </div>

              {index < steps.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: '6px',
                    borderRadius: '999px',
                    marginTop: '18px',
                    background: currentStep > step.key ? '#3b82f6' : '#e5e7eb'
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {order.estimatedDelivery && (
        <div
          style={{
            marginTop: '1rem',
            padding: '0.9rem 1rem',
            background: '#eff6ff',
            border: '1px solid #bfdbfe',
            borderRadius: '10px'
          }}
        >
          <p style={{ margin: 0, color: '#1d4ed8', fontWeight: 600 }}>
            <i className="fas fa-calendar-alt"></i> Entrega estimada: {order.estimatedDelivery}
          </p>
        </div>
      )}

      <div style={{ marginTop: '1rem' }}>
        <p style={{ marginBottom: '0.75rem', fontWeight: 700, color: '#1e3a8a' }}>
          Atualizações da encomenda
        </p>

        <div style={{ display: 'grid', gap: '0.65rem' }}>
          {order.trackingHistory.map((item, index) => (
            <div key={index} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#3b82f6',
                  marginTop: '7px',
                  flexShrink: 0
                }}
              />
              <div>
                <div style={{ fontWeight: 600, color: '#334155' }}>{item.label}</div>
                <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{item.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrderTracker;