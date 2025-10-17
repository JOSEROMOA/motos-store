import yamahaR1 from "../assets/motos/descarga1.jpeg";
import cascoBell from "../assets/cascos/descarga9.jpeg";
import piezaLlanta from "../assets/piezas/llanta.jpeg";
import piezaFreno from "../assets/piezas/freno.jpeg";

export interface Product {
  id: string;
  title: string;
  description?: string;
  price: number;
  category: "motos" | "cascos" | "piezas" | string;
  image: string;
  stock?: number;
  rating?: number;
  tags?: string[];
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "moto-001",
    title: "Yamaha R1 2020",
    description: "Superbike 998cc, control electrónico y diseño MotoGP.",
    price: 18500,
    category: "motos",
    image: yamahaR1,
    stock: 5,
    rating: 4.9,
    tags: ["deportiva", "alta gama"],
    featured: true
  },
  {
    id: "casco-001",
    title: "Casco Integral Bell",
    description: "Casco de fibra con ventilación activa y homologación.",
    price: 120,
    category: "cascos",
    image: cascoBell,
    stock: 15,
    rating: 4.7
  },
  {
    id: "pieza-001",
    title: "Llanta deportiva",
    description: "Llanta de alto rendimiento para pista y calle.",
    price: 250,
    category: "piezas",
    image: piezaLlanta,
    stock: 20,
    rating: 4.6
  },
  {
    id: "pieza-002",
    title: "Pastillas de freno",
    description: "Pastillas Brembo Racing para frenada potente.",
    price: 80,
    category: "piezas",
    image: piezaFreno,
    stock: 30,
    rating: 4.9
  }
];
