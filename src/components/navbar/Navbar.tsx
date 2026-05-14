"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "STRUCTURE", href: "/structure" },
  { name: "RULES", href: "/rules" },
  { name: "SERVICES", href: "/services" },
  { name: "NEWSROOM", href: "/newsroom" },
  { name: "RECRUITMENT", href: "/recruitment" },
  { name: "GALLERY", href: "/gallery" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* TOP BAR */}
      <div
        className="topbar"
        style={{
          background: "#001634",
          borderBottom: "1px solid #17396d",
          color: "#d9a628",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "9px 18px",
          fontSize: "10px",
          fontWeight: 800,
          letterSpacing: "3px",
          textTransform: "uppercase",
          overflow: "hidden",
        }}
      >
        <div
          className="topbar-left"
          style={{
            display: "flex",
            gap: "28px",
            alignItems: "center",
            whiteSpace: "nowrap",
          }}
        >
          <span>SANews Official Journalism Network</span>
          <span>Novelty Official Discord</span>
        </div>

        <div
          style={{
            color: "white",
            fontSize: "10px",
            whiteSpace: "nowrap",
          }}
        >
          ▪ NETWORK OPERATIONAL
        </div>
      </div>

      {/* NAVBAR */}
      <nav
        style={{
          background: "#0a2b63",
          borderBottom: "4px solid #d9a628",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: "82px",
            width: "100%",
          }}
        >
          {/* LOGO */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "0 18px",
              textDecoration: "none",
              minWidth: 0,
              flexShrink: 1,
            }}
          >
            <img
              src="/images/logo.png"
              alt="SANews"
              className="logo-image"
              style={{
                width: "52px",
                height: "52px",
                objectFit: "contain",
                flexShrink: 0,
              }}
            />

            <div
              style={{
                minWidth: 0,
              }}
            >
              <div
                className="logo-title"
                style={{
                  color: "white",
                  fontWeight: 900,
                  fontSize: "24px",
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                SANews Agency
              </div>

              <div
                className="logo-subtitle"
                style={{
                  color: "#d9a628",
                  marginTop: "7px",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "3px",
                  whiteSpace: "nowrap",
                }}
              >
                OFFICIAL MEDIA NETWORK
              </div>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div
            className="desktop-nav"
            style={{
              display: "flex",
              alignItems: "stretch",
              marginLeft: "auto",
              height: "82px",
              flexShrink: 0,
            }}
          >
            {/* MENU UTAMA */}
            {navItems.slice(0, 5).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",

                  minWidth: "98px",

                  padding: "0 10px",

                  color: "white",
                  textDecoration: "none",
                  fontWeight: 900,
                  fontSize: "11px",

                  letterSpacing: "1px",
                  borderLeft:
                    "1px solid rgba(255,255,255,.08)",
                }}
              >
                {item.name}
              </Link>
            ))}

            {/* HAMBURGER */}
            <button
              onClick={() => setOpen(!open)}
              style={{
                width: "64px",
                background: "#082453",
                border: "none",
                borderLeft:
                  "1px solid rgba(255,255,255,.08)",
                color: "white",
                fontSize: "22px",
                cursor: "pointer",
                fontWeight: 900,
              }}
            >
              ☰
            </button>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="mobile-btn"
            style={{
              display: "none",
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "34px",
              padding: "0 18px",
              cursor: "pointer",
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            ☰
          </button>
        </div>

        {/* DROPDOWN */}
        {open && (
          <div
            style={{
              background: "#082453",
              borderTop:
                "1px solid rgba(255,255,255,.08)",
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{
                  display: "block",
                  color: "white",
                  textDecoration: "none",
                  padding: "16px 18px",
                  borderBottom:
                    "1px solid rgba(255,255,255,.06)",
                  fontWeight: 800,
                  letterSpacing: "1px",
                  fontSize: "13px",
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <style global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          overflow-x: hidden;
        }

        @media (max-width: 1200px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-btn {
            display: block !important;
          }
        }

        @media (max-width: 700px) {
          .topbar {
            display: none !important;
          }

          nav {
            min-height: 74px !important;
          }

          .logo-image {
            width: 44px !important;
            height: 44px !important;
          }

          .logo-title {
            font-size: 18px !important;
          }

          .logo-subtitle {
            font-size: 8px !important;
            letter-spacing: 2px !important;
            margin-top: 5px !important;
          }

          .mobile-btn {
            font-size: 28px !important;
            padding: 0 14px !important;
          }
        }

        @media (max-width: 500px) {
          .logo-title {
            font-size: 16px !important;
          }

          .logo-subtitle {
            font-size: 7px !important;
          }

          .logo-image {
            width: 40px !important;
            height: 40px !important;
          }
        }
      `}</style>
    </>
  );
}