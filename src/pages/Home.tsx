import React, { useState } from "react";
import CategoryFilter from "../components/Header"; // you can replace with separate filter component if created
import ProductList from "../components/ProductList";
import { products as allProducts } from "../data/products";

export default function Home({ addToCart }: any) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState< string | "Todas" >("Todas");

  const categories = ["Todas", "motos", "cascos", "piezas"];

  const filtered = allProducts.filter(p => {
    const matchCat = category === "Todas" || p.category === category;
    const matchQuery = p.title.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 justify-between">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar productos..."
            className="w-full sm:w-1/2"
          />
          <div className="flex gap-2">
            {categories.map(c => (
              <button key={c} onClick={() => setCategory(c)} className={`px-3 py-2 rounded ${category===c ? 'bg-indigo-600' : 'bg-white/10'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ProductList products={filtered} onAdd={addToCart} />
    </>
  );
}

