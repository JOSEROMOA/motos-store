import { useState } from "react";
import { Plus, Trash } from "lucide-react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

export default function AdminMock() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Yamaha R1 2020", category: "Motos", price: 18500 },
    { id: 2, name: "Casco Integral Bell", category: "Accesorios", price: 120 },
  ]);

  const [newProduct, setNewProduct] = useState({ name: "", category: "", price: "" });

  const addProduct = () => {
    if (!newProduct.name || !newProduct.category || !newProduct.price) return;
    const id = Date.now();
    setProducts([...products, { id, ...newProduct, price: Number(newProduct.price) }]);
    setNewProduct({ name: "", category: "", price: "" });
  };

  const removeProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-800 via-purple-800 to-indigo-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Panel Administrativo 🛠️</h1>

      {/* Formulario */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-lg max-w-2xl mx-auto mb-8">
        <h2 className="text-lg font-semibold mb-4">Agregar producto</h2>
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Nombre"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            className="bg-white/90 text-gray-800 rounded-lg px-3 py-2 flex-1 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <input
            type="text"
            placeholder="Categoría"
            value={newProduct.category}
            onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
            className="bg-white/90 text-gray-800 rounded-lg px-3 py-2 flex-1 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <input
            type="number"
            placeholder="Precio"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            className="bg-white/90 text-gray-800 rounded-lg px-3 py-2 w-28 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button
            onClick={addProduct}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={18} /> Agregar
          </button>
        </div>
      </div>

      {/* Tabla */}
      <div className="max-w-4xl mx-auto">
        <table className="w-full border-collapse bg-white/10 rounded-xl overflow-hidden shadow-lg">
          <thead className="bg-indigo-700 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Nombre</th>
              <th className="py-3 px-4 text-left">Categoría</th>
              <th className="py-3 px-4 text-left">Precio</th>
              <th className="py-3 px-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-indigo-500/30 hover:bg-white/20 transition">
                <td className="py-2 px-4">{p.name}</td>
                <td className="py-2 px-4">{p.category}</td>
                <td className="py-2 px-4">${p.price}</td>
                <td className="py-2 px-4 text-center">
                  <button
                    onClick={() => removeProduct(p.id)}
                    className="text-red-400 hover:text-red-500 transition"
                  >
                    <Trash size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
