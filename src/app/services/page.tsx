import Navbar from "@/components/navbar/Navbar";

const services = [
  {
    title: "Broadcast Advertisements",
    desc: "Official public broadcast advertisements delivered directly through SANews broadcasting operations across Los Santos media channels.",
    time: "10-30 Minutes",
    status: "Official SANews Service",
  },
  {
    title: "Paid Promotion Advertisements",
    desc: "Commercial promotion services including business advertisements, public promotion campaigns, and sponsored media publication.",
    time: "15-45 Minutes",
    status: "Official SANews Service",
  },
  {
    title: "Live Event Coverage",
    desc: "On-location reporting and live media coverage for government events, public activities, press conferences, and community operations.",
    time: "Scheduled Service",
    status: "Field Broadcast Division",
  },
  {
    title: "Press Conference Publication",
    desc: "Official newsroom publication service for interviews, government statements, and organizational announcements.",
    time: "20-60 Minutes",
    status: "Editorial Division",
  },
  {
    title: "Emergency Broadcast Service",
    desc: "Emergency information publication and urgent city-wide broadcast announcements coordinated with authorized departments.",
    time: "Priority Response",
    status: "Operational Broadcast Unit",
  },
];

export default function ServicesPage() {
  return (
    <main
      style={{
        background: "#d9dfdc",
        minHeight: "100vh",
        paddingBottom: "60px",
      }}
    >
      <Navbar />

      <div
        style={{
          maxWidth: "1450px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        {/* BANNER */}
        <section
          style={{
            position: "relative",
            height: "280px",
            overflow: "hidden",
            borderTop: "4px solid #d4a017",
            borderBottom: "4px solid #d4a017",
            backgroundImage: "url('/images/banner.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(7,16,32,0.82), rgba(7,16,32,0.55))",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
              height: "100%",
              display: "flex",
              alignItems: "center",
              padding: "40px",
            }}
          >
            <div>
              <div
                style={{
                  color: "#d4a017",
                  fontSize: "13px",
                  letterSpacing: "6px",
                  fontWeight: 700,
                  marginBottom: "18px",
                  textTransform: "uppercase",
                }}
              >
                Official Media Network Services
              </div>

              <h1
                style={{
                  color: "#ffffff",
                  fontSize: "clamp(52px, 7vw, 88px)",
                  fontWeight: 900,
                  lineHeight: 0.9,
                  margin: 0,
                  textTransform: "uppercase",
                }}
              >
                SANews
                <br />
                Services
              </h1>

              <div
                style={{
                  width: "130px",
                  height: "5px",
                  background: "#d4a017",
                  marginTop: "24px",
                }}
              />
            </div>
          </div>
        </section>

        {/* SERVICE PANEL */}
        <section
          style={{
            marginTop: "24px",
            border: "1px solid #b7bebb",
            background: "#eceeed",
          }}
        >
          {/* HEADER */}
          <div
            style={{
              background: "#163f79",
              color: "#ffffff",
              padding: "24px 30px",
              borderBottom: "3px solid #d4a017",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: "38px",
                fontWeight: 900,
                textTransform: "uppercase",
              }}
            >
              Available Services
            </h2>
          </div>

          {/* SERVICES */}
          <div style={{ padding: "18px" }}>
            {services.map((service, index) => (
              <div
                key={index}
                style={{
                  background: "#f5f5f5",
                  border: "1px solid #c7c7c7",
                  marginBottom: "18px",
                }}
              >
                {/* TOP */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "15px",
                    padding: "20px 24px",
                    borderBottom: "1px solid #d5d5d5",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "31px",
                        fontWeight: 900,
                        color: "#12315f",
                        lineHeight: 1,
                        textTransform: "uppercase",
                      }}
                    >
                      {service.title}
                    </div>
                  </div>

                  <div
                    style={{
                      background: "#b7c98f",
                      color: "#4d5e27",
                      padding: "8px 16px",
                      fontSize: "13px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                      border: "1px solid #97aa70",
                    }}
                  >
                    Available
                  </div>
                </div>

                {/* BODY */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 260px",
                  }}
                  className="serviceGrid"
                >
                  <div
                    style={{
                      padding: "24px",
                      color: "#2a2a2a",
                      fontSize: "17px",
                      lineHeight: 1.8,
                      borderRight: "1px solid #d9d9d9",
                    }}
                  >
                    {service.desc}
                  </div>

                  <div
                    style={{
                      background: "#efefef",
                    }}
                  >
                    <div
                      style={{
                        padding: "20px",
                        borderBottom: "1px solid #d5d5d5",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "11px",
                          fontWeight: 800,
                          letterSpacing: "2px",
                          color: "#8a6c21",
                          textTransform: "uppercase",
                          marginBottom: "8px",
                        }}
                      >
                        Processing Time
                      </div>

                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: 800,
                          color: "#173e74",
                        }}
                      >
                        {service.time}
                      </div>
                    </div>

                    <div style={{ padding: "20px" }}>
                      <div
                        style={{
                          fontSize: "11px",
                          fontWeight: 800,
                          letterSpacing: "2px",
                          color: "#8a6c21",
                          textTransform: "uppercase",
                          marginBottom: "8px",
                        }}
                      >
                        Service Status
                      </div>

                      <div
                        style={{
                          fontSize: "18px",
                          fontWeight: 800,
                          color: "#111111",
                          lineHeight: 1.4,
                        }}
                      >
                        {service.status}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .serviceGrid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 54px !important;
          }
        }

        @media (max-width: 500px) {
          h1 {
            font-size: 42px !important;
          }
        }
      `}</style>
    </main>
  );
}