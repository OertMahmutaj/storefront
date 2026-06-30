"use client";

import { useState } from "react";
import Link from "next/link";
import { Leaf, Sparkles, ArrowRight } from "lucide-react";
import Header from "../components/Header";
import CartDrawer from "../components/CartDrawer";
import { PRODUCTS, TONES } from "../lib/products";
import { useCart } from "../lib/cart-context";
import Footer from "../components/Footer";


export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(null);
  const { addToCart } = useCart();

  const handleAdd = (product) => {
    addToCart(product);
    setJustAdded(product.id);
    setTimeout(() => setJustAdded(null), 900);
  };

  return (
    <div style={{ color: "#3A2E28", minHeight: "100vh" }}>
      <Header onCartClick={() => setCartOpen(true)} />

      <section className="hero-section" style={{ position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)",
          width: 420, height: 420,
          background: "radial-gradient(circle, #E7C3AE55, transparent 70%)",
          borderRadius: "50%",
        }} />
        <div style={{ position: "relative" }}>
          <p style={{ letterSpacing: 3, fontSize: 12, color: "#B6664B", textTransform: "uppercase", marginBottom: 14 }}>
            Slow beauty, made with intention
          </p>
          <h1 className="hero-title">
            Skincare that moves at the pace of a{" "}
            <span style={{ fontStyle: "italic", color: "#B6664B" }}>quiet morning</span>
          </h1>
          <p style={{ maxWidth: 460, margin: "0 auto 28px", color: "#6B5B50", fontSize: 15, lineHeight: 1.6 }}>
            Small-batch formulas blending native botanicals with modern dermatology — for skin that's cared for, not corrected.
          </p>
          <a href="#collection" style={{
            background: "#3A2E28", color: "#FBF6F1", border: "none",
            borderRadius: 999, padding: "12px 28px", fontSize: 14,
            display: "inline-flex", alignItems: "center", gap: 8,
            cursor: "pointer", textDecoration: "none",
          }}>
            Shop the collection <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <section className="trust-strip">
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Leaf size={14} color="#8E9C7E" /> Native botanicals</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Sparkles size={14} color="#C9A063" /> Dermatologist formulated</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Leaf size={14} color="#8E9C7E" /> Cruelty-free</span>
      </section>

      <section id="collection" className="product-section">
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 28 }}>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(20px, 3vw, 26px)", margin: 0 }}>Best sellers</h2>
        </div>
        <div className="product-grid">
          {PRODUCTS.map((p) => {
            const tone = TONES[p.tone];
            return (
              <div key={p.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                <Link href={`/product/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div style={{
                    width: 168, height: 168,
                    background: `linear-gradient(160deg, ${tone.bg}, ${tone.ring}aa)`,
                    borderRadius: p.blob,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 16,
                    boxShadow: justAdded === p.id ? `0 0 0 6px ${tone.ring}33` : "none",
                    transition: "box-shadow 0.4s ease", cursor: "pointer",
                  }}>
                    <div style={{
                      width: 46, height: 60, background: "#FBF6F1cc",
                      borderRadius: "40% 40% 50% 50% / 30% 30% 60% 60%",
                      border: `1px solid ${tone.ring}55`,
                    }} />
                  </div>
                  <p style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#A98F7C", marginBottom: 4 }}>{p.line}</p>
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
                    borderRadius: 999, padding: "7px 18px", cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                >
                  {justAdded === p.id ? "Added" : "Add to bag"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        <Footer/>
    </div>
  );
}
