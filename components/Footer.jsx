export default function Footer() {
  return (
    <footer className="site-footer" style={{ borderTop: "1px solid #E9DDD2", background: "#F4EFE9", padding: "48px 32px 32px" }}>
      <div className="footer-grid" style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 40 }}>
        
        <div className="footer-brand">
          <div style={{ fontFamily: "Georgia, serif", fontSize: 20, letterSpacing: 1, marginBottom: 12 }}>
            Lumière <span style={{ color: "#B6664B", fontStyle: "italic" }}>Botanique</span>
          </div>
          <p style={{ fontSize: 13, color: "#6B5B50", lineHeight: 1.7, margin: 0 }}>
            Small-batch skincare blending native botanicals with modern dermatology.
          </p>
        </div>

        <div>
          <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#A98F7C", marginBottom: 14 }}>Collections</p>
          {["Renewal", "Purify", "Radiance"].map((line) => (
            <a key={line} href={`/${line.toLowerCase()}`} style={{ display: "block", fontSize: 14, color: "#3A2E28", textDecoration: "none", marginBottom: 8 }}>
              {line}
            </a>
          ))}
        </div>

        <div>
          <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#A98F7C", marginBottom: 14 }}>Help</p>
          {["Shipping & returns", "Ingredients glossary", "Skin type guide", "Contact us"].map((item) => (
            <a key={item} href="#" style={{ display: "block", fontSize: 14, color: "#3A2E28", textDecoration: "none", marginBottom: 8 }}>
              {item}
            </a>
          ))}
        </div>

        <div>
          <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#A98F7C", marginBottom: 14 }}>Stay in touch</p>
          <p style={{ fontSize: 13, color: "#6B5B50", marginBottom: 14, lineHeight: 1.6 }}>New formulas, rituals, and slow-beauty notes — straight to your inbox.</p>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1, fontSize: 13, padding: "8px 12px",
                border: "1px solid #D8CCC0", borderRadius: 999,
                background: "#FBF6F1", color: "#3A2E28", outline: "none",
              }}
            />
            <button style={{
              background: "#3A2E28", color: "#FBF6F1", border: "none",
              borderRadius: 999, padding: "8px 16px", fontSize: 13, cursor: "pointer",
            }}>
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="footer-bottom" style={{ maxWidth: 1080, margin: "40px auto 0", paddingTop: 24, borderTop: "1px solid #E9DDD2", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12, color: "#A98F7C" }}>
        <span>© {new Date().getFullYear()} Lumière Botanique. All rights reserved.</span>
        <span>Cruelty-free · Dermatologist formulated · Sustainably sourced</span>
      </div>
    </footer>
  );
}