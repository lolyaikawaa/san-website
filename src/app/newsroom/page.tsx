"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminNewsroomPage() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);

  async function handlePublish() {
    let imageUrl = "";

    /* UPLOAD IMAGE */
    if (image) {
      const fileName = `${Date.now()}-${image.name}`;

      const { error: uploadError } = await supabase.storage
        .from("newsroom")
        .upload(fileName, image);

      if (uploadError) {
        console.log(uploadError);
        alert(uploadError.message);
        return;
      }

      const { data } = supabase.storage
        .from("newsroom")
        .getPublicUrl(fileName);

      imageUrl = data.publicUrl;
    }

    /* INSERT DATABASE */
    const { error } = await supabase
      .from("newsletters")
      .insert({
        title,
        slug,
        category,
        author,
        content,
        cover_image: imageUrl,
      });

    if (error) {
      console.log(error);
      alert(error.message);
      return;
    }

    alert("Newsletter berhasil dipublish");

    setTitle("");
    setSlug("");
    setCategory("");
    setAuthor("");
    setContent("");
    setImage(null);
  }

  return (
    <main
      style={{
        background: "#d7dfdc",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          background: "#ecefed",
          border: "1px solid #bcc3c0",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            background: "#173f7a",
            padding: "22px 28px",
            borderBottom: "3px solid #d4a514",
          }}
        >
          <h1
            style={{
              margin: 0,
              color: "white",
              fontSize: "42px",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            SANews Dashboard
          </h1>
        </div>

        {/* FORM */}
        <div
          style={{
            padding: "30px",
          }}
        >
          {/* TITLE */}
          <div style={{ marginBottom: "20px" }}>
            <label style={label}>Newsletter Title</label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={input}
              placeholder="Monthly Internal Report"
            />
          </div>

          {/* SLUG */}
          <div style={{ marginBottom: "20px" }}>
            <label style={label}>Slug</label>

            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              style={input}
              placeholder="monthly-internal-report"
            />
          </div>

          {/* CATEGORY */}
          <div style={{ marginBottom: "20px" }}>
            <label style={label}>Category</label>

            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={input}
              placeholder="Department Newsletter"
            />
          </div>

          {/* AUTHOR */}
          <div style={{ marginBottom: "20px" }}>
            <label style={label}>Author</label>

            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              style={input}
              placeholder="Written by SANews Staff"
            />
          </div>

          {/* CONTENT */}
          <div style={{ marginBottom: "20px" }}>
            <label style={label}>Content</label>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{
                ...input,
                minHeight: "260px",
                resize: "vertical",
              }}
              placeholder="Isi newsletter..."
            />
          </div>

          {/* IMAGE */}
          <div style={{ marginBottom: "28px" }}>
            <label style={label}>Cover Image</label>

            <input
              type="file"
              onChange={(e) =>
                setImage(e.target.files?.[0] || null)
              }
            />
          </div>

          {/* BUTTON */}
          <button
            onClick={handlePublish}
            style={{
              background: "#173f7a",
              color: "white",
              border: "none",
              padding: "18px 26px",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "2px",
              cursor: "pointer",
              borderBottom: "3px solid #d4a514",
            }}
          >
            Publish Newsletter
          </button>
        </div>
      </div>
    </main>
  );
}

const label = {
  display: "block",
  marginBottom: "10px",
  fontWeight: 800,
  textTransform: "uppercase" as const,
  fontSize: "13px",
  letterSpacing: "2px",
};

const input = {
  width: "100%",
  padding: "16px",
  border: "1px solid #bcc3c0",
  background: "white",
  fontSize: "16px",
  outline: "none",
};