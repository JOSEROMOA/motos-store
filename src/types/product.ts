export type Category = "moto" | "accesorio" | "pieza";

export interface Product {
  id: string;
  title: string;
  price: number;
  brand: string;
  category: Category;
  image?: string;
  description?: string;
  stock?: number;
}