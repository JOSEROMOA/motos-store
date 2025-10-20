import React from "react";

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, image }) => {
  return (
    <div className="bg-[#15172f] p-3 rounded-2xl shadow-md border border-[#2a2d55] hover:scale-105 transition-transform duration-200">
      <img
        src={image}
        alt={name}
        className="w-full h-52 object-cover rounded-lg"
      />
      <h3 className="mt-3 text-lg font-semibold">{name}</h3>
      <p className="text-gray-400">${price}</p>
      <button className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1 rounded-md">
        Añadir
      </button>
    </div>
  );
};

export default ProductCard;
