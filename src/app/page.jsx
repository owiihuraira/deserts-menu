"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

function Page() {
  const router = useRouter();

  const [cart, setCart] = useState([]);
  const [popup, setPopup] = useState(null);

  const obj = [
    { id: 1, img: "/waffle.jpg", title: "Waffle", desc: "Waffle with Berries", price: 6.5 },
    { id: 2, img: "/brulee.jpg", title: "Crème Brûlée", desc: "Vanilla Bean Crème Brûlée", price: 7.0 },
    { id: 3, img: "/macaron.jpg", title: "Macaron", desc: "Macaron Mix of Five", price: 8.0 },
    { id: 4, img: "/tiramisu.jpg", title: "Tiramisu", desc: "Classic Tiramisu", price: 5.55 },
    { id: 5, img: "/baklava.jpg", title: "Baklava", desc: "Pistachio Baklava", price: 4.0 },
    { id: 6, img: "/meringue.jpg", title: "Pie", desc: "Lemon Meringue Pie", price: 5.0 },
    { id: 7, img: "/cake.jpg", title: "Cake", desc: "Red Velvet Cake", price: 4.5 },
    { id: 8, img: "/brownie.jpg", title: "Brownie", desc: "Salted Caramel Brownie", price: 4.5 },
    { id: 9, img: "/panna.jpg", title: "Panna", desc: "Vanilla Cotta Panna", price: 6.5 },
  ];

  // Page load pe localStorage se purana cart utha lein (agar pehle se hai)
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const addToCart = (item) => {
    setCart((prev) => {
      let updated;
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        updated = prev.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c
        );
      } else {
        updated = [...prev, { ...item, qty: 1 }];
      }
      localStorage.setItem("cart", JSON.stringify(updated)); // yahin save ho raha hai
      return updated;
    });
    setPopup(item.title);
  };

  useEffect(() => {
    if (popup) {
      const t = setTimeout(() => setPopup(null), 2000);
      return () => clearTimeout(t);
    }
  }, [popup]);

  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <div className="min-h-screen bg-[#1B1320] px-6 py-20 font-['Manrope'] sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex">
          <header className="mx-auto mb-20 max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#CBA135]">
              Maison Sucrée — Edition No. 04
            </p>
            <h1 className="mt-4 font-['Bodoni_Moda'] text-6xl italic text-[#F6EFE7] sm:text-7xl">
              Desserts
            </h1>
            <p className="mt-5 text-sm text-[#B6A0AE]">
              Nine pastries, plated to order. Pick what you crave.
            </p>
          </header>

          <div className="relative">
            <img
              src="/icon-add-to-cart.svg"
              alt="svg"
              className="w-7 h-7 cursor-pointer"
              onClick={() => router.push("/cart")}
            />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#CBA135] text-[11px] font-bold text-[#1B1320]">
                {totalItems}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {obj.map((item) => (
            <div key={item.id} className="group">
              <div className="relative aspect-square overflow-hidden rounded-[28px] bg-[#2A1D2C] ring-1 ring-white/10 transition-all duration-300 group-hover:ring-[#CBA135]/60">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <button
                type="button"
                onClick={() => addToCart(item)}
                className="relative -mt-6 cursor-pointer mx-auto flex w-[88%] items-center justify-center gap-2 rounded-full border border-[#CBA135] bg-[#1B1320] px-5 py-2.5 text-sm font-medium tracking-wide text-[#F6EFE7] transition-colors duration-300 hover:bg-[#CBA135] hover:text-[#1B1320]"
              >
                <img src="/icon-add-to-cart.svg" alt="" className="h-4 w-4" />
                Add to Cart
              </button>

              <div className="mt-6 px-1">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B6A0AE]">
                  {item.desc}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <h3 className="font-['Bodoni_Moda'] text-xl italic text-[#F6EFE7]">
                    {item.title}
                  </h3>
                  <span className="translate-y-[-4px] flex-1 border-b border-dotted border-[#4A3A4D]" />
                  <span className="font-['Bodoni_Moda'] text-lg text-[#CBA135]">
                    ${Number(item.price).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {popup && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-[#CBA135] px-6 py-3 text-sm font-medium text-[#1B1320] shadow-lg animate-bounce">
          {popup} added to cart 🎉
        </div>
      )}
    </div>
  );
}

export default Page;