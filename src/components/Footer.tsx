import React from "react";

export default function Footer() {
  return (
    <footer className="mt-12">
      <div className="container mx-auto py-6 px-4 text-center text-indigo-200">
        <div className="mb-2 font-semibold">MotoStore 🏍️</div>
        <div className="text-sm">© {new Date().getFullYear()} MotoStore — Todos los derechos reservados.</div>
      </div>
    </footer>
  );
}
