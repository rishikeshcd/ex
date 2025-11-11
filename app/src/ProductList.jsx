import React, { useEffect, useState } from 'react';
import { fetchProducts } from './api';

export default function ProductList({ onView, onAdd }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchProducts().then((p) => {
      if (mounted) setProducts(p);
      setLoading(false);
    }).catch(() => setLoading(false));
    return () => (mounted = false);
  }, []);

  if (loading) return <div>Loading products…</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {products.map((p) => (
          <div key={p._id} style={{ border: '1px solid #ddd', padding: 12 }}>
            <h3>{p.name}</h3>
            <p style={{ margin: '8px 0' }}>{p.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>${(p.price || 0).toFixed(2)}</strong>
              <div>
                <button onClick={() => onView(p._id)} style={{ marginRight: 8 }}>View</button>
                <button onClick={() => onAdd(p)}>Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
