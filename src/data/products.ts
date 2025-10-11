import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "moto-001",
    title: "Yamaha R1 2020",
    price: 18500,
    brand: "Yamaha",
    category: "moto",
    image: "/assets/r1.jpg",
    description: "Deportiva, 1000cc.",
    stock: 2,
  },
  {
    id: "casco-001",
    title: "Casco Integral",
    price: 120,
    brand: "Bell",
    category: "accesorio",
    image: "/assets/casco.jpg",
    description: "Casco homologado, talla M.",
    stock: 10,
  },
  // agrega más...
];
