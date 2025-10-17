export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  image: string;
}
export const products = [
  // 🏍️ MOTOS
  {
    id: "moto-001",
    title: "Yamaha R1 2020",
    price: 18500,
    category: "motos",
    image: yamahaR1,
  },

  // 🪖 CASCOS
  {
    id: "casco-001",
    title: "Casco Integral Bell",
    price: 120,
    category: "cascos",
    image: cascoBell,
  },

  // ⚙️ PIEZAS
  {
    id: "pieza-001",
    title: "Llanta deportiva",
    price: 250,
    category: "piezas",
    image: piezaLlanta,
  },
 
  {
    id: "pieza-003",
    title: "Pastillas de freno",
    price: 80,
    category: "piezas",
    image: piezaFreno,
  },
];
