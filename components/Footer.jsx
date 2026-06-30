import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p style={{ fontFamily: "var(--font-serif)", fontSize: 18, marginBottom: 12 }}>Sinani</p>
          <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, margin: 0 }}>
            Small-batch skincare built on native botanicals and clean science.
          </p>
        </div>
        <div>
          <p style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, color: "#aaa" }}>Collections</p>
          {["Renewal", "Purify", "Radiance"].map((line) => (
            <Link key={line} href={`/${line.toLowerCase()}`} style={{ display: "block", fontSize: 13, color: "#1a1a1a", textDecoration: "none", marginBottom: 10 }}>
              {line}
            </Link>
          ))}
        </div>
        <div>
          <p style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, color: "#aaa" }}>Help</p>
          {["Shipping & returns", "Ingredients glossary", "Skin type guide", "Contact us"].map((item) => (
            <a key={item} href="#" style={{ display: "block", fontSize: 13, color: "#1a1a1a", textDecoration: "none", marginBottom: 10 }}>
              {item}
            </a>
          ))}
        </div>
        <div>
          <p style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, color: "#aaa" }}>Newsletter</p>
          <p style={{ fontSize: 13, color: "#666", marginBottom: 16, lineHeight: 1.6 }}>New arrivals and slow-beauty notes.</p>
          <div style={{ display: "flex" }}>
            <input
              type="email"
              placeholder="Email address"
              style={{ flex: 1, fontSize: 13, padding: "10px 12px", border: "1px solid #e8e8e8", outline: "none", background: "#fff" }}
            />
            <button style={{ background: "#1a1a1a", color: "#fff", border: "none", padding: "10px 16px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Sinani Cosmetics. All rights reserved.</span>
        <span>Cruelty-free · Clean ingredients · Sustainably sourced</span>
      </div>
    </footer>
  );
}