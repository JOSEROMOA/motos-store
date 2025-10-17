import React from "react";
import { Link } from "react-router-dom";

interface Props { toggleCart: () => void; cartCount: number; }

export default function Header({ toggleCart, cartCount }: Props) {
  return (
    <header className="w-full sticky top-0 z-20">
      <div className="bg-gradient-to-r from-[#6d28d9] via-[#7c3aed] to-[#2563eb] py-4 shadow-lg">
        <div className="container mx-auto flex items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-xl">🏍️</div>
            <div className="text-white font-bold text-xl">MotoStore</div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-indigo-100">
            <Link to="/" className="hover:text-white">Inicio</Link>
            <Link to="/admin" className="hover:text-white">Admin</Link>
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={toggleCart} className="relative btn-primary">
              <span>🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
