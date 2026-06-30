import "./globals.css";
import { CartProvider } from "../lib/cart-context";

export const metadata = {
  title: "Lumière Botanique — Slow Skincare",
  description: "Small-batch skincare blending native botanicals with modern dermatology.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
