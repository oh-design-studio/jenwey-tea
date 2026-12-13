"use client";

import React, { useEffect, useRef, useState } from "react";

const DEPARTMENTS = [
  "Bloggers & Influencers",
  "Customer Service",
  "Media Press",
  "Wholesale Retail Sales",
];

const TOPICS = [
  "Order - Status Question",
  "Order - Change/cancel",
  "Order - Damaged/missing item",
  "Order - Returns/exchanges",
];

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  department: "",
  topic: "",
  message: "",
};

interface DropdownFieldProps {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function DropdownField({
  id,
  label,
  value,
  options,
  onChange,
}: DropdownFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={wrapperRef} className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mulish text-[13px] text-[#757575] font-normal"
      >
        {label}
      </label>
      <div className="relative">
        <button
          id={id}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`w-full flex items-center justify-between text-left text-xs sm:text-sm px-3.5 py-3 outline-none border-b transition-colors font-sans cursor-pointer ${
            isOpen
              ? "bg-[#a6a6a6] border-neutral-600 text-neutral-900"
              : "bg-[#f2f2f2] border-transparent hover:bg-[#eaeaea]"
          }`}
        >
          <span
            className={
              value
                ? "text-neutral-900"
                : isOpen
                  ? "italic text-neutral-900"
                  : "italic text-neutral-500"
            }
          >
            {value || "Choose an option"}
          </span>
          <svg
            className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
              isOpen ? "rotate-180 text-neutral-800" : "text-neutral-500"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {isOpen && (
          <div
            role="listbox"
            aria-labelledby={id}
            className="absolute left-0 right-0 top-full z-30 bg-white border border-neutral-200 border-t-0 shadow-[0_8px_24px_rgba(0,0,0,0.08)] py-1"
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={value === option}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 text-xs sm:text-sm italic font-sans transition-colors cursor-pointer  ${
                  value === option
                    ? "bg-neutral-100 text-neutral-950 font-normal"
                    : "text-neutral-800 font-light hover:bg-neutral-100"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ContactFormSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.trim()) return;
    setIsSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section className="relative z-30 w-full min-h-[calc(100dvh-88px)] lg:min-h-[620px] bg-white text-neutral-900 flex items-center pt-14 pb-20 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-10 xl:px-14">
      <div className="w-full max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-x-[100px] xl:gap-x-[120px] items-start">
        {/* Left Column: Concierge Copy */}
        <div className="flex flex-col items-start">
          <p className="font-serif text-[19px] sm:text-[22px] lg:text-[clamp(15.5px,1.58vw,24px)] font-normal leading-[1.48] sm:leading-[1.52] text-neutral-900">
            <span className="lg:whitespace-nowrap">
              Our tea consultants are at your service around the clock.
            </span>{" "}
            <br className="hidden lg:inline" />
            Call{" "}
            <a
              href="tel:8556383226"
              className="hover:opacity-70 transition-opacity"
            >
              855 NE TEA CO
            </a>{" "}
            or write to us here, and we will curate
            <br className="hidden lg:inline" /> the right blend for you.
          </p>
        </div>

        {/* Right Column: Get in Touch Form */}
        <div className="flex flex-col items-start w-full">
          <h2 className="font-serif text-2xl sm:text-[28px] lg:text-[32px] font-normal text-neutral-900 mb-6 sm:mb-8">
            Get in Touch
          </h2>

          {isSubmitted ? (
            <div className="w-full bg-[#f5f5f5] border border-neutral-200 p-6 sm:p-8 flex flex-col items-start gap-4">
              <p className="font-serif text-lg sm:text-xl text-neutral-900">
                Thank you for reaching out.
              </p>
              <p className="font-mulish text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Our tea concierge has received your inquiry and will respond
                shortly.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="rounded-full bg-[#131313] hover:bg-neutral-800 text-white uppercase tracking-[0.18em] text-[11px] font-semibold px-7 h-10 transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="w-full grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5"
            >
              {/* First Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-firstName"
                  className="font-mulish text-[13px] text-[#757575] font-normal"
                >
                  First Name
                </label>
                <input
                  id="contact-firstName"
                  name="firstName"
                  type="text"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="e.g., Kat"
                  className="w-full bg-[#f2f2f2] text-neutral-900 placeholder:text-neutral-400 text-xs sm:text-sm px-3.5 py-3 outline-none border border-transparent focus:border-neutral-400 transition-colors font-sans"
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-lastName"
                  className="font-mulish text-[13px] text-[#757575] font-normal"
                >
                  Last Name
                </label>
                <input
                  id="contact-lastName"
                  name="lastName"
                  type="text"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="e.g., Jones"
                  className="w-full bg-[#f2f2f2] text-neutral-900 placeholder:text-neutral-400 text-xs sm:text-sm px-3.5 py-3 outline-none border border-transparent focus:border-neutral-400 transition-colors font-sans"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="font-mulish text-[13px] text-[#757575] font-normal"
                >
                  Email <span className="text-[#757575]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g., example@mail.com"
                  className="w-full bg-[#f2f2f2] text-neutral-900 placeholder:text-neutral-400 text-xs sm:text-sm px-3.5 py-3 outline-none border border-transparent focus:border-neutral-400 transition-colors font-sans"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-phone"
                  className="font-mulish text-[13px] text-[#757575] font-normal"
                >
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g., 123-456-7890"
                  className="w-full bg-[#f2f2f2] text-neutral-900 placeholder:text-neutral-400 text-xs sm:text-sm px-3.5 py-3 outline-none border border-transparent focus:border-neutral-400 transition-colors font-sans"
                />
              </div>

              {/* Choose Department */}
              <DropdownField
                id="contact-department"
                label="Choose Department"
                value={form.department}
                options={DEPARTMENTS}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, department: value }))
                }
              />

              {/* Topic */}
              <DropdownField
                id="contact-topic"
                label="Topic"
                value={form.topic}
                options={TOPICS}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, topic: value }))
                }
              />

              {/* Message */}
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mulish text-[13px] text-[#757575] font-normal"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  className="w-full bg-[#f2f2f2] text-neutral-900 placeholder:text-neutral-400 text-xs sm:text-sm px-3.5 py-3 outline-none border border-transparent focus:border-neutral-400 transition-colors resize-none font-sans"
                />
              </div>

              {/* Submit Button */}
              <div className="sm:col-span-2 mt-2">
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#131313] hover:bg-neutral-800 text-white uppercase tracking-[0.18em] text-xs font-semibold h-12 transition-colors cursor-pointer"
                >
                  SUBMIT
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
