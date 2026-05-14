"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Structure", href: "/structure" },
  { name: "Rules", href: "/rules" },
  { name: "Services", href: "/services" },
  { name: "Recruitment", href: "/recruitment" },
  { name: "Newsroom", href: "/newsroom" },
  { name: "Gallery", href: "/gallery" },
  { name: "Dashboard", href: "/admin/newsroom" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* TOP BAR */}
      <div
        style={{
          background: "#041f4d",
          color: "#d9a628",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "2px",
          padding: "10px 18px",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <span>SANews Official Journalism Network</span>
          <span>Novelty Official Discord</span>
          <span>Network Broadcast Services</span>
        </div>

        <span style={{ color: "#ffffff" }}>
          ▪ NETWORK OPERATIONAL
        </span>
      </div>

      {/* MAIN NAVBAR */}
      <nav
        style={{
          background: "#08285c",
          borderBottom: "3px solid #d9a628",
          position: "sticky",
          top: 0,
          zIndex: 999,
        }}
      >
        <div
          style={{
            maxWidth: "1750px",
            margin: "0 auto",
            padding: "0 18px",
            minHeight: "82px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          {/* LOGO */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              minWidth: "fit-content",
            }}
          >
            <img
              src="/images/logo.png"
              alt="SANews"
              style={{
                width: "54px",
              }}
            />

            <div>
              <h1
                style={{
                  margin: 0,
                  color: "white",
                  fontSize: "24px",
                  fontWeight: 900,
                  lineHeight: "1",
                }}
              >
                SANews Agency
              </h1>

              <p
                style={{
                  margin: "4px 0 0",
                  color: "#d9a628",
                  fontSize: "10px",
                  letterSpacing: "2px",
                  fontWeight: 700,
                }}
              >
                OFFICIAL MEDIA NETWORK
              </p>
            </div>
          </div>

          {/* DESKTOP NAV */}
          <div className="desktop-nav">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                style={{
                  color: "white",
                  textDecoration: "none",
                  fontWeight: 800,
                  fontSize: "13px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(!open)}
            className="mobile-button"
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "30px",
              cursor: "pointer",
            }}
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div
            style={{
              background: "#041f4d",
              borderTop: "1px solid rgba(255,255,255,.1)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{
                  color: "white",
                  padding: "16px 20px",
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(255,255,255,.06)",
                  fontWeight: 700,
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <style jsx>{`
        .desktop-nav {
          display: flex;
          gap: 18px;
          align-items: center;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .mobile-button {
          display: none;
        }

        @media (max-width: 1100px) {
          .desktop-nav {
            display: none;
          }

          .mobile-button {
            display: block;
          }
        }
      `}</style>
    </>
  );
}