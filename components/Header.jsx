"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../lib/cart-context";

export default function Header({ onCartClick }) {
  const { count } = useCart();
  return (
    <header className="site-header">
      <Link href="/" style={{ textDecoration: "none", color: "inherit", flexShrink: 0 }}>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 22, letterSpacing: 1, fontWeight: 600 }}>
          Lumière&nbsp;<span style={{ color: "#B6664B", fontStyle: "italic" }}>Botanique</span>
        </div>
      </Link>
      <nav className="site-nav">
        <Link href="/renewal" style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}>Renewal</Link>
        <Link href="/purify" style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}>Purify</Link>
        <Link href="/radiance" style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}>Radiance</Link>
      </nav>
      <button
        onClick={onCartClick}
        style={{
          position: "relative",
          background: "none",
          border: "1px solid #3A2E28",
          borderRadius: 999,
          padding: "8px 16px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          cursor: "pointer",
          fontSize: 14,
          color: "#3A2E28",
          flexShrink: 0,
        }}
      >
        <ShoppingBag size={16} />
        Bag
        {count > 0 && (
          <span
            style={{
              background: "#B6664B",
              color: "#fff",
              borderRadius: 999,
              fontSize: 11,
              width: 18,
              height: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {count}
          </span>
        )}
      </button>
    </header>
  );
}
