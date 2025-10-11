import React from "react";
import type { Product } from "../types/product";

const ProductCard: React.FC<{ product: Product; onAddToCart?: (p: Product)=>void }> = ({ product, onAddToCart }) => {
  return (
    <article className="border rounded-2xl p-4 shadow-sm hover:shadow-md transition">
      <div className="h-40 flex items-center justify-center bg-gray-50 rounded-md overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.title} className="object-contain h-full" />
        ) : (
          <div className="text-gray-400">Sin imagen</div>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold">{product.title}</h3>
      <p className="text-sm text-gray-500">{product.brand}</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-lg font-bold">${product.price}</span>
        <button
          onClick={() => onAddToCart?.(product)}
          className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm shadow-sm hover:bg-indigo-700"
        >
          Añadir
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
