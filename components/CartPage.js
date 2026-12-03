"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "../data/products";
import { useCart } from "./CartProvider";
import Icon from "./Icon";

const ITEMS_PER_PAGE = 6;
const PRICE_FORMATTER = new Intl.NumberFormat("en-US");

function formatPrice(value) {
  return `${PRICE_FORMATTER.format(value)}`;
}

function getCartProducts(cartItems) {
  const cartProducts = [];

  for (const cartItem of cartItems) {
    const product = products.find((item) => item.id === cartItem.id);

    if (product) {
      cartProducts.push({
        ...product,
        quantity: cartItem.quantity
      });
    }
  }

  return cartProducts;
}

export default function CartPage() {
  const {
    cart,
    changeQuantity,
    removeFromCart,
    toggleWishlist,
    isInWishlist
  } = useCart();

  const [page, setPage] = useState(1);
  const items = getCartProducts(cart);

  let subtotal = 0;
  let itemCount = 0;

  for (const item of items) {
    subtotal += item.price * item.quantity;
    itemCount += item.quantity;
  }

  const pageCount = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleItems = items.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="cart-page">
      <section className="cart-banner">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="breadcrumb-separator">›</span>
          <strong className="breadcrumb-current">Cart</strong>
        </div>
        <h1>Your <span>Shopping</span> Cart</h1>
        <p>Review your items and proceed to checkout.</p>
      </section>

      <div className="cart-layout">
        <section className="cart-grid">
          {items.length === 0 ? (
            <div className="empty-cart">
              <div><Icon name="cart" size={42} /></div>
              <h2>Your cart is empty</h2>
              <p>Looks like you haven’t added any gear yet.</p>
              <Link href="/shop" className="primary-button">Continue Shopping</Link>
            </div>
          ) : (
            visibleItems.map((item) => {
              const favorite = isInWishlist(item.id);

              return (
                <article className="cart-item" key={item.id}>
                  <span className="discount">-{item.discount}%</span>
                  <button
                    type="button"
                    className={favorite ? "favorite selected" : "favorite"}
                    onClick={() => toggleWishlist(item.id)}
                    aria-label={`Toggle ${item.name} in wishlist`}
                    aria-pressed={favorite}
                  >
                    <Icon name="heart" size={19} filled={favorite} />
                  </button>
                  <div className="cart-product-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.subtitle}</p>
                  <div className="rating">
                    <span>★★★★★</span> {item.rating} ({item.reviews})
                  </div>
                  <div className="cart-item-bottom">
                    <div>
                      <strong>{formatPrice(item.price)}</strong>
                      <del>{formatPrice(item.oldPrice)}</del>
                    </div>
                    <div className="quantity">
                      <button
                        type="button"
                        onClick={() => changeQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => changeQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <Icon name="trash" size={17} />
                    </button>
                  </div>
                </article>
              );
            })
          )}

          {pageCount > 1 && (
            <nav className="cart-pagination" aria-label="Shopping cart pages">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
                aria-label="Previous page"
              >
                ‹
              </button>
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
              >
                ›
              </button>
            </nav>
          )}
        </section>

        <aside className="summary">
          <h2><Icon name="box" size={19} />　Order Summary</h2>
          <div className="summary-body">
            <div><span>Subtotal ({itemCount} items)</span><b>{formatPrice(subtotal)}</b></div>
            <div><span>Shipping</span><b className="free">Free</b></div>
            <div><span>Estimated Tax</span><b>$0</b></div>
            <hr />
            <div className="total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
            <Link href="/checkout" className="checkout-button">
              <Icon name="credit" size={17} /> Proceed to Checkout <Icon name="arrow" size={17} />
            </Link>
            <p className="summary-help-label">Need help with your order?</p>
            <Link href="/contact" className="summary-support-button">
              <Icon name="mail" size={18} /> Contact Support <Icon name="arrow" size={17} />
            </Link>
          </div>
          <div className="summary-footer">
            <div className="logo summary-footer-logo">
              <span className="logo-mark">CG</span>
              <span><b>Creator<span>Gear</span></b><small>Gear Up. Create More</small></span>
            </div>
          </div>
        </aside>
      </div>

      <div className="continue-row">
        <Link href="/shop">← Continue Shopping</Link>
        <span>✓ Free shipping on orders over $99</span>
      </div>
    </div>
  );
}