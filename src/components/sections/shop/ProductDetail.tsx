"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ShopProduct } from "@/data/shop-products";

interface ProductDetailProps {
  product: ShopProduct;
}

type AccordionKey =
  | "storage"
  | "ingredients"
  | "nutrition"
  | "allergens";

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [openSection, setOpenSection] = useState<AccordionKey | null>(
    "storage"
  );
  const [cartNotice, setCartNotice] = useState<string | null>(null);

  const decrementQty = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const incrementQty = () => {
    setQuantity((prev) => Math.min(20, prev + 1));
  };

  const toggleSection = (key: AccordionKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const handleAddToCart = () => {
    setCartNotice(
      `Added ${quantity} × ${product.title} (${product.priceFormatted}) to your bag.`
    );
  };

  const handleBuyNow = () => {
    setCartNotice(
      `Checkout for ${quantity} × ${product.title} will connect to Razorpay next.`
    );
  };

  return (
    <section className="relative z-20 w-full flex-1 bg-white text-neutral-900 pt-10 sm:pt-14 pb-24 sm:pb-32 px-4 sm:px-6 lg:px-12 xl:px-16">
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="font-mulish text-xs text-neutral-600 flex flex-wrap items-center gap-2 mb-8 sm:mb-10"
        >
          <Link href="/" className="hover:text-neutral-900 transition-colors">
            Home
          </Link>
          <span aria-hidden="true" className="text-neutral-400">
            &rsaquo;
          </span>
          <Link
            href="/shop"
            className="hover:text-neutral-900 transition-colors"
          >
            All Products
          </Link>
          <span aria-hidden="true" className="text-neutral-400">
            &rsaquo;
          </span>
          <span className="text-neutral-900">{product.title}</span>
        </nav>

        {/* Main 2-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Stacked Product Images */}
          <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5">
            {product.images.map((image, index) => (
              <div
                key={image.src}
                className="relative w-full aspect-square bg-[#f7f7f7] overflow-hidden border border-neutral-100"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading={index === 0 ? "eager" : undefined}
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Right Column: Product Info, Actions & Accordions */}
          <div className="lg:col-span-6 lg:sticky lg:top-[112px] flex flex-col items-start">
            <p className="font-mulish text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-2">
              SKU: {product.sku} &middot; {product.weight}
            </p>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-[32px] font-normal text-neutral-900 leading-tight mb-2.5">
              {product.title}
            </h1>

            <p className="font-mulish text-lg sm:text-xl font-medium text-neutral-900 mb-6">
              {product.priceFormatted}
            </p>

            {/* Quantity Selector */}
            <div className="flex flex-col gap-2 mb-6">
              <span className="font-mulish text-xs text-neutral-700">
                Quantity *
              </span>
              <div className="inline-flex items-center border border-neutral-300 h-10 w-28">
                <button
                  type="button"
                  onClick={decrementQty}
                  aria-label="Decrease quantity"
                  className="w-9 h-full flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  &minus;
                </button>
                <span className="flex-1 text-center font-mulish text-sm text-neutral-900 select-none">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={incrementQty}
                  aria-label="Increase quantity"
                  className="w-9 h-full flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons: ADD TO CART + Wishlist + Buy Now */}
            <div className="w-full flex flex-col gap-3 mb-7">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#181818] hover:bg-black text-white uppercase tracking-[0.18em] text-xs font-medium h-11 transition-colors cursor-pointer"
                >
                  ADD TO CART
                </button>
                <button
                  type="button"
                  onClick={() => setIsWishlisted((prev) => !prev)}
                  aria-label={
                    isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  className="w-11 h-11 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:border-neutral-900 hover:text-neutral-900 transition-colors cursor-pointer shrink-0"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill={isWishlisted ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full bg-[#181818] hover:bg-black text-white text-xs tracking-[0.12em] font-medium h-11 transition-colors cursor-pointer"
              >
                Buy Now
              </button>

              {cartNotice && (
                <p className="font-mulish text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2.5">
                  {cartNotice}
                </p>
              )}
            </div>

            {/* Product Description */}
            <div className="font-mulish text-[13.5px] sm:text-sm text-neutral-700 leading-[1.7] space-y-4 mb-8">
              <p>{product.description}</p>
              <p className="text-xs text-neutral-600">
                <span className="font-semibold text-neutral-900">
                  Contains no emulsifiers &amp; preservatives.
                </span>{" "}
                Net wt. {product.weight}. Best before: {product.bestBefore}.
              </p>
              <p className="text-xs text-neutral-600">
                <span className="font-semibold text-neutral-900">
                  Manufactured &amp; Marketed by:
                </span>{" "}
                {product.manufacturer} &middot; FSSAI Lic. No. {product.fssai}
              </p>
            </div>

            {/* Product Detail Accordions */}
            <div className="w-full border-t border-neutral-200 divide-y divide-neutral-200">
              {/* Storage Information */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection("storage")}
                  aria-expanded={openSection === "storage"}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg text-neutral-900">
                    Storage Information
                  </span>
                  <span className="text-lg text-neutral-600 leading-none">
                    {openSection === "storage" ? "−" : "+"}
                  </span>
                </button>
                {openSection === "storage" && (
                  <div className="pb-5 space-y-3 font-mulish text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                    <p>
                      {product.storageInfo.usageLine}
                      <br />
                      {product.storageInfo.storageLine}
                    </p>
                    <p>
                      <strong className="font-semibold text-neutral-900">
                        {product.storageInfo.freshnessLabel}
                      </strong>{" "}
                      {product.storageInfo.freshnessDuration}
                      <br />
                      {product.storageInfo.freshnessNote}
                    </p>
                  </div>
                )}
              </div>

              {/* Ingredients */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection("ingredients")}
                  aria-expanded={openSection === "ingredients"}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg text-neutral-900">
                    Ingredients
                  </span>
                  <span className="text-lg text-neutral-600 leading-none">
                    {openSection === "ingredients" ? "−" : "+"}
                  </span>
                </button>
                {openSection === "ingredients" && (
                  <div className="pb-5 font-mulish text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                    <p>
                      {product.ingredientsContent.summaryLine}
                      <br />
                      {product.ingredientsContent.purityLine}
                    </p>
                  </div>
                )}
              </div>

              {/* Nutritional Values */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection("nutrition")}
                  aria-expanded={openSection === "nutrition"}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg text-neutral-900">
                    Nutritional Values
                  </span>
                  <span className="text-lg text-neutral-600 leading-none">
                    {openSection === "nutrition" ? "−" : "+"}
                  </span>
                </button>
                {openSection === "nutrition" && (
                  <div className="pb-5 space-y-3 font-mulish text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                    <p>{product.nutritionValues.note}</p>
                    <ul className="list-disc pl-5 space-y-1 text-neutral-700">
                      {product.nutritionValues.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p>{product.nutritionValues.disclaimer}</p>
                  </div>
                )}
              </div>

              {/* Allergens */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection("allergens")}
                  aria-expanded={openSection === "allergens"}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg text-neutral-900">
                    Allergens
                  </span>
                  <span className="text-lg text-neutral-600 leading-none">
                    {openSection === "allergens" ? "−" : "+"}
                  </span>
                </button>
                {openSection === "allergens" && (
                  <div className="pb-5 font-mulish text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                    <p>
                      {product.allergens.primaryLine}
                      <br />
                      {product.allergens.facilityLine}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
