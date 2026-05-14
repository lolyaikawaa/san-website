import Navbar from "@/components/navbar/Navbar";
import { supabase } from "@/lib/supabase";

export default async function NewsletterDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { data } = await supabase
    .from("newsletters")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (!data) {
    return (
      <main
        style={{
          background: "#d7dfdc",
          minHeight: "100vh",
          padding: "80px 20px",
        }}
      >
        <Navbar />

        <div
          style={{
            maxWidth: "900px",
            margin: "40px auto",
            background: "#ecefed",
            border: "1px solid #bcc3c0",
            padding: "60px",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: "52px",
              marginBottom: "16px",
              textTransform: "uppercase",
            }}
          >
            Newsletter Not Found
          </h1>

          <p
            style={{
              color: "#555",
              fontSize: "18px",
            }}
          >
            slug nya ngaco atau artikelnya belum ada.
          </p>
        </div>
      </main>
    );
  }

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
          minHeight: "320px",
          backgroundImage: `linear-gradient(rgba(4,10,25,0.72), rgba(4,10,25,0.82)), url(${data.cover_image})`,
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
            maxWidth: "1400px",
            margin: "0 auto",
            width: "100%",
            padding: "50px 22px",
          }}
        >
          <p
            style={{
              color: "#d4a514",
              letterSpacing: "7px",
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: "16px",
              fontSize: "13px",
            }}
          >
            {data.category}
          </p>

          <h1
            style={{
              color: "white",
              fontSize: "clamp(42px,7vw,90px)",
              fontWeight: 900,
              lineHeight: "0.95",
              margin: 0,
              textTransform: "uppercase",
              maxWidth: "1000px",
            }}
          >
            {data.title}
          </h1>

          <div
            style={{
              width: "130px",
              height: "5px",
              background: "#d4a514",
              marginTop: "24px",
            }}
          />
        </div>
      </section>

      {/* CONTENT */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "40px 20px 80px",
        }}
      >
        <div
          style={{
            background: "#ecefed",
            border: "1px solid #bcc3c0",
            padding: "34px",
          }}
        >
          <div
            style={{
              marginBottom: "28px",
              color: "#555",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "2px",
              fontSize: "13px",
            }}
          >
            Written by {data.author}
          </div>

          <div
            style={{
              fontSize: "20px",
              lineHeight: "2",
              color: "#111",
              whiteSpace: "pre-line",
            }}
          >
            {data.content}
          </div>
        </div>
      </section>
    </main>
  );
}