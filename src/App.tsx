import React from "react";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-indigo-600 text-white p-4 shadow">
        <h1 className="text-2xl font-bold">MotoStore 🏍️</h1>
      </header>

      <main className="flex-1 container mx-auto px-4 py-6">
        <ProductList />
      </main>

      <footer className="bg-gray-800 text-gray-300 p-4 text-center text-sm">
        © {new Date().getFullYear()} MotoStore — Todos los derechos reservados.
      </footer>
    </div>
  );
}

export default App;
