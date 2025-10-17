import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductPage({ addToCart }: any) {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) return <div>Producto no encontrado</div>;

  return (
    <div className="max-w-4xl mx-auto bg-white/5 p-6 rounded-2xl">
      <div className="md:flex gap-6">
        <img src={product.image} alt={product.title} className="w-full md:w-1/2 rounded-xl object-cover" />
        <div className="mt-4 md:mt-0 md:flex-1">
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <p className="text-indigo-200 mt-2">{product.category}</p>
          <p className="mt-4 text-gray-200">{product.description}</p>
          <div className="mt-4 text-yellow-300 font-bold text-xl">${product.price}</div>
          <div className="mt-6 flex gap-3">
            <button onClick={() => addToCart(product)} className="btn-primary">Añadir al carrito</button>
          </div>
        </div>
      </div>
    </div>
  );
}
