"use client";

import { useState } from "react";
import Link from "next/link";
import { Leaf, Recycle, FlaskConical, Award } from "lucide-react";
import Header from "../components/Header";
import CartDrawer from "../components/CartDrawer";
import Footer from "../components/Footer";
import { PRODUCTS, TONES } from "../lib/products";
import { useCart } from "../lib/cart-context";
import heroImage from "../images/premium_photo-1682096433084-b68c0cf072b8.avif";
import hero1Image from "../images/premium_photo-1708271587288-0d8c58bda098.avif";
import hero2Image from "../images/photo-1739949816834-893c498203a1.avif";
import hero3Image from "../images/photo-1667266543254-505cf5b16ec4.avif";
import hero4Image from "../images/photo-1739980104488-408eff709fff.avif";
import hero5Image from "../images/photo-1760753375682-55cc1276aa36.avif";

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
    <div style={{ background: "#fff", color: "#1a1a1a" }}>
      <Header onCartClick={() => setCartOpen(true)} />

      {/* HERO */}
      <section style={{ position: "relative" }}>
        <div
          style={{
            height: "85vh",
            minHeight: 480,
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${heroImage.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "clamp(24px, 5vw, 64px)",
          }}
        >
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: 16,
              opacity: 0.85,
            }}
          >
            Clean skincare, considered
          </p>
          <h1
            className="hero-title"
            style={{ color: "#fff", maxWidth: 680, marginBottom: 32 }}
          >
            Skincare that works
            <br />
            as quietly as it looks
          </h1>
          <a
            href="#collection"
            className="btn-outline-white"
            style={{ width: "fit-content" }}
          >
            Shop now
          </a>
        </div>
      </section>

      {/* SHOP HEROES strip */}
      <section style={{ padding: "48px 0 0" }}>
        <div
          style={{
            padding: "0 32px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            Shop Heroes
          </p>
          <Link
            href="/"
            className="link-underline"
            style={{ color: "#1a1a1a" }}
          >
            View all
          </Link>
        </div>
        <div className="product-strip">
          {PRODUCTS.map((p) => {
            const tone = TONES[p.tone];
            return (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="product-strip-card"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div
                  style={{
                    height: "85vh",
                    maxHeight: 250,
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${hero3Image.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></div>
                <p style={{ fontSize: 13, margin: "0 0 4px" }}>{p.name}</p>
                <p style={{ fontSize: 12, color: "#888", margin: 0 }}>
                  ${p.price}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* EDITORIAL BLOCK 1 — half + half */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: 560,
        }}
        id="collection"
      >
        <div
          style={{
            height: "85vh",
            minHeight: 480,
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${hero1Image.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(32px, 6vw, 80px)",
          }}
        >
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 16,
              color: "#888",
            }}
          >
            Renewal
          </p>
          <h2 className="section-title">
            Skin that restores itself, overnight
          </h2>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.8,
              color: "#555",
              marginBottom: 32,
              maxWidth: 380,
            }}
          >
            Our Renewal line pairs rosehip and bakuchiol with lightweight
            carrier oils — actives that work while you sleep, without the
            irritation.
          </p>
          <Link
            href="/renewal"
            className="btn-primary"
            style={{ width: "fit-content" }}
          >
            Shop Renewal
          </Link>
        </div>
      </section>

      {/* EDITORIAL BLOCK 2 — full bleed */}
      <section
        className="editorial-block"
        style={{
          // margin: "20px 0",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "center",
          // backgroundColor: "#e5c89f",
        }}
      >
        <div style={{ padding: "clamp(32px, 6vw, 80px)" }}>
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 12,
              opacity: 0.7,
            }}
          >
            Introducing
          </p>
          <h2
            className="section-title"
            style={{ marginBottom: 24, color: "#1a1a1a" }}
          >
            The Purify advantage
          </h2>
          <p
            style={{
              fontSize: 14,
              color: "#333",
              maxWidth: 440,
              lineHeight: 1.7,
              marginBottom: 28,
            }}
          >
            French clay and raw honey — an unlikely pair that draws out
            impurities without stripping what your skin actually needs.
          </p>
          <Link
            href="/purify"
            className="link-underline"
            style={{ color: "#1a1a1a" }}
          >
            Learn more
          </Link>
        </div>
        {/* IMAGE IS NOW FIRST (LEFT) */}
        <div
          style={{
            height: "85vh",
            minHeight: 480,
            backgroundImage: `url(${hero2Image.src})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        {/* TEXT IS NOW SECOND (RIGHT) */}
      </section>

      {/* EDITORIAL BLOCK 3 — half + half reversed */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          // minHeight: 520,
        }}
      >
        
        <div
          style={{
            height: "85vh",
            minHeight: 480,
            backgroundImage: `url(${hero4Image.src})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(32px, 6vw, 80px)",
            // background: "#f7f5f2",
          }}
        >
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 16,
              color: "#888",
            }}
          >
            Sustainable by design
          </p>
          <h2 className="section-title">
            Good for skin.
            <br />
            Good to the planet.
          </h2>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.8,
              color: "#555",
              marginBottom: 32,
              maxWidth: 380,
            }}
          >
            Every formula is cruelty-free, and every component is chosen with
            end-of-life in mind — from glass bottles to recycled paperboard.
          </p>
          <Link
            href="/radiance"
            className="btn-outline"
            style={{ width: "fit-content" }}
          >
            Shop Radiance
          </Link>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section
        style={{
          background: "#1a1a1a",
          padding: "clamp(48px, 8vw, 96px) 32px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
            marginBottom: 16,
          }}
        >
          Welcome to Sinani
        </p>
        <h2
          className="section-title"
          style={{ color: "#fff", marginBottom: 12 }}
        >
          Enjoy 15% off your first order
        </h2>
        <p
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.6)",
            marginBottom: 36,
            maxWidth: 400,
            margin: "0 auto 36px",
            lineHeight: 1.7,
          }}
        >
          Sign up for slow-beauty notes, new arrivals, and the occasional ritual
          recommendation.
        </p>
        <div
          style={{ display: "flex", gap: 0, maxWidth: 400, margin: "0 auto" }}
        >
          <input
            type="email"
            placeholder="your@email.com"
            style={{
              flex: 1,
              padding: "13px 16px",
              fontSize: 13,
              border: "1px solid rgba(255,255,255,0.2)",
              background: "transparent",
              color: "#fff",
              outline: "none",
            }}
          />
          <button
            style={{
              background: "#fff",
              color: "#1a1a1a",
              border: "none",
              padding: "13px 20px",
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Sign me up
          </button>
        </div>
      </section>

      {/* VALUES */}
      <section
        style={{
          padding: "clamp(48px, 8vw, 96px) 32px",
          background: "#faf9f7",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            textAlign: "center",
            marginBottom: 48,
            color: "#888",
          }}
        >
          Built on &amp; made with
        </p>
        <div className="values-grid">
          {[
            {
              icon: <Leaf size={24} />,
              title: "Native botanicals",
              text: "Sourced from small Albanian farms and cooperatives.",
            },
            {
              icon: <FlaskConical size={24} />,
              title: "Clean ingredients",
              text: "No parabens, no sulfates, no unnecessary fragrance.",
            },
            {
              icon: <Recycle size={24} />,
              title: "Minimal packaging",
              text: "Glass, recycled board, and refillable formats where possible.",
            },
            {
              icon: <Award size={24} />,
              title: "Dermatologist tested",
              text: "Every formula reviewed and approved before it ships.",
            },
          ].map(({ icon, title, text }) => (
            <div key={title} style={{ textAlign: "center" }}>
              <div
                style={{
                  marginBottom: 16,
                  color: "#1a1a1a",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {icon}
              </div>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  marginBottom: 8,
                }}
              >
                {title}
              </p>
              <p
                style={{
                  fontSize: 13,
                  color: "#777",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL EDITORIAL — full bleed */}
      <section className="editorial-block" >
        <div
          style={{
            height: "75vh",
            // minHeight: 480,
            // backgroundImage: `url(${hero5Image.src})`,
            // backgroundSize: "contain",
            // backgroundPosition: "cover",
            // backgroundRepeat: "no-repeat",
            background: "#dfd0d0"
          }}
        >
        </div>
        <div className="editorial-overlay">
          <h2
            className="section-title"
            style={{ color: "#fff", maxWidth: 480, marginBottom: 20 }}
          >
            This company meets high standards, for you.
          </h2>
          <Link href="/" className="link-underline" style={{ color: "#fff" }}>
            Our story
          </Link>
        </div>
      </section>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
