import React, { useState, useEffect } from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function Measurements() {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('ladli_orders');
    if (saved) return JSON.parse(saved);
    return [
      { id: 1, customerName: 'Priya Sharma', phone: '9876543210', orderType: 'Bridal Blouse', deliveryDate: '2025-05-15', status: 'In Progress', notes: 'Deep neck, heavy embroidery' },
      { id: 2, customerName: 'Anita Desai', phone: '8765432109', orderType: 'Salwar Suit', deliveryDate: '2025-05-10', status: 'Pending', notes: 'Cotton fabric, standard fit' }
    ];
  });

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    orderType: '',
    deliveryDate: '',
    status: 'Pending',
    notes: ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('ladli_orders', JSON.stringify(orders));
  }, [orders]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setOrders(orders.map(order => order.id === editId ? { ...formData, id: editId } : order));
      setIsEditing(false);
      setEditId(null);
    } else {
      setOrders([{ ...formData, id: Date.now() }, ...orders]);
    }
    setFormData({ customerName: '', phone: '', orderType: '', deliveryDate: '', status: 'Pending', notes: '' });
  };

  const handleEdit = (order) => {
    setFormData(order);
    setIsEditing(true);
    setEditId(order.id);
  };

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this order?')) {
      setOrders(orders.filter(order => order.id !== id));
    }
  };
  
  const toggleStatus = (id) => {
    setOrders(orders.map(o => {
      if (o.id === id) {
        const nextStatus = o.status === 'Pending' ? 'In Progress' : o.status === 'In Progress' ? 'Completed' : 'Pending';
        return { ...o, status: nextStatus };
      }
      return o;
    }));
  };

  return (
    <div className="container py-12 fade-in">
      <h1 className="mb-8 text-center" style={{ fontSize: '2.5rem' }}>Measurements & Orders</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Form Column */}
        <div className="card" style={{ height: 'fit-content' }}>
          <h3 className="mb-4">{isEditing ? 'Edit Order' : 'New Order'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Customer Name</label>
              <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Phone Number</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Order Type</label>
              <select name="orderType" value={formData.orderType} onChange={handleChange} required>
                <option value="">Select Type</option>
                <option value="Bridal Blouse">Bridal Blouse</option>
                <option value="Salwar Suit">Salwar Suit</option>
                <option value="Lehenga">Lehenga</option>
                <option value="Evening Gown">Evening Gown</option>
                <option value="Alteration">Alteration</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="input-group">
              <label>Delivery Date</label>
              <input type="date" name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="input-group">
              <label>Measurements & Notes</label>
              <textarea name="notes" rows="3" value={formData.notes} onChange={handleChange} placeholder="Chest, Waist, Hips, Length..."></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary w-full" style={{ width: '100%', marginTop: '1rem' }}>
              {isEditing ? 'Update Order' : 'Add Order'}
            </button>
            {isEditing && (
              <button 
                type="button" 
                className="btn btn-outline" 
                style={{ width: '100%', marginTop: '0.5rem' }}
                onClick={() => {
                  setIsEditing(false);
                  setFormData({ customerName: '', phone: '', orderType: '', deliveryDate: '', status: 'Pending', notes: '' });
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        {/* Table Column */}
        <div className="md:col-span-2">
          <div className="card">
            <h3 className="mb-4">Order List</h3>
            {orders.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '2rem' }}>No orders found.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Type</th>
                      <th>Delivery</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <div style={{ fontWeight: 500, color: 'var(--color-primary)' }}>{order.customerName}</div>
                          <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{order.phone}</div>
                        </td>
                        <td>{order.orderType}</td>
                        <td>{new Date(order.deliveryDate).toLocaleDateString()}</td>
                        <td>
                          <span 
                            onClick={() => toggleStatus(order.id)}
                            title="Click to toggle status"
                            style={{ 
                              display: 'inline-block',
                              padding: '0.25rem 0.75rem', 
                              borderRadius: '999px', 
                              fontSize: '0.85rem',
                              fontWeight: 500,
                              backgroundColor: order.status === 'Completed' ? 'rgba(56, 161, 105, 0.1)' : order.status === 'In Progress' ? 'rgba(183, 141, 101, 0.1)' : 'rgba(226, 232, 240, 0.5)',
                              color: order.status === 'Completed' ? 'var(--color-success)' : order.status === 'In Progress' ? 'var(--color-accent)' : 'var(--color-text-muted)',
                              cursor: 'pointer',
                              userSelect: 'none'
                            }}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <div className="flex gap-2">
                            <button onClick={() => handleEdit(order)} style={{ padding: '0.25rem', color: 'var(--color-text-muted)' }} title="Edit">
                              <Edit2 size={18} />
                            </button>
                            <button onClick={() => handleDelete(order.id)} style={{ padding: '0.25rem', color: 'var(--color-danger)' }} title="Delete">
                              <Trash2 size={18} />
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
        </div>
      </div>
    </div>
  );
}

export default Measurements;
