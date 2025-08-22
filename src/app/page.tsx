"use client";

import ThreePOS from "@/components/ThreePOS";
import Link from "next/link";
import { useEffect, useState } from "react";

async function safeFetch(url: string) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      console.error(`❌ Failed to fetch: ${url}`, res.status);
      return [];
    }
    return await res.json().catch(() => {
      console.error(`❌ Invalid JSON from: ${url}`);
      return [];
    });
  } catch (err) {
    console.error(`❌ Error fetching ${url}:`, err);
    return [];
  }
}

export default function Home() {
  const [features, setFeatures] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [industries, setIndustries] = useState<any[]>([]);
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "919999999999";

  useEffect(() => {
    const base =
      process.env.NEXT_PUBLIC_APP_URL && process.env.NEXT_PUBLIC_APP_URL.trim() !== ""
        ? process.env.NEXT_PUBLIC_APP_URL
        : "http://localhost:3000";

    Promise.all([
      safeFetch(`${base}/api/features`),
      safeFetch(`${base}/api/testimonials`),
      safeFetch(`${base}/api/industries`),
    ]).then(([f, t, i]) => {
      setFeatures(f);
      setTestimonials(t);
      setIndustries(i);
    });
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero container">
        <div>
          <h1 style={{ margin: 0 }}>POS built for growth</h1>
          <p>
            GST billing, inventory, e-invoicing, and industry-specific workflows
            for Retail, Pharma, Jewelry & FMCG.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
            <a className="cta" href="#book-demo">
              Book a Demo
            </a>
            <a
              className="cta"
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <ThreePOS />
      </section>

      {/* Features Section */}
      <section className="section container">
        <h2>Key Features</h2>
        <div className="grid grid-3">
          {features.length > 0 ? (
            features.map((f: any) => (
              <div className="card" key={f.id}>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            ))
          ) : (
            <p>No features available</p>
          )}
        </div>
      </section>

      {/* Industries Section */}
      <section className="section container">
        <h2>Industries</h2>
        <div className="grid grid-3">
          {industries.length > 0 ? (
            industries.map((i: any) => (
              <div className="card" key={i.id}>
                <h3>{i.name}</h3>
                <p>{i.description}</p>
              </div>
            ))
          ) : (
            <p>No industries found</p>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section container">
        <h2>What customers say</h2>
        <div className="grid grid-3">
          {testimonials.length > 0 ? (
            testimonials.map((t: any) => (
              <div className="card" key={t.id}>
                <p style={{ fontStyle: "italic" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p>
                  — {t.author}
                  {t.company ? `, ${t.company}` : ""}
                </p>
              </div>
            ))
          ) : (
            <p>No testimonials yet</p>
          )}
        </div>
      </section>

      {/* Book Demo Section */}
      <section id="book-demo" className="section container">
        <h2>Book a Demo</h2>
        <form className="card" method="post" action="/api/demorequests">
          <div style={{ display: "grid", gap: 12 }}>
            <input name="name" placeholder="Your name" required />
            <input name="email" type="email" placeholder="Email" required />
            <input name="phone" placeholder="Phone" />
            <select name="industryId" defaultValue="">
              <option value="">Select Industry</option>
              {industries.map((i: any) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </select>
            <textarea
              name="message"
              placeholder="What would you like to see?"
            ></textarea>
            <button className="cta" type="submit">
              Submit
            </button>
          </div>
        </form>
        <p>
          Watch tutorials on our{" "}
          <a
            className="cta"
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>
          .
        </p>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div>© {new Date().getFullYear()} Mindware Infotech</div>
          <Link href="/admin">Admin</Link>
        </div>
      </footer>
    </main>
  );
}
