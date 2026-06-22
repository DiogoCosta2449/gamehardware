import React, { useState } from 'react';
import './AdminPage.css';
import { useApp } from '../contexts/AppProvider';
import { getIcon } from '../utils/icons';
import { CATEGORY_LABELS, normalizeCategory } from '../utils/categories';

function getStatusColor(status) {
  if (status === 'Processando') return '#f59e0b';
  if (status === 'Enviado') return '#3b82f6';
  if (status === 'Entregue') return '#10b981';
  return '#64748b';
}

function AdminPage() {
  const { adminTab, setAdminTab, products, orders, deleteProduct, deleteOrder, updateOrderStatus, updateProduct, addProduct, showMessage } = useApp();
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ title: '', price: '', description: '', category: 'Monitores', manufacturer: '', image: '', stock: '10' });
  const [newProduct, setNewProduct] = useState({ title: '', price: '', description: '', category: 'Monitores', manufacturer: '', image: '', stock: '10' });

  const createProduct = async (event) => {
    event.preventDefault();
    const parsedPrice = parseFloat(String(newProduct.price).replace(',', '.'));
    const parsedStock = parseInt(String(newProduct.stock), 10);
    const category = normalizeCategory(newProduct.category);
    if (!newProduct.title || !newProduct.description || !newProduct.category || Number.isNaN(parsedPrice) || Number.isNaN(parsedStock) || parsedStock < 0) {
      showMessage('Preencha título, descrição, categoria, preço e stock válidos.', 'error');
      return;
    }

    await addProduct({
      title: newProduct.title,
      description: newProduct.description,
      price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
      category,
      manufacturer: newProduct.manufacturer,
      image: newProduct.image,
      stock: Math.max(0, parsedStock)
    });

    setNewProduct({ title: '', price: '', description: '', category: 'Monitores', manufacturer: '', image: '', stock: '10' });
    showMessage('Produto criado com sucesso.', 'success');
  };

  const categoryOptions = CATEGORY_LABELS.map((category) => (
    <option key={category} value={category}>{category}</option>
  ));

  return (
    <div className={`admin-container ${adminTab === 'orders' ? 'admin-container-orders' : ''}`}>
      <div className="admin-tabs">
        <button onClick={() => setAdminTab('products')} className={`admin-tab ${adminTab === 'products' ? 'active' : ''}`}>
          <i className="fas fa-box"></i> Gerir Produtos
        </button>

        <button onClick={() => setAdminTab('orders')} className={`admin-tab ${adminTab === 'orders' ? 'active' : ''}`}>
          <i className="fas fa-clipboard-list"></i> Encomendas dos Clientes
        </button>
      </div>

      {adminTab === 'products' ? (
        <div className="admin-section">
          <div className="admin-header">
            <h2 className="admin-heading">Catálogo da Loja ({products.length} itens)</h2>
          </div>

          <div className="product-form-card">
            <h3>Criar novo produto</h3>
            <form className="product-form" onSubmit={createProduct}>
              <input value={newProduct.title} onChange={(e) => setNewProduct((s) => ({ ...s, title: e.target.value }))} placeholder="Título do produto" />
              <input value={newProduct.manufacturer} onChange={(e) => setNewProduct((s) => ({ ...s, manufacturer: e.target.value }))} placeholder="Fabricante" />
              <input value={newProduct.image} onChange={(e) => setNewProduct((s) => ({ ...s, image: e.target.value }))} placeholder="URL da imagem" />
              <select value={newProduct.category} onChange={(e) => setNewProduct((s) => ({ ...s, category: e.target.value }))}>
                {categoryOptions}
              </select>
              <input value={newProduct.price} onChange={(e) => setNewProduct((s) => ({ ...s, price: e.target.value }))} placeholder="Preço" />
              <input type="number" min="0" step="1" value={newProduct.stock} onChange={(e) => setNewProduct((s) => ({ ...s, stock: e.target.value }))} placeholder="Stock" />
              <textarea value={newProduct.description} onChange={(e) => setNewProduct((s) => ({ ...s, description: e.target.value }))} placeholder="Descrição" />
              <div className="product-form-actions">
                <button type="submit" className="btn btn-primary">Criar produto</button>
              </div>
            </form>
          </div>

          <table className="admin-table">
            <thead>
              <tr className="admin-table-head">
                <th>ID</th>
                <th>Produto</th>
                <th>Preço</th>
                <th>Stock</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="admin-row">
                  <td className="admin-td id-col">#{p.id}</td>

                  <td className="admin-td">
                    {editingId === p.id ? (
                      <div className="admin-edit-row">
                        <input className="input-inline" value={editValues.title} onChange={(e) => setEditValues((s) => ({ ...s, title: e.target.value }))} placeholder="Título" />
                        <input className="input-inline" value={editValues.manufacturer} onChange={(e) => setEditValues((s) => ({ ...s, manufacturer: e.target.value }))} placeholder="Fabricante" />
                        <input className="input-inline" value={editValues.image} onChange={(e) => setEditValues((s) => ({ ...s, image: e.target.value }))} placeholder="URL da imagem" />
                        <select className="input-inline" value={editValues.category} onChange={(e) => setEditValues((s) => ({ ...s, category: e.target.value }))}>
                          {categoryOptions}
                        </select>
                        <textarea className="input-inline desc" value={editValues.description} onChange={(e) => setEditValues((s) => ({ ...s, description: e.target.value }))} placeholder="Descrição" />
                      </div>
                    ) : (
                      <div className="product-cell">
                        <i className={`fas ${getIcon(p.title)} product-icon`}></i>
                        <div>
                          <strong>{p.title}</strong>
                          <div className="muted">{p.manufacturer || 'Fabricante não definido'} • {p.category || 'Categoria não definida'}</div>
                        </div>
                      </div>
                    )}
                  </td>

                  <td className="admin-td price-col">
                    {editingId === p.id ? (
                      <input className="input-inline" value={editValues.price} onChange={(e) => setEditValues((s) => ({ ...s, price: e.target.value }))} placeholder="Preço" />
                    ) : (
                      `€ ${Number(p.price).toFixed(2)}`
                    )}
                  </td>

                  <td className="admin-td stock-col">
                    {editingId === p.id ? (
                      <input type="number" min="0" step="1" className="input-inline" value={editValues.stock} onChange={(e) => setEditValues((s) => ({ ...s, stock: e.target.value }))} placeholder="Stock" />
                    ) : (
                      <span className={`stock-pill ${Number(p.stock) === 0 ? 'out' : ''}`}>
                        {Number(p.stock) === 0 ? 'Esgotado' : p.stock}
                      </span>
                    )}
                  </td>

                  <td className="admin-td">
                    <div className="admin-actions">
                      {editingId === p.id ? (
                        <div className="admin-edit-actions">
                          <button className="admin-btn" onClick={async () => {
                            const parsed = parseFloat(String(editValues.price).replace(',', '.'));
                            const parsedStock = parseInt(String(editValues.stock), 10);
                            if (Number.isNaN(parsedStock) || parsedStock < 0) {
                              showMessage('Indica um stock válido.', 'error');
                              return;
                            }
                            const changes = {
                              title: editValues.title,
                              description: editValues.description,
                              category: normalizeCategory(editValues.category),
                              manufacturer: editValues.manufacturer,
                              image: editValues.image,
                              price: Number.isFinite(parsed) ? parsed : p.price,
                              stock: Math.max(0, parsedStock)
                            };
                            const ok = await updateProduct(p.id, changes);
                            if (ok) setEditingId(null);
                          }}>Guardar</button>

                          <button className="admin-btn danger" onClick={() => { setEditingId(null); }}>Cancelar</button>
                        </div>
                      ) : (
                        <>
                          <button className="admin-btn" onClick={() => { setEditingId(p.id); setEditValues({ title: p.title, price: String(p.price), description: p.description || '', category: normalizeCategory(p.category) || 'Monitores', manufacturer: p.manufacturer || '', image: p.image || '', stock: String(p.stock ?? 10) }); }}>
                            <i className="fas fa-edit"></i> Editar
                          </button>

                          <button className="admin-btn danger" onClick={() => deleteProduct(p.id)}>
                            <i className="fas fa-trash"></i> Eliminar
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="admin-section admin-orders-section">
          <div className="admin-header admin-orders-header">
            <h2 className="admin-heading">Gestão de Encomendas ({orders.length})</h2>
          </div>

          {orders.length === 0 ? (
            <p className="admin-empty admin-empty-orders">Não há encomendas registadas no sistema.</p>
          ) : (
            <div className="admin-orders-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr className="admin-table-head">
                    <th>ID / Data</th>
                    <th>Cliente</th>
                    <th>Total</th>
                    <th>Estado</th>
                    <th>Ações de Admin</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="admin-row">
                      <td className="admin-td">
                        <strong>{order.id}</strong>
                        <br />
                        <span className="muted">{order.date}</span>
                      </td>

                      <td className="admin-td">
                        {order.customer.name}
                        <br />
                        <span className="muted">{order.customer.city}</span>
                        {order.cttCode && (
                          <>
                            <br />
                            <span className="ctt">CTT: {order.cttCode}</span>
                          </>
                        )}
                      </td>

                      <td className="admin-td price-col">€ {order.total}</td>

                      <td className="admin-td">
                        <span className="status-pill" style={{ background: getStatusColor(order.status) }}>{order.status}</span>
                      </td>

                      <td className="admin-td">
                        <div className="admin-actions">
                          <select value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)} className="status-select">
                            <option value="Processando">A Processar</option>
                            <option value="Enviado">Enviar Encomenda</option>
                            <option value="Entregue">Marcar Entregue</option>
                          </select>

                          <button className="admin-btn danger" onClick={() => deleteOrder(order.id)}>
                            <i className="fas fa-trash"></i> Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminPage;