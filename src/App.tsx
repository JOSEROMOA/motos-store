import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import AdminMock from "./pages/AdminMock";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);

  function addToCart(product: any) {
    setCartItems(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => (p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(id: string) {
    setCartItems(prev => prev.filter(p => p.id !== id));
  }

  function clearCart() {
    setCartItems([]);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1e2f] to-[#3b0a45] text-white">
      <Header toggleCart={() => setCartOpen(v => !v)} cartCount={cartItems.length} />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductPage addToCart={addToCart} />} />
          <Route path="/admin" element={<AdminMock />} />
        </Routes>
      </main>
      <Footer />
      {cartOpen && (
        <Cart items={cartItems} onRemove={removeFromCart} onClear={clearCart} onClose={() => setCartOpen(false)} />
      )}
    </div>
  );
}




