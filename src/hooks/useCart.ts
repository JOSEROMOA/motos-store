import { useState } from "react";
import type { Product } from "../types/product";

export function useCart() {
  const [items, setItems] = useState<Product[]>([]);
  function add(p: Product) {
    setItems(prev => [...prev, p]);
  }
  function remove(id: string) {
    setItems(prev => prev.filter(x => x.id !== id));
  }
  function clear() {
    setItems([]);
  }
  return { items, add, remove, clear, count: items.length };
}
