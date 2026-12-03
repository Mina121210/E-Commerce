"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { products } from "../data/products";
import { useCart } from "./CartProvider";

const ITEMS_PER_PAGE = 8;

function formatPrice(value) {
  return `${value.toLocaleString("en-US")}`;
}

export default function WishlistPage() {
  const {
    wishlist,
    wishlistLoaded,
    toggleWishlist,
    addToCart,
    clearWishlist,
    isInCart
  } = useCart();
  const [page, setPage] = useState(1);

  const savedProducts = [];

  for (const productId of wishlist) {
    const product = products.find((item) => item.id === productId);

    if (product) {
      savedProducts.push(product);
    }
  }

  const pageCount = Math.max(1, Math.ceil(savedProducts.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleProducts = savedProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  function handleRemove(id) {
    toggleWishlist(id);

    if (startIndex >= savedProducts.length - 1) {
      setPage(Math.max(1, currentPage - 1));
    }
  }

  function handleClearWishlist() {
    clearWishlist();
    setPage(1);
  }

  if (!wishlistLoaded) {
    return (
      <main className="wishlist-page">
        <div className="wishlist-loading">Loading your wishlist...</div>
      </main>
    );
  }

  return (
    <main className="wishlist-page">
      <section className="wishlist-banner">
        <div className="wishlist-banner-copy">
          <div className="wishlist-breadcrumb">
            <Link href="/">Back to Home</Link>
            <b>›</b>
            <strong className="breadcrumb-current">Wishlist</strong>
          </div>
          <p className="wishlist-eyebrow">MY WISHLIST</p>
          <h1>Your <span>Favorite</span><br />Products</h1>
          <p className="wishlist-subtitle">Save the items you love for later.</p>
        </div>
      </section>

      <section className="wishlist-content">
        <div className="wishlist-toolbar">
          <p>
            <strong>{savedProducts.length}</strong>{" "}
            {savedProducts.length === 1 ? "item" : "items"} saved
          </p>
          {savedProducts.length > 0 && (
            <button
              type="button"
              className="wishlist-clear-button"
              onClick={handleClearWishlist}
            >
              <Icon name="trash" size={16} /> Clear All
            </button>
          )}
        </div>

        {visibleProducts.length > 0 ? (
          <>
            <div className="wishlist-grid">
              {visibleProducts.map((product) => {
                const added = isInCart(product.id);

                return (
                  <article className="wishlist-card" key={product.id}>
                    {product.discount > 0 && (
                      <span className="wishlist-discount">-{product.discount}%</span>
                    )}
                    <button
                      type="button"
                      className="wishlist-remove"
                      aria-label={`Remove ${product.name} from wishlist`}
                      title="Remove from wishlist"
                      onClick={() => handleRemove(product.id)}
                    >
                      <Icon name="heart" size={18} filled />
                    </button>

                    <Link href={`/shop/${product.id}`} className="wishlist-product-link">
                      <div className="wishlist-image">
                        <img src={product.image} alt={product.name} />
                      </div>
                      <h2>{product.name}</h2>
                      <p className="wishlist-product-subtitle">{product.subtitle}</p>
                    </Link>

                    <div className="wishlist-rating">
                      <span aria-label="5 stars">★★★★★</span>
                      <b>{product.rating}</b> ({product.reviews})
                    </div>

                    <div className="wishlist-card-bottom">
                      <div className="wishlist-prices">
                        <strong>{formatPrice(product.price)}</strong>
                        {product.oldPrice > product.price && (
                          <del>{formatPrice(product.oldPrice)}</del>
                        )}
                      </div>
                      <button
                        type="button"
                        className="wishlist-add-button"
                        onClick={() => addToCart(product.id)}
                      >
                        <Icon name={added ? "check" : "cart"} size={15} />
                        {added ? "Added" : "Add to Cart"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {pageCount > 1 && (
              <nav className="wishlist-pagination" aria-label="Wishlist pages">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                  aria-label="Previous page"
                >‹</button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                  <button
                    type="button"
                    key={number}
                    className={currentPage === number ? "active" : ""}
                    aria-current={currentPage === number ? "page" : undefined}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage === pageCount}
                  onClick={() => setPage(currentPage + 1)}
                  aria-label="Next page"
                >›</button>
              </nav>
            )}
          </>
        ) : (
          <div className="wishlist-empty">
            <div className="wishlist-empty-icon"><Icon name="heart" size={38} /></div>
            <h2>Your wishlist is waiting</h2>
            <p>Save the products you love and they’ll be here whenever you need them.</p>
            <Link href="/shop" className="wishlist-shop-button">Explore Products</Link>
          </div>
        )}
      </section>
    </main>
  );
}