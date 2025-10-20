import React from "react";
import { Bike } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-indigo-600 text-white py-4 px-6 flex items-center justify-between shadow-lg">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        MotoStore <Bike className="text-yellow-300" size={24} />
      </h1>
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Buscar..."
          className="bg-white text-black rounded-md px-3 py-1 outline-none"
        />
        <select className="bg-white text-black rounded-md px-3 py-1 outline-none">
          <option>Todas</option>
          <option>Motos</option>
          <option>Cascos</option>
          <option>Accesorios</option>
        </select>
      </div>
    </header>
  );
};

export default Header;

