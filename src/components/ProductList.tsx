import React from "react";
import ProductCard from "./ProductCard";
import { products } from "../data/products";

const ProductList = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {products.map((p, i) => (
        <ProductCard key={i} name={p.name} price={p.price} image={p.image} />
      ))}
    </div>
  );
};

export default ProductList;

