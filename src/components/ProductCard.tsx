import React from "react";
import { Link } from "react-router-dom";

interface P { id: string; title: string; price: number; image: string; category?: string; }

export default function ProductCard({ product, onAdd }: { product: P; onAdd?: (p: any) => void }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} className="product-image" />
      </Link>
      <h3 className="mt-3 text-lg font-semibold text-white">{product.title}</h3>
      <p className="text-sm text-indigo-200">{product.category}</p>
      <div className="flex items-center justify-between mt-3">
        <div className="price text-yellow-300 font-bold">${product.price}</div>
        <button onClick={() => onAdd && onAdd(product)} className="btn-primary">Añadir</button>
      </div>
    </div>
  );
}
