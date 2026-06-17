"use client";
import React, { useState, useEffect } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const saveCart = (updated) => {
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeItem(id);
      return;
    }
    const updated = cart.map((c) => (c.id === id ? { ...c, qty } : c));
    saveCart(updated);
  };

  const removeItem = (id) => {
    const updated = cart.filter((c) => c.id !== id);
    saveCart(updated);
  };

  const totalPrice = cart.reduce((sum, c) => sum + c.qty * c.price, 0);

  return (
    <div className="min-h-screen bg-[#1B1320] px-6 py-20 font-['Manrope'] sm:px-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-10 text-center font-['Bodoni_Moda'] text-5xl italic text-[#F6EFE7]">
          Your Cart
        </h1>

        {cart.length === 0 ? (
          <p className="text-center text-[#B6A0AE]">Your cart is empty.</p>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-2xl bg-[#2A1D2C] p-4 ring-1 ring-white/10"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-20 w-20 rounded-xl object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-['Bodoni_Moda'] text-lg italic text-[#F6EFE7]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#B6A0AE]">{item.desc}</p>
                  <p className="mt-1 text-sm text-[#CBA135]">
                    ${Number(item.price).toFixed(2)} each
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="h-7 w-7 rounded-full border border-[#CBA135] text-[#F6EFE7]"
                  >
                    -
                  </button>
                  <span className="w-6 text-center text-[#F6EFE7]">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="h-7 w-7 rounded-full border border-[#CBA135] text-[#F6EFE7]"
                  >
                    +
                  </button>
                </div>

                <span className="w-16 text-right font-['Bodoni_Moda'] text-[#CBA135]">
                  ${(item.qty * item.price).toFixed(2)}
                </span>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-sm text-red-400 hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="mt-8 flex justify-between border-t border-[#4A3A4D] pt-4 text-lg text-[#F6EFE7]">
              <span>Total</span>
              <span className="text-[#CBA135]">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;