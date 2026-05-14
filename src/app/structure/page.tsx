import Navbar from "@/components/navbar/Navbar";
import "./structure.css";

const highCommand = [
  ["Commissioner", "Ailaa Redfield"],
  ["Vice Commissioner", "Marchie Hogwarts"],
  ["Assistant Commissioner", "Rubyccino Stellar"],
  ["CEO", "Mako Navarro"],
  ["Vice CEO", "Keizaki Glenharts"],
  ["Public Affairs Director", "Ethan Caldwell"],
  ["Media Operations Director", "Gabe Hawthorne"],
];

const supervisors = [
  ["Lead Supervisor", "Caelyn Delouvre"],
  ["Assistant Supervisor", "Aletha Navarro"],
  ["General Supervisor", "Vinz Elliason, Jefferson Ethereal"],
];

const operations = [
  ["Senior Staff", "N/A"],
  ["Junior Staff", "Gin Gehenna"],
  ["Internship Staff", "Nathaniel Hathaway, Michie Delouvre"],
  ["Academy Staff", "Riji Cassanova, Elaine Celestia"],
];

const divisions = [
  "Human Resource Division",
  "Public Affairs Division",
  "Editorial Division",
];

function StructureSection({
  title,
  data,
}: {
  title: string;
  data: string[][];
}) {
  return (
    <section className="structure-section">
      <div className="section-top">
        <span>{title}</span>
      </div>

      <div className="structure-list">
        {data.map(([role, name]) => (
          <div className="structure-row" key={role}>
            <div className="role">{role}</div>
            <div className="name">{name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function StructurePage() {
  return (
    <main className="structure-page">
      <Navbar />

      <section className="structure-hero">
        <div className="structure-hero-content">
          <p className="hero-subtitle">
            OFFICIAL PERSONNEL ARCHIVE
          </p>

          <h1 className="hero-title">
            SANEWS STRUCTURE
          </h1>

          <div className="hero-line" />
        </div>
      </section>

      <div className="structure-container">
        <StructureSection
          title="HIGH COMMAND TEAM"
          data={highCommand}
        />

        <StructureSection
          title="SUPERVISOR TEAM"
          data={supervisors}
        />

        <StructureSection
          title="OPERATIONAL TEAM"
          data={operations}
        />

        <section className="structure-section">
          <div className="section-top">
            <span>DIVISIONS</span>
          </div>

          <div className="division-grid">
            {divisions.map((division) => (
              <div
                className="division-card"
                key={division}
              >
                {division}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}