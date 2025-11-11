import { useEffect, useState } from 'react'
import './App.css'
import ProductList from './ProductList'
import ProductDetail from './ProductDetail'
import Cart from './Cart'

function readCart() {
  try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; }
}

function App() {
  const [view, setView] = useState({ name: 'list' });
  const [cart, setCart] = useState(readCart());

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((cur) => {
      const copy = [...cur];
      const idx = copy.findIndex((i) => i._id === product._id);
      if (idx >= 0) copy[idx].qty = (copy[idx].qty || 1) + 1;
      else copy.push({ ...product, qty: 1 });
      return copy;
    });
  }

  function openProduct(id) { setView({ name: 'product', id }); }
  function openCart() { setView({ name: 'cart' }); }
  function backToList() { setView({ name: 'list' }); }

  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12 }}>
        <h1 style={{ margin: 0 }}>Simple Shop</h1>
        <div>
          <button onClick={backToList} style={{ marginRight: 8 }}>Shop</button>
          <button onClick={openCart}>Cart ({cart.reduce((s, i) => s + (i.qty || 0), 0)})</button>
        </div>
      </header>

      <main>
        {view.name === 'list' && (
          <ProductList onView={openProduct} onAdd={addToCart} />
        )}

        {view.name === 'product' && (
          <ProductDetail id={view.id} onBack={() => setView({ name: 'list' })} onAdd={(p) => { addToCart(p); setView({ name: 'list' }); }} />
        )}

        {view.name === 'cart' && (
          <Cart onBack={() => setView({ name: 'list' })} onClear={() => setCart([])} />
        )}
      </main>
    </div>
  )
}

export default App
