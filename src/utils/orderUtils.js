export function getTrackingStep(status) {
  if (status === 'Processando') return 1;
  if (status === 'Enviado') return 2;
  if (status === 'Entregue') return 3;
  return 0;
}

export function generateCTTCode() {
  const prefixes = ['RD', 'CP', 'EE'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const numbers = Math.floor(100000000 + Math.random() * 900000000);
  return `${prefix}${numbers}PT`;
}

export function generateMultibancoData() {
  // Entidade: 5 dígitos
  const entity = String(Math.floor(10000 + Math.random() * 90000));
  // Referência: formato XXXX XXXX XXXX (12 dígitos)
  const ref1 = String(Math.floor(1000 + Math.random() * 9000));
  const ref2 = String(Math.floor(1000 + Math.random() * 9000));
  const ref3 = String(Math.floor(1000 + Math.random() * 9000));
  const reference = `${ref1} ${ref2} ${ref3}`;
  
  return { entity, reference };
}

export function getStatusColor(status) {
  if (status === 'Processando') return '#f59e0b';
  if (status === 'Enviado') return '#3b82f6';
  if (status === 'Entregue') return '#10b981';
  return '#64748b';
}

export function buildNewOrder(cart, customerInfo, paymentMethod, total) {
  const now = new Date().toLocaleString('pt-PT');

  return {
    id: `GH${Math.floor(Math.random() * 90000) + 10000}`,
    items: [...cart],
    total,
    customer: { ...customerInfo },
    paymentMethod,
    status: 'Processando',
    date: new Date().toLocaleDateString('pt-PT'),
    cttCode: null,
    estimatedDelivery: null,
    trackingHistory: [
      { label: 'Pagamento confirmado', date: now },
      { label: 'Encomenda em preparação no armazém', date: now }
    ]
  };
}

export function updateOrderWithStatus(order, newStatus) {
  const now = new Date().toLocaleString('pt-PT');

  if (newStatus === 'Enviado' && !order.cttCode) {
    const cttCode = generateCTTCode();
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 2);

    return {
      ...order,
      status: newStatus,
      cttCode,
      estimatedDelivery: deliveryDate.toLocaleDateString('pt-PT'),
      trackingHistory: [
        ...(order.trackingHistory || []),
        { label: 'Objeto expedido para a rede CTT', date: now },
        { label: `Código de seguimento gerado: ${cttCode}`, date: now }
      ]
    };
  }

  if (newStatus === 'Entregue') {
    return {
      ...order,
      status: newStatus,
      trackingHistory: [
        ...(order.trackingHistory || []),
        { label: 'Objeto entregue com sucesso', date: now }
      ]
    };
  }

  return {
    ...order,
    status: newStatus
  };
}