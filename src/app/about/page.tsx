import Image from "next/image";
import Navbar from "@/components/navbar/Navbar";

export default function AboutPage() {
  return (
    <main
      style={{
        background: "#d9dfdc",
        minHeight: "100vh",
        paddingBottom: "60px",
      }}
    >
      <Navbar />

      {/* BANNER */}
      <section
        style={{
          position: "relative",
          height: "260px",
          overflow: "hidden",
          borderBottom: "4px solid #d2a321",
        }}
      >
        <Image
          src="/images/banner.jpg"
          alt="Banner"
          fill
          priority
          style={{
            objectFit: "cover",
          }}
        />

        {/* DARK OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(0,0,0,0.82), rgba(0,0,0,0.45))",
          }}
        />

        {/* TITLE */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "1500px",
            margin: "0 auto",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 40px",
          }}
        >
          <div
            style={{
              color: "#d2a321",
              fontSize: "13px",
              fontWeight: 800,
              letterSpacing: "4px",
              marginBottom: "14px",
              textTransform: "uppercase",
            }}
          >
            Official Media Network Archive
          </div>

          <h1
            style={{
              color: "white",
              fontSize: "clamp(42px, 7vw, 78px)",
              fontWeight: 900,
              margin: 0,
              lineHeight: "0.95",
              textTransform: "uppercase",
            }}
          >
            About SANews
          </h1>

          <div
            style={{
              marginTop: "18px",
              width: "120px",
              height: "4px",
              background: "#d2a321",
            }}
          />
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div
        style={{
          maxWidth: "1500px",
          margin: "30px auto 0",
          padding: "0 20px",
        }}
      >
        <div className="about-grid">
          {/* LEFT */}
          <div
            style={{
              background: "#f1f1f1",
              border: "3px solid #123b73",
            }}
          >
            <div
              style={{
                background: "#123b73",
                color: "white",
                padding: "18px 24px",
                borderBottom: "4px solid #d2a321",
                fontSize: "32px",
                fontWeight: 900,
                textTransform: "uppercase",
              }}
            >
              Agency Overview
            </div>

            <div
              style={{
                padding: "35px",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 900,
                  letterSpacing: "3px",
                  color: "#777",
                  marginBottom: "18px",
                  textTransform: "uppercase",
                }}
              >
                Internal Organization Profile
              </div>

              <p
                style={{
                  fontSize: "20px",
                  lineHeight: "1.9",
                  color: "#111",
                  marginTop: 0,
                }}
              >
                SANews is a professional journalism and broadcast
                organization operating inside the Novelty Roleplay
                network. The agency focuses on public media coverage,
                live broadcasting, internal reporting, and official
                event publication.
              </p>

              <p
                style={{
                  fontSize: "17px",
                  lineHeight: "1.9",
                  color: "#222",
                }}
              >
                The organization was established to deliver structured
                media operations inspired by classic American newsroom
                agencies and government broadcast networks.
              </p>

              {/* INFO BOXES */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(220px,1fr))",
                  gap: "18px",
                  marginTop: "35px",
                }}
              >
                {[
                  ["FOUNDED", "2026"],
                  ["DIVISIONS", "3 ACTIVE"],
                  ["STATUS", "OPERATIONAL"],
                  ["NETWORK", "NOVELTY RP"],
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#e3e3e3",
                      borderLeft: "6px solid #123b73",
                      padding: "18px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        letterSpacing: "2px",
                        color: "#666",
                        fontWeight: 800,
                        marginBottom: "10px",
                      }}
                    >
                      {item[0]}
                    </div>

                    <div
                      style={{
                        fontSize: "30px",
                        fontWeight: 900,
                        color: "#111",
                      }}
                    >
                      {item[1]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            {/* NOTICE */}
            <div
              style={{
                background: "#123b73",
                color: "white",
                borderBottom: "4px solid #d2a321",
              }}
            >
              <div
                style={{
                  padding: "18px 22px",
                  fontWeight: 900,
                  fontSize: "26px",
                  textTransform: "uppercase",
                }}
              >
                Official Notice
              </div>

              <div
                style={{
                  padding: "0 22px 22px",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                SANews personnel are expected to maintain professional
                newsroom conduct during all operations and public
                coverage activities.
              </div>
            </div>

            {/* IMAGE CARD */}
            <div
              style={{
                background: "#f1f1f1",
                border: "3px solid #123b73",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: "240px",
                }}
              >
                <Image
                  src="/images/banner.jpg"
                  alt="SANews"
                  fill
                  style={{
                    objectFit: "cover",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    left: "20px",
                    bottom: "18px",
                    color: "white",
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      letterSpacing: "2px",
                      color: "#d2a321",
                      fontWeight: 800,
                      marginBottom: "8px",
                    }}
                  >
                    MEDIA COVERAGE UNIT
                  </div>

                  <div
                    style={{
                      fontSize: "28px",
                      fontWeight: 900,
                    }}
                  >
                    SANews Broadcast Division
                  </div>
                </div>
              </div>
            </div>

            {/* QUICK DATA */}
            <div
              style={{
                background: "#f1f1f1",
                border: "3px solid #123b73",
              }}
            >
              <div
                style={{
                  background: "#123b73",
                  color: "white",
                  padding: "14px 18px",
                  fontWeight: 900,
                  fontSize: "22px",
                  borderBottom: "4px solid #d2a321",
                }}
              >
                Network Status
              </div>

              <div
                style={{
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {[
                  "Public Broadcast Operations",
                  "Internal Journalism Reports",
                  "Live Event Coverage",
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#dfdfdf",
                      padding: "16px",
                      fontWeight: 700,
                      borderLeft: "5px solid #123b73",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
