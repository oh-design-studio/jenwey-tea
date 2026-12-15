"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPaiseToInr, useCart } from "@/components/providers/cart-provider";

/** Right-side slide-over cart drawer styled with dark header and clean white item list. */
export function CartDrawer() {
  const {
    items,
    totalCount,
    subtotalPaise,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  useEffect(() => {
    if (!isCartOpen) {
      setCheckoutNotice(false);
      return;
    }

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={closeCart}
      className="fixed inset-0 z-[110] bg-black/45 flex justify-end"
    >
      <aside
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-[390px] sm:max-w-[420px] h-full bg-white text-neutral-900 flex flex-col shadow-2xl"
      >
        {/* Dark Header matching site navbar height */}
        <div className="h-[88px] shrink-0 bg-[#131313] text-white px-6 sm:px-7 flex items-center justify-between">
          <div className="flex items-baseline">
            <h2 className="font-serif text-[21px] sm:text-[23px] font-normal text-white leading-none">
              Cart
            </h2>
            <span className="font-serif text-sm sm:text-[15px] text-white/90 ml-1.5">
              ({totalCount} {totalCount === 1 ? "item" : "items"})
            </span>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1.5 -mr-1.5 text-white/90 hover:text-white transition-colors cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center px-6">
            <p className="font-mulish text-[15px] text-neutral-800">
              Cart is Empty
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 divide-y divide-neutral-200">
              {items.map((item) => (
                <div key={item.id} className="py-5 flex gap-4 items-start">
                  <Link
                    href={item.href}
                    onClick={closeCart}
                    className="relative w-20 h-20 shrink-0 bg-[#f7f7f7] border border-neutral-100 overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="80px"
                      className="object-cover object-center"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={item.href}
                        onClick={closeCart}
                        className="font-serif text-[15px] text-neutral-900 hover:text-neutral-600 transition-colors leading-snug"
                      >
                        {item.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="text-neutral-400 hover:text-neutral-900 transition-colors p-0.5 cursor-pointer shrink-0"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 6L6 18" />
                          <path d="M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    {item.subtitle && (
                      <p className="font-mulish text-[11px] text-neutral-500 mt-0.5 truncate">
                        {item.subtitle}
                      </p>
                    )}

                    <p className="font-mulish text-xs text-neutral-700 mt-1">
                      {item.priceFormatted}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-neutral-300 h-8 w-24">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity for ${item.title}`}
                          className="w-7 h-full flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer text-xs"
                        >
                          &minus;
                        </button>
                        <span className="flex-1 text-center font-mulish text-xs text-neutral-900 select-none">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label={`Increase quantity for ${item.title}`}
                          className="w-7 h-full flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer text-xs"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mulish text-xs font-medium text-neutral-900">
                        {formatPaiseToInr(item.pricePaise * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-neutral-200 px-6 py-5 bg-white space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-serif text-base text-neutral-900">
                  Subtotal
                </span>
                <span className="font-mulish text-base font-medium text-neutral-900">
                  {formatPaiseToInr(subtotalPaise)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutNotice(true)}
                className="w-full h-11 bg-[#181818] hover:bg-black text-white uppercase tracking-[0.16em] text-xs font-medium transition-colors cursor-pointer"
              >
                Checkout
              </button>

              {checkoutNotice && (
                <p className="font-mulish text-xs text-neutral-700 bg-neutral-50 border border-neutral-200 px-3 py-2">
                  Checkout will connect to Razorpay next once your order flow is
                  configured.
                </p>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
