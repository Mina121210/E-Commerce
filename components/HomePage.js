import Link from "next/link";
import { categories, products } from "../data/products";
import ProductCard from "./ProductCard";
import Icon from "./Icon";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">— PREMIUM CREATOR GEAR —</div>
          <h1>Take Your Content<br />to the <span>Next Level</span></h1>
          <p>Professional cameras, audio gear, lighting<br />and more – for creators like you.</p>
          <Link href="/shop" className="primary-button">
            <Icon name="cart" size={17} /> Shop Now
          </Link>
          <Link href="/contact" className="outline-button">
            <Icon name="mail" size={17} /> Contact Us
          </Link>
        </div>
      </section>

      <main className="home-content">
        <section className="section" id="categories">
          <div className="section-title">
            <div>
              <h2>Shop by Category</h2>
              <p>Browse our top categories to find exactly what you need.</p>
            </div>
          </div>
          <div className="category-grid">
            {categories.map((item) => (
              <Link
                href={`/shop?category=${encodeURIComponent(item.name)}`}
                className="category-card"
                key={item.name}
              >
                <img src={item.image} alt={item.name} />
                <b>{item.name} <Icon name="arrow" size={14} /></b>
              </Link>
            ))}
          </div>
        </section>

        <section className="section" id="featured">
          <div className="section-title">
            <div>
              <h2>Featured Products</h2>
              <p>Our most popular gear, handpicked for you.</p>
            </div>
            <Link href="/shop">View All Products →</Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-title">
            <div>
              <h2>Why Choose Us?</h2>
              <p>Discover the advantages of shopping with our store.</p>
            </div>
          </div>
          <div className="benefit-grid">
            <div className="benefit-card">
              <span className="benefit-icon"><Icon name="shield" size={27} /></span>
              <b>100% Secure Payment</b>
              <small>Shop with confidence. Your checkout details are handled through a secure payment experience.</small>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon"><Icon name="truck" size={27} /></span>
              <b>Free & Fast Shipping</b>
              <small>Enjoy free delivery on orders over $99, with careful packaging to keep your gear protected.</small>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon"><Icon name="headphones" size={27} /></span>
              <b>Expert Creator Support</b>
              <small>Need help choosing the right equipment? Our support team is ready to guide you.</small>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon"><Icon name="box" size={27} /></span>
              <b>Easy 30-Day Returns</b>
              <small>Changed your mind? Request a return within 30 days, subject to our return policy.</small>
            </div>
          </div>
        </section>

        <section className="promo" id="deals" aria-label="Get 10% off your first order">
          <Link href="/shop" aria-label="Shop now">Shop Now →</Link>
        </section>
      </main>
    </>
  );
}