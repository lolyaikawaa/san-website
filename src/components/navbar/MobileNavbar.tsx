"use client";

import { useState } from "react";

import {
  Menu,
  X,
} from "lucide-react";

const navItems = [
  "Home",
  "Newsletter",
  "Services",
  "Recruitment",
  "Structure",
  "Staff",
];

export default function MobileNavbar() {

  const [open, setOpen] = useState(false);

  return (
    <header
      className="
        lg:hidden
        bg-[#0d2b52]
        border-b-4
        border-[#d4a63a]
        text-white
      "
    >

      {/* TOP */}
      <div
        className="
          h-20
          px-5
          flex
          items-center
          justify-between
        "
      >

        <div>

          <h1
            className="
              text-3xl
              leading-none
            "
          >
            SANews
          </h1>

          <p
            className="
              text-[10px]
              tracking-[3px]
              mt-1
              text-[#d4a63a]
            "
          >
            NOVELTY ROLEPLAY
          </p>

        </div>

        <button
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <X size={34} />
          ) : (
            <Menu size={34} />
          )}
        </button>

      </div>

      {/* DROPDOWN */}
      {open && (
        <nav
          className="
            flex
            flex-col
            border-t
            border-white/10
          "
        >

          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="
                px-5
                py-4
                uppercase
                tracking-[2px]
                border-b
                border-white/10
                hover:bg-[#133867]
              "
            >
              {item}
            </a>
          ))}

        </nav>
      )}

    </header>
  );
}