"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import Header from "../../../components/Header";
import CartDrawer from "../../../components/CartDrawer";
import { PRODUCTS, TONES } from "../../../lib/products";
import { useCart } from "../../../lib/cart-context";

export default function ProductPage() {
  const params = useParams();
  const product = PRODUCTS.find((p) => p.id === params.id);
  const [cartOpen, setCartOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  if (!product) return <p style={{ padding: 40 }}>Product not found.</p>;
  const tone = TONES[product.tone];

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div style={{ color: "#3A2E28", minHeight: "100vh" }}>
      <Header onCartClick={() => setCartOpen(true)} />

      <div style={{ maxWidth: 980, margin: "0 auto", padding: "40px 32px 80px" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "#6B5B50", textDecoration: "none", marginBottom: 32 }}>
          <ArrowLeft size={14} /> Back to collection
        </Link>

        <div className="pdp-grid">
          <div className="pdp-image">
            <div className="pdp-blob" style={{
              background: `linear-gradient(160deg, ${tone.bg}, ${tone.ring}aa)`,
              borderRadius: product.blob,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{
                width: 90, height: 120, background: "#FBF6F1cc",
                borderRadius: "40% 40% 50% 50% / 30% 30% 60% 60%",
                border: `1px solid ${tone.ring}55`,
              }} />
            </div>
          </div>

          <div>
            <p style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#A98F7C", marginBottom: 8 }}>{product.line}</p>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(24px, 4vw, 34px)", marginBottom: 12 }}>{product.name}</h1>
            <p style={{ fontSize: 20, color: "#B6664B", marginBottom: 20 }}>${product.price}</p>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "#5B4D43", marginBottom: 24 }}>{product.description}</p>

            <div style={{ marginBottom: 32 }}>
              <p style={{ fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: "#A98F7C", marginBottom: 10 }}>Key ingredients</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                {product.notes.map((note) => (
                  <li key={note} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#5B4D43" }}>
                    <Check size={14} color={tone.ring} /> {note}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={handleAdd}
              style={{
                fontSize: 14,
                border: `1px solid ${tone.ring}`,
                color: added ? "#fff" : tone.ring,
                background: added ? tone.ring : "transparent",
                borderRadius: 999, padding: "12px 32px",
                cursor: "pointer", transition: "all 0.25s ease",
              }}
            >
              {added ? "Added to bag" : "Add to bag"}
            </button>
          </div>
        </div>
      </div>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
