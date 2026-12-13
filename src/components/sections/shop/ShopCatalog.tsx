"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SHOP_CATEGORIES, SHOP_PRODUCTS } from "@/data/shop-products";

type SortOption = "recommended" | "price-asc" | "price-desc";

export function ShopCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState<string>("All Products");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const filteredProducts = SHOP_PRODUCTS.filter((product) => {
    if (selectedCategory === "All Products") return true;
    if (selectedCategory === product.category) return true;
    if (
      selectedCategory === "Dark Chocolate" ||
      selectedCategory === "Coffee Chocolate" ||
      selectedCategory === "Milk Chocolate"
    ) {
      return product.layers.some((l) =>
        l.name.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }
    return false;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.pricePaise - b.pricePaise;
    if (sortBy === "price-desc") return b.pricePaise - a.pricePaise;
    return 0;
  });

  return (
    <section className="relative z-20 w-full flex-1 bg-white text-neutral-900 pt-10 sm:pt-14 pb-24 sm:pb-32 px-4 sm:px-6 lg:px-12 xl:px-16">
      <div className="w-full max-w-[1500px] mx-auto">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="font-mulish text-xs text-neutral-600 flex items-center gap-2 mb-8 sm:mb-10"
        >
          <Link href="/" className="hover:text-neutral-900 transition-colors">
            Home
          </Link>
          <span aria-hidden="true" className="text-neutral-400">
            &rsaquo;
          </span>
          <span className="text-neutral-900">{selectedCategory}</span>
        </nav>

        {/* Main 2-Column Catalog Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sidebar: Browse by */}
          <aside className="lg:col-span-3 xl:col-span-2 flex flex-col">
            <h2 className="font-serif text-lg sm:text-xl font-normal text-neutral-900 pb-3 border-b border-neutral-200 mb-4">
              Browse by
            </h2>
            <ul className="flex flex-wrap lg:flex-col gap-x-5 gap-y-2.5">
              {SHOP_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`font-mulish text-[13px] text-left transition-colors cursor-pointer ${
                        isActive
                          ? "text-neutral-950 underline underline-offset-4 font-medium"
                          : "text-neutral-600 hover:text-neutral-900 font-normal"
                      }`}
                    >
                      {category}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Right Product Area */}
          <div className="lg:col-span-9 xl:col-span-10 flex flex-col">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-neutral-900 mb-6 sm:mb-8">
              {selectedCategory}
            </h1>

            {/* Count & Sort Row */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-neutral-200/80 mb-8">
              <p className="font-mulish text-xs text-neutral-600">
                {sortedProducts.length}{" "}
                {sortedProducts.length === 1 ? "product" : "products"}
              </p>

              <div className="flex items-center gap-2 font-mulish text-xs text-neutral-700">
                <label htmlFor="shop-sort" className="text-neutral-600">
                  Sort by:
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent text-neutral-900 font-medium outline-none cursor-pointer pr-1"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
              {sortedProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/shop/${product.slug}`}
                  className="group flex flex-col items-start text-left"
                >
                  <div className="relative w-full aspect-[4/3] bg-[#f7f7f7] overflow-hidden mb-3.5">
                    <Image
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      fill
                      loading="eager"
                      sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, (min-width: 640px) 46vw, 100vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-serif text-[15px] sm:text-base font-normal text-neutral-900 group-hover:opacity-75 transition-opacity">
                    {product.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 font-mulish text-xs text-neutral-600">
                    <span>{product.priceFormatted}</span>
                    <span className="text-neutral-300">&middot;</span>
                    <span>{product.weight}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
