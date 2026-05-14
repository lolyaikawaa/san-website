import Link from "next/link";
import Navbar from "@/components/navbar/Navbar";

const quickBox = {
  display: "block",
  background: "#dcdedd",
  padding: "18px 20px",
  textDecoration: "none",
  color: "#111",
  fontWeight: 700,
  marginBottom: "12px",
  borderLeft: "4px solid #163f79",
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
};

export default function HomePage() {
  return (
    <main
      style={{
        background: "#d7dfdc",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      {/* HERO */}
      <section
        style={{
          width: "100%",
          minHeight: "620px",
          backgroundImage:
            "linear-gradient(rgba(4,10,25,0.70), rgba(4,10,25,0.84)), url('/images/banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderTop: "3px solid #d4a514",
          borderBottom: "3px solid #d4a514",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            maxWidth: "1380px",
            width: "100%",
            margin: "0 auto",
            padding: "70px 24px",
          }}
        >
          <h1
            style={{
              color: "white",
              fontSize: "clamp(52px, 9vw, 120px)",
              lineHeight: "0.9",
              fontWeight: 900,
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            SANews
            <br />
            Portal
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,0.92)",
              fontSize: "clamp(16px, 2vw, 26px)",
              lineHeight: "1.8",
              maxWidth: "850px",
              marginTop: "30px",
              marginBottom: "38px",
            }}
          >
            Delivering professional broadcasts, media coverage,
            journalism services, and newsroom roleplay experiences
            inside Novelty Roleplay.
          </p>

          <div
            style={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
              marginBottom: "60px",
            }}
          >
            <Link
              href="/newsroom"
              style={{
                background: "#d4a514",
                color: "#111",
                padding: "18px 30px",
                textDecoration: "none",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "2px",
                fontSize: "15px",
              }}
            >
              View Newsroom
            </Link>

            <Link
              href="/recruitment"
              style={{
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                padding: "18px 30px",
                textDecoration: "none",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "2px",
                fontSize: "15px",
                background: "rgba(0,0,0,0.15)",
              }}
            >
              Recruitment
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              gap: "60px",
              flexWrap: "wrap",
            }}
          >
            {[
              ["18", "Active Members"],
              ["03", "Media Divisions"],
              ["2026", "Founded"],
            ].map(([number, label], index) => (
              <div key={index}>
                <div
                  style={{
                    color: "white",
                    fontSize: "clamp(56px, 7vw, 96px)",
                    fontWeight: 900,
                    lineHeight: "1",
                  }}
                >
                  {number}
                </div>

                <div
                  style={{
                    color: "white",
                    fontSize: "13px",
                    letterSpacing: "5px",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    marginTop: "10px",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        style={{
          maxWidth: "1380px",
          margin: "24px auto 0",
          padding: "0 16px 60px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "22px",
          }}
          className="home-layout"
        >
          {/* LEFT */}
          <div>
            {/* FEATURED */}
            <div
              style={{
                background: "#ecefed",
                border: "1px solid #bcc3c0",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  background: "#173f7a",
                  padding: "16px 24px",
                  borderBottom: "3px solid #d4a514",
                }}
              >
                <h2
                  style={{
                    color: "white",
                    margin: 0,
                    fontSize: "clamp(24px, 4vw, 42px)",
                    fontWeight: 900,
                    textTransform: "uppercase",
                    lineHeight: "1",
                  }}
                >
                  Featured Coverage
                </h2>
              </div>

              <div style={{ padding: "28px" }}>
                <p
                  style={{
                    color: "#7d7d7d",
                    fontSize: "12px",
                    letterSpacing: "4px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    marginBottom: "14px",
                    lineHeight: "2",
                  }}
                >
                  Internal Newsroom Report
                </p>

                <h3
                  style={{
                    fontSize: "clamp(30px, 5vw, 64px)",
                    lineHeight: "1",
                    margin: "0 0 20px 0",
                    fontWeight: 900,
                    textTransform: "uppercase",
                    color: "#111",
                    wordBreak: "break-word",
                  }}
                >
                  SANews Expands Media Operations Across Novelty
                  Roleplay
                </h3>

                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: "1.9",
                    color: "#2e2e2e",
                    marginBottom: "28px",
                  }}
                >
                  SANews continues strengthening journalism services
                  through professional event coverage, newsroom
                  management, and recruitment expansion programs.
                </p>

                <button
                  style={{
                    background: "#d4a514",
                    border: "none",
                    padding: "14px 22px",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    cursor: "pointer",
                    letterSpacing: "1px",
                  }}
                >
                  Read Full Article
                </button>
              </div>
            </div>

            {/* LATEST */}
            <div
              style={{
                background: "#ecefed",
                border: "1px solid #bcc3c0",
              }}
            >
              <div
                style={{
                  background: "#173f7a",
                  padding: "16px 24px",
                  borderBottom: "3px solid #d4a514",
                }}
              >
                <h2
                  style={{
                    color: "white",
                    margin: 0,
                    fontSize: "clamp(24px, 4vw, 42px)",
                    fontWeight: 900,
                    textTransform: "uppercase",
                  }}
                >
                  Latest Broadcast
                </h2>
              </div>

              <div style={{ padding: "20px" }}>
                {[
                  "SANews recruitment batch officially opened.",
                  "Weekly staff evaluation scheduled Saturday.",
                  "Broadcast coverage service now available.",
                  "Press division begins internal restructuring.",
                ].map((item, index) => (
                  <div
                    key={index}
                    style={{
                      background: "#dcdedd",
                      border: "1px solid #bcc3c0",
                      padding: "18px",
                      marginBottom: "12px",
                      display: "flex",
                      alignItems: "center",
                      gap: "18px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: 900,
                        color: "#173f7a",
                        minWidth: "52px",
                      }}
                    >
                      0{index + 1}
                    </div>

                    <div>
                      <div
                        style={{
                          fontSize: "11px",
                          letterSpacing: "2px",
                          textTransform: "uppercase",
                          color: "#7d7d7d",
                          fontWeight: 700,
                          marginBottom: "4px",
                        }}
                      >
                        Internal News
                      </div>

                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: "17px",
                          color: "#111",
                          lineHeight: "1.5",
                        }}
                      >
                        {item}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            {/* QUICK ACCESS */}
            <div
              style={{
                background: "#ecefed",
                border: "1px solid #bcc3c0",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  background: "#173f7a",
                  padding: "16px 20px",
                  borderBottom: "3px solid #d4a514",
                }}
              >
                <h3
                  style={{
                    color: "white",
                    margin: 0,
                    fontSize: "18px",
                    letterSpacing: "4px",
                    textTransform: "uppercase",
                    fontWeight: 800,
                  }}
                >
                  Quick Access
                </h3>
              </div>

              <div style={{ padding: "16px" }}>
                <Link href="/about" style={quickBox}>
                  About SANews
                </Link>

                <Link href="/structure" style={quickBox}>
                  Organization Structure
                </Link>

                <Link href="/rules" style={quickBox}>
                  Citizen & SANews Rules
                </Link>

                <Link href="/services" style={quickBox}>
                  Official Services
                </Link>
              </div>
            </div>

            {/* OFFICIAL LINKS */}
            <div
              style={{
                background: "#ecefed",
                border: "1px solid #bcc3c0",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  background: "#173f7a",
                  padding: "16px 20px",
                  borderBottom: "3px solid #d4a514",
                }}
              >
                <h3
                  style={{
                    color: "white",
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 900,
                    textTransform: "uppercase",
                  }}
                >
                  Official Links
                </h3>
              </div>

              <div style={{ padding: "16px" }}>
                {[
                  [
                    "SANews Official Discord",
                    "https://bit.ly/sanewsnvrp",
                  ],
                  [
                    "Novelty Official Discord",
                    "https://bit.ly/noveltyrp",
                  ],
                  ["Novelty Server IP", "104.234.180.208:7001"],
                ].map(([title, link], index) => (
                  <div
                    key={index}
                    style={{
                      background: "#dcdedd",
                      padding: "16px",
                      borderLeft: "3px solid #d4a514",
                      marginBottom: "12px",
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 900,
                        textTransform: "uppercase",
                        marginBottom: "8px",
                        fontSize: "15px",
                      }}
                    >
                      {title}
                    </div>

                    <div
                      style={{
                        color: "#173f7a",
                        wordBreak: "break-word",
                        fontSize: "14px",
                      }}
                    >
                      {link}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .home-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}