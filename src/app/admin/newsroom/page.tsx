"use client";

import { useState } from "react";
import Navbar from "@/components/navbar/Navbar";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [thumbnail, setThumbnail] = useState<File | null>(
    null
  );

  async function handlePublish() {
    let imageUrl = "";

    /* UPLOAD IMAGE */
    if (thumbnail) {
      const fileName = `${Date.now()}-${thumbnail.name}`;

      const { error: uploadError } =
        await supabase.storage
          .from("newsroom")
          .upload(fileName, thumbnail);

      if (uploadError) {
        alert(uploadError.message);
        return;
      }

      const { data } = supabase.storage
        .from("newsroom")
        .getPublicUrl(fileName);

      imageUrl = data.publicUrl;
    }

    /* INSERT */
    const { error } = await supabase
      .from("newsroom")
      .insert({
        title,
        slug,
        category,
        author,
        description,
        content,
        thumbnail: imageUrl,
      });

    if (error) {
      alert(error.message);
      return;
    }

    alert("NEWSLETTER PUBLISHED");

    setTitle("");
    setSlug("");
    setCategory("");
    setAuthor("");
    setDescription("");
    setContent("");
  }

  return (
    <main
      style={{
        background: "#cfd6d3",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      {/* HERO */}
      <section
        style={{
          background:
            "linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.8)), url('/images/banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderBottom: "5px solid #d4a62a",
        }}
      >
        <div
          style={{
            maxWidth: "1700px",
            margin: "0 auto",
            padding: "100px 24px",
          }}
        >
          <p
            style={{
              color: "#d4a62a",
              letterSpacing: "5px",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            INTERNAL MANAGEMENT SYSTEM
          </p>

          <h1
            style={{
              color: "white",
              fontSize: "84px",
              lineHeight: 1,
              fontWeight: 900,
              margin: 0,
            }}
          >
            SANEWS
            <br />
            DASHBOARD
          </h1>
        </div>
      </section>

      {/* CONTENT */}
      <section
        style={{
          maxWidth: "1700px",
          margin: "0 auto",
          padding: "40px 24px 80px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "320px 1fr",
            gap: "24px",
          }}
        >
          {/* SIDEBAR */}
          <div
            style={{
              background: "#e7ece9",
              border: "1px solid rgba(0,0,0,.12)",
              height: "fit-content",
            }}
          >
            <div
              style={{
                background: "#08285c",
                padding: "18px 22px",
                borderBottom: "4px solid #d4a62a",
              }}
            >
              <h2
                style={{
                  color: "white",
                  margin: 0,
                  fontSize: "24px",
                  fontWeight: 900,
                }}
              >
                CONTROL PANEL
              </h2>
            </div>

            <div
              style={{
                padding: "18px",
              }}
            >
              {[
                "Publish Article",
                "Manage Newsroom",
                "Broadcast Queue",
                "Internal Reports",
                "Staff Activity",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    background: "#d9dddb",
                    padding: "16px",
                    marginBottom: "12px",
                    borderLeft:
                      "4px solid #d4a62a",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    fontSize: "14px",
                    color: "#08285c",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* FORM */}
          <div
            style={{
              background: "#eef2f0",
              border: "1px solid rgba(0,0,0,.12)",
            }}
          >
            {/* HEADER */}
            <div
              style={{
                background:
                  "linear-gradient(90deg,#00142d,#0a3473)",
                padding: "22px 28px",
                borderBottom:
                  "4px solid #d4a62a",
              }}
            >
              <h2
                style={{
                  color: "white",
                  margin: 0,
                  fontSize: "38px",
                  fontWeight: 900,
                }}
              >
                NEWSROOM PUBLICATION
              </h2>
            </div>

            {/* BODY */}
            <div
              style={{
                padding: "32px",
              }}
            >
              {/* TITLE */}
              <div style={{ marginBottom: "22px" }}>
                <label style={label}>
                  Article Title
                </label>

                <input
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  style={input}
                  placeholder="City Hall Broadcast Report"
                />
              </div>

              {/* SLUG */}
              <div style={{ marginBottom: "22px" }}>
                <label style={label}>
                  Article Slug
                </label>

                <input
                  value={slug}
                  onChange={(e) =>
                    setSlug(e.target.value)
                  }
                  style={input}
                  placeholder="city-hall-broadcast-report"
                />
              </div>

              {/* CATEGORY */}
              <div style={{ marginBottom: "22px" }}>
                <label style={label}>
                  Category
                </label>

                <input
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  style={input}
                  placeholder="Government"
                />
              </div>

              {/* AUTHOR */}
              <div style={{ marginBottom: "22px" }}>
                <label style={label}>
                  Author
                </label>

                <input
                  value={author}
                  onChange={(e) =>
                    setAuthor(e.target.value)
                  }
                  style={input}
                  placeholder="Written by SANews Staff"
                />
              </div>

              {/* DESCRIPTION */}
              <div style={{ marginBottom: "22px" }}>
                <label style={label}>
                  Short Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  style={{
                    ...input,
                    minHeight: "120px",
                  }}
                  placeholder="Short article description..."
                />
              </div>

              {/* CONTENT */}
              <div style={{ marginBottom: "22px" }}>
                <label style={label}>
                  Full Content
                </label>

                <textarea
                  value={content}
                  onChange={(e) =>
                    setContent(e.target.value)
                  }
                  style={{
                    ...input,
                    minHeight: "260px",
                  }}
                  placeholder="Write full newsroom content..."
                />
              </div>

              {/* IMAGE */}
              <div style={{ marginBottom: "30px" }}>
                <label style={label}>
                  Upload Thumbnail
                </label>

                <input
                  type="file"
                  onChange={(e) =>
                    setThumbnail(
                      e.target.files?.[0] ||
                        null
                    )
                  }
                />
              </div>

              {/* BUTTON */}
              <button
                onClick={handlePublish}
                style={{
                  background:
                    "linear-gradient(90deg,#d4a62a,#f1c54f)",
                  color: "#00142d",
                  border: "none",
                  padding: "18px 28px",
                  fontWeight: 900,
                  fontSize: "15px",
                  letterSpacing: "2px",
                  cursor: "pointer",
                }}
              >
                PUBLISH NEWSLETTER
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const label = {
  display: "block",
  marginBottom: "10px",
  fontWeight: 800,
  fontSize: "13px",
  textTransform: "uppercase" as const,
  letterSpacing: "2px",
  color: "#08285c",
};

const input = {
  width: "100%",
  padding: "16px",
  border: "1px solid rgba(0,0,0,.12)",
  background: "white",
  fontSize: "16px",
  outline: "none",
};