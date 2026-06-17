"use client";

import Image from "next/image";
import { useState } from "react";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/lib/products";

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered = activeCategory === "Todos"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-white text-2xl font-bold">Produtos disponíveis</h2>
      </div>
      <div className="flex flex-col gap-6">
        {/* Categories */}
        <div>
          <h3 className="text-white text-base font-bold mb-3">Categorias</h3>
          <div className="flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-1.5 rounded-full text-sm font-semibold border-none cursor-pointer transition-colors"
                style={{
                  backgroundColor: activeCategory === cat ? "#002fa7" : "rgba(255,255,255,0.07)",
                  color: "#ffffff",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map((p, i) => (
            <div key={i} className="flex flex-col gap-2 cursor-pointer">
              <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "1 / 1", backgroundColor: "rgba(255,255,255,0.07)" }}>
                <Image
                  src={p.src}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                  style={{ objectFit: "cover", borderRadius: 12 }}
                />
              </div>
              <div className="flex flex-col gap-0.5 px-0.5">
                <span className="text-white/60 text-xs">{p.category}</span>
                <span className="text-white text-sm font-semibold">{p.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
