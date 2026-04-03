"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function NavMobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div className="absolute top-16 inset-x-0 bg-white border-b border-gray-100 shadow-lg px-4 py-4 flex flex-col gap-4">
          <a
            href="#features"
            onClick={() => setOpen(false)}
            className="text-gray-700 hover:text-gray-900 font-medium"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setOpen(false)}
            className="text-gray-700 hover:text-gray-900 font-medium"
          >
            How it works
          </a>
          <a
            href="#for-owners"
            onClick={() => setOpen(false)}
            className="text-gray-700 hover:text-gray-900 font-medium"
          >
            For store owners
          </a>
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-3">
            <a
              href="#"
              className="text-center text-sm text-gray-700 border border-gray-200 rounded-full py-2.5 hover:border-gray-400 transition-colors"
            >
              Find stores near me
            </a>
            <a
              href="#"
              className="text-center text-sm bg-brand-600 text-white font-medium rounded-full py-2.5 hover:bg-brand-700 transition-colors"
            >
              List your store
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
