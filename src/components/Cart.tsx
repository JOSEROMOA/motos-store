import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onRemove: (id: number) => void;
  onClear: () => void;
}

export default function Cart({ items, onRemove, onClear }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <motion.div
      className="fixed top-0 right-0 w-80 h-full bg-white/95 backdrop-blur-md shadow-2xl border-l border-indigo-200 flex flex-col z-50"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 80 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-indigo-700">Tu carrito 🛒</h2>
        <button
          onClick={onClear}
          className="text-sm text-red-500 hover:text-red-600 font-medium transition"
        >
          Vaciar
        </button>
      </div>

      {/* Lista de productos */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {items.length === 0 ? (
            <p className="text-gray-500 text-center mt-10">Tu carrito está vacío 😢</p>
          ) : (
            items.map((item) => (
              <motion.div
                key={item.id}
                className="flex items-center bg-indigo-50 rounded-xl shadow-sm p-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-lg"
                />
                <div className="flex-1 px-3">
                  <h4 className="font-semibold text-gray-800">{item.name}</h4>
                  <p className="text-sm text-gray-600">
                    {item.quantity} × ${item.price}
                  </p>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-red-500 hover:text-red-600 transition"
                >
                  <X size={18} />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Total */}
      <div className="p-4 border-t border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="flex justify-between items-center font-semibold text-gray-800 mb-4">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button
          disabled={items.length === 0}
          className={`w-full py-2.5 rounded-xl font-medium transition ${
            items.length === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"
          }`}
        >
          Proceder al pago 💳
        </button>
      </div>
    </motion.div>
  );
}
