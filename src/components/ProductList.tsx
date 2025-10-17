import React from "react";
import ProductCard from "./ProductCard";
import { Product } from "../data/products";

export default function ProductList({ products, onAdd }: { products: Product[]; onAdd?: (p:any)=>void }) {
  if (products.length === 0) {
    return <div className="text-center py-16 text-gray-300">No se encontraron productos.</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map(p => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
}
