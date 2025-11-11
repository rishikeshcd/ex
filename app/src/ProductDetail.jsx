import React, { useEffect, useState } from 'react';
import { fetchProduct } from './api';

export default function ProductDetail({ id, onBack, onAdd }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchProduct(id).then((p) => { if (mounted) setProduct(p); }).catch(() => {});
    return () => (mounted = false);
  }, [id]);

  if (!product) return <div>Loading…</div>;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={onBack}>← Back</button>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p><strong>${(product.price || 0).toFixed(2)}</strong></p>
      <button onClick={() => onAdd(product)}>Add to cart</button>
    </div>
  );
}
