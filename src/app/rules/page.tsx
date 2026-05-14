import Navbar from "@/components/navbar/Navbar";
import "./rules.css";

const citizenRules = [
  {
    title: "Respect Media Operations",
    text:
      "All civilians are required to respect active SANews coverage areas during interviews, live broadcasts, public reporting activities, and official press operations.",
  },
  {
    title: "No Interference During Broadcast",
    text:
      "Citizens may not intentionally obstruct camera angles, stand inside restricted filming zones, interrupt interviews, or disturb ongoing media coverage operations.",
  },
  {
    title: "False Information Prohibited",
    text:
      "Providing misleading statements, fabricated reports, or intentionally false public information to SANews personnel may result in administrative action or blacklisting.",
  },
  {
    title: "Maintain Public Conduct",
    text:
      "Aggressive behavior, harassment, threats, or disruptive conduct directed toward SANews staff members during operations is strictly prohibited.",
  },
  {
    title: "Interview Consent",
    text:
      "Citizens retain the right to decline interviews or media appearances. However, once voluntary participation is given, individuals are expected to cooperate professionally.",
  },
];

const sanewsRules = [
  {
    title: "Professional Conduct",
    text:
      "All SANews personnel are expected to maintain professional conduct during operations, internal communication, public appearances, and official media activities.",
  },
  {
    title: "Neutral Journalism Policy",
    text:
      "SANews staff members must remain neutral during reporting and are prohibited from spreading biased narratives, political propaganda, or personal conflicts through media platforms.",
  },
  {
    title: "Confidential Information",
    text:
      "Internal documents, unpublished investigations, operational discussions, and confidential organization matters may not be leaked or distributed without authorization.",
  },
  {
    title: "Operational Attendance",
    text:
      "Staff members are expected to participate actively in newsroom duties, public coverage operations, internal meetings, and scheduled media events.",
  },
  {
    title: "Abuse of Authority",
    text:
      "SANews personnel may not abuse newsroom authority, manipulate media narratives for personal benefit, or misuse official access privileges.",
  },
  {
    title: "Uniform & Identity",
    text:
      "All personnel are required to maintain official identification standards, newsroom presentation quality, and organizational professionalism while on duty.",
  },
];

function RuleCard({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rule-card">
      <div className="rule-number">
        {number}
      </div>

      <div className="rule-content">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default function RulesPage() {
  return (
    <main className="rules-page">
      <Navbar />

      {/* HERO */}
      <section className="rules-hero">
        <div className="rules-hero-content">
          <p className="rules-subtitle">
            OFFICIAL REGULATION ARCHIVE
          </p>

          <h1 className="rules-title">
            SANews Rules
          </h1>

          <div className="rules-line" />
        </div>
      </section>

      {/* CONTENT */}
      <div className="rules-container">
        {/* INTRO */}
        <section className="rules-intro">
          <div className="intro-top">
            OFFICIAL ORGANIZATIONAL REGULATIONS
          </div>

          <div className="intro-body">
            The following regulations establish official operational
            standards for SANews personnel and public civilian
            interaction. All individuals engaging with SANews media
            operations are expected to understand and comply with the
            following guidelines and newsroom protocols.
          </div>
        </section>

        {/* GRID */}
        <div className="rules-grid">
          {/* LEFT */}
          <section className="rules-section">
            <div className="section-header">
              CITIZEN RULES
            </div>

            <div className="section-content">
              {citizenRules.map((rule, index) => (
                <RuleCard
                  key={index}
                  number={`0${index + 1}`}
                  title={rule.title}
                  text={rule.text}
                />
              ))}
            </div>
          </section>

          {/* RIGHT */}
          <section className="rules-section">
            <div className="section-header">
              SANEWS RULES
            </div>

            <div className="section-content">
              {sanewsRules.map((rule, index) => (
                <RuleCard
                  key={index}
                  number={`0${index + 1}`}
                  title={rule.title}
                  text={rule.text}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}