"use client";

import Link from "next/link";
import { products } from "../data/products";
import { useCart } from "./CartProvider";
import Icon from "./Icon";

function formatPrice(value) {
  return `${value.toLocaleString("en-US")}`;
}

export default function ProductDetailsPage({ productId }) {
  const product = products.find(
    (item) => String(item.id) === String(productId)
  );
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();

  if (!product) {
    return (
      <main className="product-not-found">
        <div className="details-breadcrumb">
          <Link href="/">Home</Link>
          <span>›</span>
          <Link href="/shop">Shop</Link>
          <span>›</span>
          <strong className="breadcrumb-current" aria-current="page">
            Product Not Found
          </strong>
        </div>
        <span>Product not found</span>
        <h1>We couldn’t find this product.</h1>
        <p>It may have been removed or the link may be incorrect.</p>
        <Link href="/shop" className="details-primary">Back to Shop</Link>
      </main>
    );
  }

  const favorite = isInWishlist(product.id);
  const added = isInCart(product.id);
  const description = product.description ||
    `${product.name} is part of our ${product.category.toLowerCase()} collection. ${product.subtitle} — a practical choice for creators looking to build a reliable content setup.`;
  const specifications = product.specifications || [
    { label: "Category", value: product.category },
    { label: "Brand", value: product.brand },
    { label: "Product Type", value: product.subtitle }
  ];

  return (
    <main className="product-details-page">
      <div className="details-breadcrumb">
        <Link href="/" aria-label="Home">Home</Link>
        <span>›</span>
        <Link href="/shop">Shop</Link>
        <span>›</span>
        <Link href={`/shop?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>›</span>
        <strong className="breadcrumb-current" aria-current="page">
          {product.name}
        </strong>
      </div>

      <section className="details-hero">
        <div className="details-image-wrap">
          <span className="details-image-discount">-{product.discount}% OFF</span>
          <img
            src={product.image}
            alt={product.name}
            className="details-main-image"
          />
        </div>

        <div className="details-info">
          <span className="details-brand">{product.brand}</span>
          <p className="details-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="details-subtitle">{product.subtitle}</p>

          <div className="details-rating">
            <span aria-label="5 stars">★★★★★</span>
            <strong>{product.rating}</strong>
            <span>({product.reviews} Reviews)</span>
          </div>

          <div className="details-price-row">
            <strong>{formatPrice(product.price)}</strong>
            <del>{formatPrice(product.oldPrice)}</del>
            <span>-{product.discount}%</span>
          </div>

          <p className="details-stock"><i /> Available for purchase</p>

          <button
            type="button"
            className="details-primary details-cart-button"
            onClick={() => addToCart(product.id)}
          >
            <Icon name={added ? "check" : "cart"} size={18} />
            {added ? "Added to Cart" : "Add to Cart"}
          </button>
          <button
            type="button"
            className={favorite ? "details-wishlist is-favorite" : "details-wishlist"}
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={favorite}
          >
            <Icon name="heart" size={18} filled={favorite} />
            {favorite ? "Added to Wishlist" : "Add to Wishlist"}
          </button>
          <div className="details-assurance">
            <span><Icon name="shield" size={15} /> Secure checkout</span>
            <span><Icon name="check" size={15} /> Easy returns</span>
            <span><Icon name="camera" size={15} /> Creator-ready gear</span>
          </div>
        </div>
      </section>

      <section className="details-content-section">
        <div className="details-section-heading"><span /> <h2>About This Product</h2></div>
        <p className="details-description">{description}</p>
      </section>

      <section className="details-content-section specs-section">
        <div className="details-section-heading"><span /> <h2>Key Specifications</h2></div>
        <div className="specs-grid">
          {specifications.map((spec) => (
            <div className="spec-card" key={spec.label}>
              <div className="spec-icon">
                {spec.label === "Focal Length" || spec.label === "Max Aperture" ? "◉" : "◎"}
              </div>
              <h3>{spec.label}</h3>
              <p>{spec.value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}