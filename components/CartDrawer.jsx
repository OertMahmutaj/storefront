"use client";

import { useState } from "react";
import { X, Plus, Minus, CheckCircle } from "lucide-react";
import { useCart } from "../lib/cart-context";
import { TONES } from "../lib/products";

export default function CartDrawer({ open, onClose }) {
  const { cart, updateQty, clearCart, total } = useCart();
  const [thanked, setThanked] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setThanked(true);
  };

  const handleClose = () => {
    setThanked(false);
    onClose();
  };

  return (
    <>
      <div
        style={{
          position: "fixed", inset: 0, background: "#3A2E2855",
          opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease", zIndex: 40,
        }}
        onClick={handleClose}
      />
      <div
        style={{
          position: "fixed", top: 0, right: 0, height: "100%",
          width: 340, maxWidth: "90vw", background: "#FBF6F1",
          borderLeft: "1px solid #E9DDD2",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s ease",
          display: "flex", flexDirection: "column",
          padding: 24, boxSizing: "border-box", zIndex: 50,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ fontFamily: "Georgia, serif", fontSize: 20, margin: 0 }}>Your bag</h3>
          <X size={18} style={{ cursor: "pointer" }} onClick={handleClose} />
        </div>

        {thanked ? (
          <div className="thankyou-overlay">
            <CheckCircle size={48} color="#8E9C7E" style={{ marginBottom: 20 }} />
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: 22, marginBottom: 12 }}>Thank you for your purchase!</h3>
            <p style={{ fontSize: 14, color: "#6B5B50", lineHeight: 1.6, marginBottom: 28 }}>
              We will contact you as soon as possible to confirm your order.
            </p>
            <button
              onClick={handleClose}
              style={{
                background: "#3A2E28", color: "#FBF6F1", border: "none",
                borderRadius: 999, padding: "10px 28px", fontSize: 14, cursor: "pointer",
              }}
            >
              Continue shopping
            </button>
          </div>
        ) : cart.length === 0 ? (
          <p style={{ fontSize: 14, color: "#A98F7C" }}>Your bag is empty — add something nice.</p>
        ) : (
          <>
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 18 }}>
              {cart.map((item) => {
                const tone = TONES[item.tone];
                return (
                  <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: tone.bg, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, margin: 0 }}>{item.name}</p>
                      <p style={{ fontSize: 12, color: "#A98F7C", margin: 0 }}>${item.price}</p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Minus size={13} style={{ cursor: "pointer" }} onClick={() => updateQty(item.id, -1)} />
                      <span style={{ fontSize: 13, width: 14, textAlign: "center" }}>{item.qty}</span>
                      <Plus size={13} style={{ cursor: "pointer" }} onClick={() => updateQty(item.id, 1)} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ borderTop: "1px solid #E9DDD2", paddingTop: 16, marginTop: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, marginBottom: 14 }}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                style={{
                  width: "100%", background: "#3A2E28", color: "#FBF6F1",
                  border: "none", borderRadius: 999, padding: "12px 0",
                  fontSize: 14, cursor: "pointer",
                }}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
