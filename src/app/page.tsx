"use client";

import Link from "next/link";
import Navbar from "@/components/navbar/Navbar";

export default function HomePage() {
  return (
    <main
      style={{
        background: "#cfd4d1",
        minHeight: "100vh",
        fontFamily: "Arial",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      <Navbar />

      {/* HERO */}
      <section
        style={{
          padding: "12px",
        }}
      >
        <div
          style={{
            border: "1px solid #8d9391",
            backgroundImage:
              "linear-gradient(rgba(0,0,0,.58), rgba(0,0,0,.72)), url('/images/banner.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderBottom: "5px solid #d9a628",
            overflow: "hidden",
          }}
        >
          <div
            className="hero-wrapper"
            style={{
              padding: "34px 42px",
            }}
          >
            {/* HEADER */}
            <div
              className="hero-header"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px",
              }}
            >
              <img
                src="/images/logo.png"
                alt="SANews"
                className="hero-logo"
                style={{
                  width: "78px",
                  flexShrink: 0,
                }}
              />

              <div
                style={{
                  minWidth: 0,
                }}
              >
                <h1
                  className="hero-title"
                  style={{
                    color: "white",
                    margin: 0,
                    fontWeight: 900,
                    lineHeight: 1,
                    fontSize: "54px",
                    textTransform: "uppercase",
                    letterSpacing: "-1px",
                  }}
                >
                  SANEWS PORTAL
                </h1>

                <div
                  className="hero-subtitle"
                  style={{
                    marginTop: "10px",
                    color: "#d9a628",
                    fontWeight: 700,
                    letterSpacing: "6px",
                    fontSize: "15px",
                  }}
                >
                  OFFICIAL JOURNALISM NETWORK
                </div>
              </div>
            </div>

            {/* DESC */}
            <p
              className="hero-desc"
              style={{
                color: "white",
                fontSize: "17px",
                lineHeight: "38px",
                maxWidth: "1100px",
                marginTop: "36px",
                marginBottom: 0,
              }}
            >
              Delivering broadcasts, professional journalism,
              media coverage, event publication, and official
              newsroom operations inside Novelty Roleplay.
            </p>

            {/* STATS */}
            <div
              className="hero-stats"
              style={{
                display: "flex",
                gap: "55px",
                marginTop: "42px",
                alignItems: "flex-start",
                flexWrap: "wrap",
              }}
            >
              {/* ACTIVE */}
              <div className="stat-box">
                <div
                  className="stat-number"
                  style={{
                    color: "white",
                    fontSize: "72px",
                    fontWeight: 900,
                    lineHeight: 1,
                  }}
                >
                  18
                </div>

                <div
                  className="stat-label"
                  style={{
                    color: "#d9a628",
                    fontSize: "15px",
                    letterSpacing: "4px",
                    marginTop: "10px",
                    fontWeight: 700,
                  }}
                >
                  ACTIVE MEMBERS
                </div>
              </div>

              {/* DIVISION */}
              <div className="stat-box">
                <div
                  className="stat-number"
                  style={{
                    color: "white",
                    fontSize: "72px",
                    fontWeight: 900,
                    lineHeight: 1,
                  }}
                >
                  3
                </div>

                <div
                  className="stat-label"
                  style={{
                    color: "#d9a628",
                    fontSize: "15px",
                    letterSpacing: "4px",
                    marginTop: "10px",
                    fontWeight: 700,
                  }}
                >
                  DIVISIONS
                </div>
              </div>

              {/* FOUNDED */}
              <div className="stat-box founded-box">
                <div
                  className="stat-number"
                  style={{
                    color: "white",
                    fontSize: "72px",
                    fontWeight: 900,
                    lineHeight: 1,
                  }}
                >
                  2026
                </div>

                <div
                  className="stat-label"
                  style={{
                    color: "#d9a628",
                    fontSize: "15px",
                    letterSpacing: "4px",
                    marginTop: "10px",
                    fontWeight: 700,
                  }}
                >
                  FOUNDED
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        style={{
          padding: "0 12px 30px",
        }}
      >
        <div
          className="content-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr",
            gap: "18px",
            alignItems: "start",
          }}
        >
          {/* LEFT */}
          <div>
            {/* ANNOUNCEMENT */}
            <div
              style={{
                border: "1px solid #9da4a2",
                background: "#d9dddd",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  background:
                    "linear-gradient(to right, #001b49, #123d82)",
                  color: "white",
                  padding: "16px 20px",
                  borderBottom: "4px solid #d9a628",
                  fontWeight: 900,
                  fontSize: "17px",
                  letterSpacing: "1px",
                }}
              >
                OFFICIAL ANNOUNCEMENT
              </div>

              <div
                style={{
                  padding: "20px",
                  color: "#1f1f1f",
                  lineHeight: "30px",
                  fontSize: "15px",
                }}
              >
                SANews administration officially announces
                that newsroom publication services are
                currently active. All broadcast personnel are
                expected to maintain publication quality,
                operational professionalism, and organizational
                media standards throughout newsroom activities.
              </div>
            </div>

            {/* NETWORK STATUS */}
            <div
              style={{
                border: "1px solid #9da4a2",
                background: "#d9dddd",
              }}
            >
              <div
                style={{
                  background:
                    "linear-gradient(to right, #001b49, #123d82)",
                  color: "white",
                  padding: "16px 20px",
                  borderBottom: "4px solid #d9a628",
                  fontWeight: 900,
                  fontSize: "17px",
                }}
              >
                NETWORK STATUS
              </div>

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        padding: "14px",
                        border: "1px solid #b8bcbc",
                        fontWeight: 700,
                        width: "35%",
                        background: "#cfd4d1",
                      }}
                    >
                      Operational Status
                    </td>

                    <td
                      style={{
                        padding: "14px",
                        border: "1px solid #b8bcbc",
                        color: "green",
                        fontWeight: 700,
                      }}
                    >
                      ONLINE
                    </td>
                  </tr>

                  <tr>
                    <td
                      style={{
                        padding: "14px",
                        border: "1px solid #b8bcbc",
                        fontWeight: 700,
                        background: "#cfd4d1",
                      }}
                    >
                      Publication System
                    </td>

                    <td
                      style={{
                        padding: "14px",
                        border: "1px solid #b8bcbc",
                      }}
                    >
                      SANews Newsroom CMS
                    </td>
                  </tr>

                  <tr>
                    <td
                      style={{
                        padding: "14px",
                        border: "1px solid #b8bcbc",
                        fontWeight: 700,
                        background: "#cfd4d1",
                      }}
                    >
                      Broadcast Network
                    </td>

                    <td
                      style={{
                        padding: "14px",
                        border: "1px solid #b8bcbc",
                      }}
                    >
                      Active
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div
              style={{
                border: "1px solid #9da4a2",
                background: "#d9dddd",
              }}
            >
              <div
                style={{
                  background:
                    "linear-gradient(to right, #001b49, #123d82)",
                  color: "white",
                  padding: "16px 20px",
                  borderBottom: "4px solid #d9a628",
                  fontWeight: 900,
                  fontSize: "17px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>LATEST BROADCAST</span>

                <Link
                  href="/newsroom"
                  style={{
                    color: "#d9a628",
                    fontSize: "12px",
                    textDecoration: "none",
                  }}
                >
                  VIEW ALL
                </Link>
              </div>

              <div>
                {[1, 2, 3, 4].map((item) => (
                  <Link
                    key={item}
                    href="/newsroom"
                    style={{
                      display: "block",
                      padding: "16px",
                      borderBottom: "1px solid #b7bbbb",
                      textDecoration: "none",
                      color: "#111",
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 800,
                        marginBottom: "6px",
                        fontSize: "15px",
                      }}
                    >
                      SANews Operational Broadcast #{item}
                    </div>

                    <div
                      style={{
                        fontSize: "13px",
                        color: "#555",
                      }}
                    >
                      Official newsroom publication
                      operations.
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          overflow-x: hidden;
          width: 100%;
        }

        @media (max-width: 900px) {
          .hero-wrapper {
            padding: 24px 18px !important;
          }

          .hero-header {
            align-items: flex-start !important;
          }

          .hero-logo {
            width: 58px !important;
          }

          .hero-title {
            font-size: 34px !important;
            line-height: 1.1 !important;
          }

          .hero-subtitle {
            font-size: 11px !important;
            letter-spacing: 3px !important;
          }

          .hero-desc {
            font-size: 14px !important;
            line-height: 28px !important;
            margin-top: 24px !important;
          }

          .hero-stats {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 24px !important;
            margin-top: 32px !important;
          }

          .founded-box {
            grid-column: span 2;
          }

          .stat-number {
            font-size: 56px !important;
          }

          .stat-label {
            font-size: 12px !important;
            letter-spacing: 2px !important;
          }

          .content-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 600px) {
          .hero-title {
            font-size: 28px !important;
          }

          .hero-logo {
            width: 50px !important;
          }

          .hero-wrapper {
            padding: 22px 14px !important;
          }

          .hero-desc {
            font-size: 13px !important;
            line-height: 25px !important;
          }

          .stat-number {
            font-size: 48px !important;
          }
        }
      `}</style>
    </main>
  );
}