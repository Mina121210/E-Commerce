"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

const ORDER_STORAGE_KEY = "creatorgear-last-order";

function formatPrice(amount) {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) {
    return "$0";
  }

  return `${numericAmount.toLocaleString("en-US")}`;
}

export default function OrderSuccessPage() {
  const [order, setOrder] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedOrder = sessionStorage.getItem(ORDER_STORAGE_KEY);

      if (savedOrder) {
        setOrder(JSON.parse(savedOrder));
      }
    } catch {
      setOrder(null);
    } finally {
      setLoaded(true);
    }
  }, []);

  if (!loaded) {
    return (
      <main className="order-success-shell">
        <div className="order-success-loading">Preparing your order summary...</div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="order-success-shell">
        <section className="order-success-card order-success-empty">
          <div className="order-success-check">✓</div>
          <h1>No recent order found</h1>
          <p>Place an order first to see its confirmation details here.</p>
          <Link href="/shop" className="order-success-home-button">Explore Products</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="order-success-shell">
      <section className="order-success-card">
        <div className="order-success-confetti" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
        </div>

        <div className="order-success-check-wrap">
          <div className="order-success-check">✓</div>
        </div>

        <h1>Your Order Has Been Placed <span>Successfully!</span></h1>
        <h2>
          Thank you for shopping with <strong>CreatorGear</strong>
          <Icon name="heart" size={17} filled />
        </h2>
        <p className="order-success-message">
          Your order summary is ready. In a live store, an order confirmation email would be sent after the server confirms your order.
        </p>

        <div className="order-success-summary">
          <div className="order-success-detail">
            <span className="order-success-detail-icon"><Icon name="box" size={30} /></span>
            <span className="order-success-label">Order ID</span>
            <strong>{order.orderNumber}</strong>
          </div>
          <div className="order-success-detail">
            <span className="order-success-detail-icon"><Icon name="credit" size={30} /></span>
            <span className="order-success-label">Payment Method</span>
            <strong>{order.paymentMethod}</strong>
          </div>
          <div className="order-success-detail">
            <span className="order-success-detail-icon">$</span>
            <span className="order-success-label">Total Amount</span>
            <strong>{formatPrice(order.total)}</strong>
          </div>
          <div className="order-success-detail">
            <span className="order-success-detail-icon"><Icon name="pin" size={30} /></span>
            <span className="order-success-label">Delivery Address</span>
            <strong>{order.deliveryAddress || "Address not available"}</strong>
          </div>
        </div>

        <div className="order-success-demo-note">
          Demo confirmation only — no payment was processed and no order was transmitted to a store server.
        </div>

        <Link href="/" className="order-success-home-button">
          <Icon name="home" size={18} /> Back to Home
        </Link>
      </section>
    </main>
  );
}