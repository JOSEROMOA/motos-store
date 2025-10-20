import React from "react";
import Header from "../components/Header";
import ProductList from "../components/ProductList";

const Home = () => {
  return (
    <div>
      <Header />
      <main className="p-4">
        <ProductList />
      </main>
    </div>
  );
};

export default Home;


