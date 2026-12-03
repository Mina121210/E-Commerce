"use client";

import Link from "next/link";
import Icon from "./Icon";
import { useCart } from "./CartProvider";

function formatPrice(value) {
  return `${value.toLocaleString("en-US")}`;
}

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();
  const favorite = isInWishlist(product.id);
  const added = isInCart(product.id);

  return (
    <article className="product-card product-card-clickable">
      <Link
        href={`/shop/${product.id}`}
        className="product-card-overlay"
        aria-label={`View ${product.name} details`}
      />
      <span className="discount">-{product.discount}%</span>
      <button
        type="button"
        aria-label={favorite ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={favorite}
        className={favorite ? "favorite selected" : "favorite"}
        onClick={() => toggleWishlist(product.id)}
      >
        <Icon name="heart" size={19} filled={favorite} />
      </button>
      <div className="product-photo">
        <img src={product.image} alt={product.name} />
      </div>
      <h3>{product.name}</h3>
      <p>{product.subtitle}</p>
      <div className="rating">
        <span>★★★★★</span> {product.rating} ({product.reviews})
      </div>
      <div className="product-bottom">
        <div>
          <strong>{formatPrice(product.price)}</strong>
          <del>{formatPrice(product.oldPrice)}</del>
        </div>
        <button
          type="button"
          className="add-button"
          onClick={() => addToCart(product.id)}
        >
          <Icon name={added ? "check" : "cart"} size={15} />
          {added ? "Added" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}