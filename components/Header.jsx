"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../lib/cart-context";

export default function Header({ onCartClick }) {
  const { count } = useCart();
  return (
    <header className="site-header">
      <nav className="site-nav">
        <Link href="/renewal">Renewal</Link>
        <Link href="/purify">Purify</Link>
        <Link href="/radiance">Radiance</Link>
      </nav>

      <Link href="/" className="site-logo">Sinani</Link>

      <div className="header-right">
        <button
          onClick={onCartClick}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", position: "relative" }}
        >
          <ShoppingBag size={15} />
          Bag
          {count > 0 && (
            <span style={{ background: "#1a1a1a", color: "#fff", borderRadius: "50%", fontSize: 10, width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}