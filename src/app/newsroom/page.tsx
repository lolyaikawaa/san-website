"use client";

import Navbar from "@/components/navbar/Navbar";
import Link from "next/link";

export default function NewsroomPage() {
  return (
    <main
      style={{
        background: "#cfd4d1",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      <Navbar />

      {/* HEADER */}
      <section
        style={{
          padding: "12px",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(to right, #001b49, #123d82)",
            border: "1px solid #7e8583",
            borderBottom: "5px solid #d9a628",
          }}
        >
          <div
            className="newsroom-header"
            style={{
              padding: "34px 40px",
            }}
          >
            <div
              style={{
                color: "#d9a628",
                fontWeight: 800,
                letterSpacing: "5px",
                fontSize: "12px",
                marginBottom: "16px",
              }}
            >
              SAN ANDREAS OFFICIAL MEDIA NETWORK
            </div>

            <h1
              style={{
                margin: 0,
                color: "white",
                fontSize: "56px",
                fontWeight: 900,
                lineHeight: 1,
                textTransform: "uppercase",
              }}
            >
              Newsroom Broadcast
            </h1>

            <p
              style={{
                color: "white",
                marginTop: "26px",
                maxWidth: "900px",
                lineHeight: "34px",
                fontSize: "16px",
              }}
            >
              Official SANews publication archive,
              journalism broadcasts, public announcements,
              and state media coverage.
            </p>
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
          className="news-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr .7fr",
            gap: "18px",
          }}
        >
          {/* LEFT */}
          <div>
            {[1, 2, 3, 4, 5].map((item) => (
              <Link
                key={item}
                href={`/newsroom/post-${item}`}
                style={{
                  display: "block",
                  textDecoration: "none",
                  color: "#111",
                  marginBottom: "18px",
                  border: "1px solid #979e9b",
                  background: "#d9dddd",
                }}
              >
                <div
                  style={{
                    background:
                      "linear-gradient(to right, #001b49, #123d82)",
                    color: "white",
                    padding: "14px 18px",
                    borderBottom:
                      "4px solid #d9a628",
                    fontWeight: 900,
                    fontSize: "16px",
                  }}
                >
                  OFFICIAL PUBLICATION #{item}
                </div>

                <div
                  style={{
                    padding: "18px",
                  }}
                >
                  <div
                    style={{
                      fontWeight: 900,
                      fontSize: "28px",
                      marginBottom: "14px",
                      textTransform: "uppercase",
                    }}
                  >
                    SANews Operational Broadcast
                  </div>

                  <div
                    style={{
                      fontSize: "14px",
                      lineHeight: "30px",
                      color: "#333",
                    }}
                  >
                    Official newsroom publication
                    regarding SANews internal operations,
                    state media activity, and public
                    journalism coverage.
                  </div>

                  <div
                    style={{
                      marginTop: "18px",
                      color: "#666",
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "2px",
                    }}
                  >
                    PUBLICATION DIVISION
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* RIGHT */}
          <div>
            {/* STATUS */}
            <div
              style={{
                border: "1px solid #979e9b",
                background: "#d9dddd",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  background:
                    "linear-gradient(to right, #001b49, #123d82)",
                  color: "white",
                  padding: "14px 18px",
                  borderBottom: "4px solid #d9a628",
                  fontWeight: 900,
                  fontSize: "16px",
                }}
              >
                NETWORK STATUS
              </div>

              <div
                style={{
                  padding: "18px",
                }}
              >
                <div
                  style={{
                    color: "green",
                    fontWeight: 900,
                    fontSize: "14px",
                  }}
                >
                  ● ONLINE
                </div>

                <div
                  style={{
                    marginTop: "16px",
                    lineHeight: "28px",
                    fontSize: "14px",
                  }}
                >
                  SANews newsroom publication system is
                  currently operational.
                </div>
              </div>
            </div>

            {/* CATEGORY */}
            <div
              style={{
                border: "1px solid #979e9b",
                background: "#d9dddd",
              }}
            >
              <div
                style={{
                  background:
                    "linear-gradient(to right, #001b49, #123d82)",
                  color: "white",
                  padding: "14px 18px",
                  borderBottom: "4px solid #d9a628",
                  fontWeight: 900,
                  fontSize: "16px",
                }}
              >
                BROADCAST CATEGORY
              </div>

              <div
                style={{
                  padding: "18px",
                }}
              >
                {[
                  "PUBLICATION",
                  "INTERVIEW",
                  "EVENT COVERAGE",
                  "STATE NEWS",
                ].map((cat) => (
                  <div
                    key={cat}
                    style={{
                      padding: "12px 0",
                      borderBottom:
                        "1px solid #b8bcbc",
                      fontWeight: 700,
                      fontSize: "14px",
                    }}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style global>{`
        @media (max-width: 900px) {
          .news-grid {
            grid-template-columns: 1fr !important;
          }

          .newsroom-header {
            padding: 24px 18px !important;
          }

          h1 {
            font-size: 34px !important;
          }
        }
      `}</style>
    </main>
  );
}