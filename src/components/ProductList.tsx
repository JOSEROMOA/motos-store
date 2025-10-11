import React, { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { products as allProducts } from "../data/products";
import type { Product } from "../types/product";

export default function ProductList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "all" ? true : p.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  return (
    <section>
      <div className="flex gap-2 mb-4">
        <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Buscar..." className="border rounded px-3 py-2" />
        <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border rounded px-3 py-2">
          <option value="all">Todas</option>
          <option value="moto">Motos</option>
          <option value="accesorio">Accesorios</option>
          <option value="pieza">Piezas</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((p: Product) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
