import React from "react";
import { X } from "react-feather";

export default function Cart({ items, onRemove, onClear, onClose }: any) {
  const total = items.reduce((s: number, i: any) => s + i.price * i.quantity, 0);

  return (
    <div className="fixed top-0 right-0 w-96 h-full bg-white/95 text-gray-900 shadow-2xl z-50 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold">Tu carrito</h3>
        <div className="flex items-center gap-2">
          <button onClick={onClear} className="text-sm text-red-600">Vaciar</button>
          <button onClick={onClose} className="p-2 rounded hover:bg-gray-200"><X /></button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {items.length === 0 ? (
          <p className="text-gray-600">Carrito vacío</p>
        ) : items.map((it: any) => (
          <div key={it.id} className="flex items-center gap-3 mb-3 bg-white/30 p-2 rounded">
            <img src={it.image} alt={it.title} className="w-14 h-14 object-cover rounded" />
            <div className="flex-1">
              <div className="font-semibold">{it.title}</div>
              <div className="text-sm text-gray-700">{it.quantity} × ${it.price}</div>
            </div>
            <button onClick={() => onRemove(it.id)} className="text-red-600">Eliminar</button>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t mt-4">
        <div className="flex justify-between items-center mb-4">
          <strong>Total:</strong>
          <span className="font-semibold">${total.toFixed(2)}</span>
        </div>
        <button className="w-full bg-gradient-to-r from-[#6d28d9] to-[#2563eb] text-white py-2 rounded-lg">Pagar</button>
      </div>
    </div>
  );
}

