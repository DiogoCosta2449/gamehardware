import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppProvider';
import { generateMultibancoData } from '../utils/orderUtils';
import './CheckoutPage.css';

function CheckoutPage() {
  const { cart, products, customerInfo, handleCustomerChange, paymentMethod, setPaymentMethod, cartTotal, processCheckout, setPage } = useApp();
  const [step, setStep] = useState(1); // 1 = dados de envio, 2 = dados de pagamento
  const [mbwayPhone, setMbwayPhone] = useState('');
  const [mbwayTimer, setMbwayTimer] = useState(null);
  const [mbwayConfirmed, setMbwayConfirmed] = useState(false);
  const [multibancoEntity, setMultibancoEntity] = useState('');
  const [multibancoReference, setMultibancoReference] = useState('');
  const [multibancoTimer, setMultibancoTimer] = useState(null);
  const [multibancoConfirmed, setMultibancoConfirmed] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const cartQuantities = cart.reduce((accumulator, item) => {
    const key = Number(item.id);
    accumulator[key] = (accumulator[key] || 0) + 1;
    return accumulator;
  }, {});

  const stockIssues = Object.entries(cartQuantities)
    .map(([productId, quantity]) => {
      const product = products.find((entry) => entry.id === Number(productId));
      const available = Number(product?.stock ?? 10);
      return {
        product,
        quantity,
        available: Number.isFinite(available) ? Math.max(0, Math.floor(available)) : 10
      };
    })
    .filter(({ product, quantity, available }) => !product || available < quantity);

  const hasStockIssues = stockIssues.length > 0;

  // Timer de 10 segundos para MBWay
  useEffect(() => {
    if (mbwayTimer === null || mbwayTimer <= 0) return;
    
    const interval = setInterval(() => {
      setMbwayTimer((prev) => {
        if (prev <= 1) {
          setMbwayConfirmed(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [mbwayTimer]);

  // Timer de 10 segundos para Multibanco
  useEffect(() => {
    if (multibancoTimer === null || multibancoTimer <= 0) return;
    
    const interval = setInterval(() => {
      setMultibancoTimer((prev) => {
        if (prev <= 1) {
          setMultibancoConfirmed(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [multibancoTimer]);

  // Validar dados de envio
  const isShippingValid =
    customerInfo.name !== '' &&
    customerInfo.email !== '' &&
    customerInfo.address !== '' &&
    customerInfo.zip !== '' &&
    customerInfo.city !== '' &&
    cart.length > 0;

  // Validar dados de pagamento específicos
  const isPaymentValid = () => {
    if (paymentMethod === 'MBWay') {
      return mbwayPhone.trim() !== '';
    }
    if (paymentMethod === 'Multibanco') {
      return true; // Não precisa validar até gerar
    }
    if (paymentMethod === 'Cartão') {
      return cardNumber.trim() !== '' && cardName.trim() !== '' && cardExpiry.trim() !== '' && cardCvv.trim() !== '';
    }
    return false;
  };

  const handleContinueToPayment = () => {
    if (!isShippingValid) {
      alert('Preencha todos os dados de envio');
      return;
    }
    if (hasStockIssues) {
      alert('O carrinho contém produtos sem stock suficiente. Ajuste as quantidades antes de continuar.');
      return;
    }
    if (paymentMethod === '') {
      alert('Escolha um método de pagamento');
      return;
    }
    setStep(2);
  };

  const handleConfirmPayment = async () => {
    if (!isPaymentValid()) {
      alert('Preencha todos os dados de pagamento');
      return;
    }

    if (hasStockIssues) {
      alert('O carrinho contém produtos sem stock suficiente. Ajuste as quantidades antes de concluir a compra.');
      return;
    }

    // Se é MBWay, inicia o timer
    if (paymentMethod === 'MBWay') {
      setMbwayTimer(10);
      setMbwayConfirmed(false);
      return;
    }

    // Se é Multibanco, gera dados e mostra timer
    if (paymentMethod === 'Multibanco') {
      const { entity, reference } = generateMultibancoData();
      setMultibancoEntity(entity);
      setMultibancoReference(reference);
      setMultibancoTimer(10);
      setMultibancoConfirmed(false);
      return;
    }

    // Para outros métodos, completa a compra diretamente
    processCheckout();
  };

  // Quando MBWay timer termina, vai para sucesso
  useEffect(() => {
    if (mbwayConfirmed && paymentMethod === 'MBWay') {
      setTimeout(() => {
        processCheckout();
      }, 1000);
    }
  }, [mbwayConfirmed]);

  // Quando Multibanco timer termina, vai para sucesso
  useEffect(() => {
    if (multibancoConfirmed && paymentMethod === 'Multibanco') {
      setTimeout(() => {
        processCheckout();
      }, 1000);
    }
  }, [multibancoConfirmed]);

  return (
    <div className="checkout-container">
      <div className="checkout-form">
        {step === 1 ? (
          <>
            <h2 className="checkout-heading">Dados de Envio</h2>

            <div className="form-grid">
              <div>
                <label className="form-label">Nome Completo</label>
                <input type="text" name="name" value={customerInfo.name} onChange={handleCustomerChange} className="input-field" />
              </div>

              <div>
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={customerInfo.email}
                  onChange={handleCustomerChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="form-label">Morada</label>
                <input
                  type="text"
                  name="address"
                  value={customerInfo.address}
                  onChange={handleCustomerChange}
                  className="input-field"
                />
              </div>

              <div className="form-grid-2">
                <div>
                  <label className="form-label">Código Postal</label>
                  <input type="text" name="zip" value={customerInfo.zip} onChange={handleCustomerChange} className="input-field" />
                </div>

                <div>
                  <label className="form-label">Localidade</label>
                  <input
                    type="text"
                    name="city"
                    value={customerInfo.city}
                    onChange={handleCustomerChange}
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            <h2 className="checkout-heading">Método de Pagamento</h2>

            <div className="payment-grid">
              <div className={`payment-option ${paymentMethod === 'MBWay' ? 'selected' : ''}`} onClick={() => setPaymentMethod('MBWay')}>MBWay</div>
              <div className={`payment-option ${paymentMethod === 'Multibanco' ? 'selected' : ''}`} onClick={() => setPaymentMethod('Multibanco')}>Multibanco</div>
              <div className={`payment-option ${paymentMethod === 'Cartão' ? 'selected' : ''}`} onClick={() => setPaymentMethod('Cartão')}>Cartão</div>
            </div>
          </>
        ) : (
          <>
            <h2 className="checkout-heading">Dados de Pagamento ({paymentMethod})</h2>

            {paymentMethod === 'MBWay' && (
              <div className="payment-details">
                {mbwayTimer === null ? (
                  <>
                    <h3 className="payment-heading">Telefone MBWay</h3>
                    <input
                      type="tel"
                      value={mbwayPhone}
                      onChange={(e) => setMbwayPhone(e.target.value)}
                      placeholder="912345678"
                      className="input-field"
                    />
                  </>
                ) : mbwayConfirmed ? (
                  <>
                    <div className="payment-status success">
                      <i className="fas fa-check-circle"></i> Compra confirmada com sucesso!
                    </div>
                    <p className="payment-note">Telefone: {mbwayPhone}</p>
                  </>
                ) : (
                  <>
                    <div className="payment-status warning">
                      <i className="fas fa-hourglass-half"></i> Tem {mbwayTimer} segundos para autorizar o pagamento no seu telemóvel.
                    </div>
                    <p className="payment-note">Telefone: {mbwayPhone}</p>
                  </>
                )}
              </div>
            )}

            {paymentMethod === 'Multibanco' && (
              <div className="payment-details">
                {multibancoTimer === null ? (
                  <p className="payment-note">Clique em "Confirmar Pagamento" para gerar dados de Multibanco.</p>
                ) : multibancoConfirmed ? (
                  <>
                    <div className="payment-status success">
                      <i className="fas fa-check-circle"></i> Compra confirmada com sucesso!
                    </div>
                    <label className="form-label">Entidade</label>
                    <div className="payment-value">{multibancoEntity}</div>
                    <label className="form-label">Referência</label>
                    <div className="payment-value">{multibancoReference}</div>
                  </>
                ) : (
                  <>
                    <div className="payment-status warning">
                      <i className="fas fa-hourglass-half"></i> Tem {multibancoTimer} segundos para pagar com a referência abaixo.
                    </div>
                    <label className="form-label">Entidade</label>
                    <div className="payment-value">{multibancoEntity}</div>
                    <label className="form-label">Referência</label>
                    <div className="payment-value">{multibancoReference}</div>
                  </>
                )}
              </div>
            )}

            {paymentMethod === 'Cartão' && (
              <div className="payment-details">
                <label className="form-label">Número do Cartão</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="0000 0000 0000 0000"
                  className="input-field"
                />
                <label className="form-label">Nome no Cartão</label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Nome igual ao cartão"
                  className="input-field"
                />
                <div className="form-grid-2">
                  <div>
                    <label className="form-label">Validade</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/AA"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="form-label">CVC</label>
                    <input
                      type="text"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="123"
                      className="input-field"
                    />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="checkout-summary">
        <h3 className="summary-title">Resumo</h3>

        <p>Artigos: {cart.length}</p>
        <h2 className="summary-total">€ {cartTotal}</h2>

        {hasStockIssues && (
          <div className="payment-status warning">
            <i className="fas fa-exclamation-triangle"></i> Existe stock insuficiente para pelo menos um produto no carrinho.
          </div>
        )}

        <div className="summary-actions">
          <button type="button" onClick={() => setPage('cart')} className="btn btn-white">Voltar ao Carrinho</button>

          {step === 1 ? (
            <button type="button" onClick={handleContinueToPayment} disabled={!isShippingValid || paymentMethod === '' || hasStockIssues} className={`btn btn-primary ${!isShippingValid || paymentMethod === '' || hasStockIssues ? 'disabled' : ''}`}>
              Continuar para Pagamento
            </button>
          ) : (
            <>
              <button type="button" onClick={() => setStep(1)} className="btn btn-white">
                Voltar
              </button>
              <button type="button" onClick={handleConfirmPayment} disabled={((paymentMethod === 'Multibanco' && multibancoTimer !== null) || (paymentMethod === 'MBWay' && mbwayTimer !== null)) || hasStockIssues} className={`btn btn-primary ${((paymentMethod === 'Multibanco' && multibancoTimer !== null) || (paymentMethod === 'MBWay' && mbwayTimer !== null)) || hasStockIssues ? 'disabled' : ''}`}>
                {hasStockIssues ? 'Stock indisponível' : ((paymentMethod === 'Multibanco' || paymentMethod === 'MBWay') && (multibancoTimer !== null || mbwayTimer !== null) ? 'Aguarde...' : 'Confirmar Pagamento')}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


export default CheckoutPage;