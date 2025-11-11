import React, { useEffect, useState } from 'react';
import { postCheckout } from './api';

function readCart() {
  try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; }
}

export default function Cart({ onBack, onClear }) {
  const [cart, setCart] = useState(readCart());
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const total = cart.reduce((s, it) => s + (it.price || 0) * (it.qty || 1), 0);

  const doCheckout = async () => {
    setLoading(true);
    const res = await postCheckout({ cart });
    setResult(res);
    setLoading(false);
    if (res && res.ok) {
      setCart([]);
      localStorage.removeItem('cart');
    }
  };

  if (result) return (
    <div style={{ padding: 20 }}>
      <h2>Order Complete</h2>
      <pre>{JSON.stringify(result, null, 2)}</pre>
      <button onClick={onBack}>Back to shop</button>
    </div>
  );

  return (
    <div style={{ padding: 20 }}>
      <button onClick={onBack}>← Continue shopping</button>
      <h2>Cart ({cart.length})</h2>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <div>
          <ul>
            {cart.map((it, i) => (
              <li key={i} style={{ padding: '8px 0' }}>
                <strong>{it.name}</strong> — {it.qty} × ${(it.price || 0).toFixed(2)}
              </li>
            ))}
          </ul>
          <p><strong>Total: ${total.toFixed(2)}</strong></p>
          <div>
            <button onClick={doCheckout} disabled={loading}>{loading ? 'Processing…' : 'Checkout (mock)'}</button>
            <button onClick={() => { setCart([]); localStorage.removeItem('cart'); onClear && onClear(); }} style={{ marginLeft: 8 }}>Clear</button>
          </div>
        </div>
      )}
    </div>
  );
}
