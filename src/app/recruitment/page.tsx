import Navbar from "@/components/navbar/Navbar";

const requirements = [
  "Minimum age requirement is 18 years old.",
  "Must have a working microphone for communication.",
  "Able to behave professionally inside SANews operations.",
  "Active and capable of maintaining good attendance.",
  "Must understand basic roleplay and newsroom conduct.",
  "No serious faction blacklist or toxic behavior history.",
  "Able to follow commands from supervisors and directors.",
];

export default function RecruitmentPage() {
  return (
    <main
      style={{
        background: "#cfd6d2",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      {/* BANNER */}
<section
  style={{
    width: "100%",
    minHeight: "340px",
    backgroundImage:
      "linear-gradient(rgba(8,12,24,0.62), rgba(8,12,24,0.72)), url('/images/banner.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderTop: "4px solid #c69b2d",
    borderBottom: "4px solid #c69b2d",
    display: "flex",
    alignItems: "center",
  }}
>
  <div
    style={{
      width: "100%",
      maxWidth: "1500px",
      margin: "0 auto",
      padding: "50px 36px",
    }}
  >
    <div
      style={{
        color: "#d7b04a",
        textTransform: "uppercase",
        letterSpacing: "7px",
        fontSize: "clamp(11px, 1vw, 14px)",
        fontWeight: 700,
        marginBottom: "18px",
      }}
    >
      Official Personnel Archive
    </div>

    <h1
      style={{
        margin: 0,
        color: "white",
        fontSize: "clamp(42px, 6vw, 100px)",
        lineHeight: "0.92",
        textTransform: "uppercase",
        fontWeight: 900,
        textShadow: "4px 4px 0 rgba(0,0,0,0.25)",
        wordBreak: "break-word",
      }}
    >
      Recruitment
    </h1>

    <div
      style={{
        width: "140px",
        height: "6px",
        background: "#c69b2d",
        marginTop: "24px",
      }}
    />
  </div>
</section>

      {/* CONTENT */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "24px auto 0",
          padding: "0 16px 60px",
        }}
      >
        <div
          style={{
            background: "#e2e5e2",
            border: "1px solid #aab2ae",
          }}
        >
          {/* HEADER */}
          <div
            style={{
              background: "#173f7a",
              borderBottom: "4px solid #c69b2d",
              padding: "18px 22px",
            }}
          >
            <h2
              style={{
                margin: 0,
                color: "white",
                textTransform: "uppercase",
                fontSize: "clamp(24px, 5vw, 42px)",
                fontWeight: 900,
                letterSpacing: "1px",
                lineHeight: "1",
              }}
            >
              Recruitment Requirements
            </h2>
          </div>

          {/* BODY */}
          <div
            style={{
              padding: "22px",
            }}
          >
            <div
              style={{
                background: "#d7dcda",
                border: "1px solid #b3bbb7",
                padding: "18px",
                marginBottom: "18px",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#222",
                  lineHeight: "1.9",
                  fontSize: "15px",
                }}
              >
                SANews is officially opening recruitment for citizens
                interested in journalism operations, media coverage,
                broadcasting, newsroom reporting, and official public
                communication services inside Novelty Roleplay.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gap: "12px",
              }}
            >
              {requirements.map((item, index) => (
                <div
                  key={index}
                  style={{
                    background: "#d7dcda",
                    border: "1px solid #b3bbb7",
                    padding: "18px",
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      color: "#173f7a",
                      fontWeight: 900,
                      fontSize: "20px",
                      minWidth: "28px",
                    }}
                  >
                    0{index + 1}
                  </div>

                  <div
                    style={{
                      color: "#111",
                      lineHeight: "1.8",
                      fontSize: "14px",
                      textTransform: "uppercase",
                      letterSpacing: "0.6px",
                      fontWeight: 700,
                    }}
                  >
                    {item}
                  </div>
                </div>
              ))}
            </div>

            {/* APPLY SECTION */}
            <div
              style={{
                marginTop: "22px",
                background: "#d7dcda",
                border: "1px solid #b3bbb7",
                padding: "22px",
              }}
            >
              <div
                style={{
                  color: "#173f7a",
                  textTransform: "uppercase",
                  letterSpacing: "4px",
                  fontSize: "12px",
                  fontWeight: 900,
                  marginBottom: "10px",
                }}
              >
                Official SANews Recruitment Access
              </div>

              <p
                style={{
                  marginTop: 0,
                  marginBottom: "20px",
                  color: "#222",
                  lineHeight: "1.9",
                  fontSize: "15px",
                }}
              >
                Candidates who meet all official requirements may
                continue the application process through the official
                SANews Discord server recruitment channel.
              </p>

              <a
                href="https://discord.gg/sanews"
                target="_blank"
                style={{
                  display: "inline-block",
                  background: "#c69b2d",
                  color: "#111",
                  textDecoration: "none",
                  padding: "16px 28px",
                  textTransform: "uppercase",
                  fontWeight: 900,
                  letterSpacing: "2px",
                  border: "2px solid #8a6b1b",
                  fontSize: "14px",
                }}
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}