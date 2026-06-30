"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "./Header";
import CartDrawer from "./CartDrawer";
import { PRODUCTS, TONES } from "../lib/products";
import { useCart } from "../lib/cart-context";

const LINE_META = {
  Renewal: {
    tagline: "Restore & replenish",
    description:
      "Formulas built around regeneration — oils, serums, and actives that work overnight to restore what daily life strips away.",
    color: "#B6664B",
  },
  Purify: {
    tagline: "Cleanse & clarify",
    description:
      "Gentle yet effective — clay, honey, and botanicals that draw out impurities without upsetting your skin's natural balance.",
    color: "#C9A063",
  },
  Radiance: {
    tagline: "Brighten & illuminate",
    description:
      "Vitamin C, mica, and niacinamide in formulas that bring out your skin's natural luminosity — no filter needed.",
    color: "#8E9C7E",
  },
};

export default function LinePage({ line }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(null);
  const { addToCart } = useCart();
  const meta = LINE_META[line];
  const products = PRODUCTS.filter((p) => p.line === line);

  const handleAdd = (product) => {
    addToCart(product);
    setJustAdded(product.id);
    setTimeout(() => setJustAdded(null), 900);
  };

  return (
    <div style={{ background: "#FBF6F1", color: "#3A2E28", minHeight: "100vh" }}>
      <Header onCartClick={() => setCartOpen(true)} />

      <section className="line-hero">
        <p style={{ letterSpacing: 3, fontSize: 12, color: meta.color, textTransform: "uppercase", marginBottom: 10 }}>
          {meta.tagline}
        </p>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(26px, 4vw, 38px)", marginBottom: 14 }}>{line}</h1>
        <p style={{ maxWidth: 480, margin: "0 auto", fontSize: 15, color: "#6B5B50", lineHeight: 1.6 }}>
          {meta.description}
        </p>
      </section>

      <div style={{ width: 40, height: 1, background: "#E9DDD2", margin: "0 auto 48px" }} />

      <section className="product-section">
        <div className="product-grid">
          {products.map((p) => {
            const tone = TONES[p.tone];
            return (
              <div key={p.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                <Link href={`/product/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div
                    style={{
                      width: 168,
                      height: 168,
                      background: `linear-gradient(160deg, ${tone.bg}, ${tone.ring}aa)`,
                      borderRadius: p.blob,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 16,
                      boxShadow: justAdded === p.id ? `0 0 0 6px ${tone.ring}33` : "none",
                      transition: "box-shadow 0.4s ease",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        width: 46, height: 60,
                        background: "#FBF6F1cc",
                        borderRadius: "40% 40% 50% 50% / 30% 30% 60% 60%",
                        border: `1px solid ${tone.ring}55`,
                      }}
                    />
                  </div>
                  <p style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#A98F7C", marginBottom: 4 }}>
                    {p.line}
                  </p>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: 17, marginBottom: 6 }}>{p.name}</p>
                </Link>
                <p style={{ fontSize: 14, color: "#6B5B50", marginBottom: 14 }}>${p.price}</p>
                <button
                  onClick={() => handleAdd(p)}
                  style={{
                    fontSize: 13,
                    border: `1px solid ${tone.ring}`,
                    color: justAdded === p.id ? "#fff" : tone.ring,
                    background: justAdded === p.id ? tone.ring : "transparent",
                    borderRadius: 999,
                    padding: "7px 18px",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                >
                  {justAdded === p.id ? "Added" : "Add to bag"}
                </button>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: 56 }}>
          <Link href="/" style={{ fontSize: 13, color: "#B6664B", textDecoration: "none" }}>
            ← Back to all products
          </Link>
        </div>
      </section>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
