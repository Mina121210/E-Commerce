import "./globals.css";
import { CartProvider } from "../components/CartProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

export const metadata = {
  title: "CreatorGear | Gear Up. Create More",
  description: "Professional cameras, audio gear, lighting and creator equipment."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </CartProvider>
      </body>
    </html>
  );
}