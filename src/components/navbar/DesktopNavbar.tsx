const navItems = [
  "Home",
  "Newsletter",
  "Services",
  "Recruitment",
  "Structure",
];

export default function DesktopNavbar() {
  return (
    <header
      className="
        hidden
        lg:flex
        h-24
        bg-[#0d2b52]
        border-b-[5px]
        border-[#d4a63a]
        text-white
        shadow-2xl
      "
    >

      <div
        className="
          w-[340px]
          border-r
          border-white/10
          px-8
          flex
          flex-col
          justify-center
        "
      >

        <h1
          className="
            logo-text
            text-6xl
            tracking-wide
            leading-none
          "
        >
          SANews
        </h1>

        <p
          className="
            text-[11px]
            tracking-[5px]
            text-[#d4a63a]
            mt-1
            uppercase
          "
        >
          Novelty Roleplay
        </p>

      </div>

      <nav className="flex flex-1">

        {navItems.map((item) => (
          <a
            key={item}
            href="#"
            className="
              flex-1
              flex
              items-center
              justify-center
              uppercase
              tracking-[2px]
              text-sm
              border-r
              border-white/10
              hover:bg-[#133867]
              transition
            "
          >
            {item}
          </a>
        ))}

      </nav>

    </header>
  );
}