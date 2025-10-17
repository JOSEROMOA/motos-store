import React from "react";

interface CategoryFilterProps {
  selectedCategory: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({ selectedCategory, onChange }: CategoryFilterProps) {
  const categories = ["Todas", "Motos", "Cascos", "Piezas"];

  return (
    <div className="flex gap-4 my-6 justify-center">
      <input
        type="text"
        placeholder="Buscar..."
        className="bg-white/90 text-gray-900 placeholder-gray-500 border border-indigo-300 rounded-xl px-4 py-2 shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:border-indigo-500 transition-all w-60"
      />
      <select
        value={selectedCategory}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white/90 text-gray-900 border border-indigo-300 rounded-xl px-4 py-2 shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:border-indigo-500 transition-all"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}
