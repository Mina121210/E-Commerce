"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { products } from "../data/products";
import { useCart } from "./CartProvider";
import Icon from "./Icon";

const governorates = {
  Cairo: ["Nasr City", "New Cairo", "Maadi", "Heliopolis", "Downtown", "Shubra"],
  Giza: ["Dokki", "Mohandessin", "Haram", "Faisal", "6th of October", "Sheikh Zayed"],
  Alexandria: ["Sidi Gaber", "Smouha", "Miami", "Montaza", "Agami"],
  Qalyubia: ["Banha", "Shubra El-Kheima", "Qalyub", "Obour"],
  Gharbia: ["Tanta", "Mahalla El-Kubra", "Zefta"],
  Dakahlia: ["Mansoura", "Mit Ghamr", "Talkha"],
  "Red Sea": ["Hurghada", "Safaga", "Marsa Alam"],
  "South Sinai": ["Sharm El-Sheikh", "Dahab", "Nuweiba"],
  "North Sinai": ["Arish", "Bir El-Abd"],
  Aswan: ["Aswan", "Kom Ombo", "Edfu"],
  Luxor: ["Luxor", "Esna", "Armant"],
  Sohag: ["Sohag", "Akhmim", "Girga", "Tahta"],
  Assiut: ["Assiut", "Abnoub", "Manfalut"],
  Minya: ["Minya", "Mallawi", "Beni Mazar"],
  "Beni Suef": ["Beni Suef", "Nasser", "Ihnasia"],
  Fayoum: ["Fayoum", "Sanhour", "Tamiya"],
  Ismailia: ["Ismailia", "Fayed", "Qantara"],
  Suez: ["Suez", "Ain Sokhna"],
  "Port Said": ["Port Said", "Port Fouad"],
  Damietta: ["Damietta", "New Damietta", "Faraskour"],
  "Kafr El-Sheikh": ["Kafr El-Sheikh", "Desouk", "Baltim"],
  Beheira: ["Damanhur", "Kafr El-Dawwar", "Rashid"],
  Sharqia: ["Zagazig", "10th of Ramadan", "Belbeis"],
  "New Valley": ["Kharga", "Dakhla"],
  Matrouh: ["Marsa Matrouh", "El Alamein", "Sallum"],
};

const paymentMethods = [
  {
    id: "cash",
    title: "Cash on Delivery",
    subtitle: "Pay when you receive",
    icon: "wallet",
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    subtitle: "Visa, Mastercard",
    icon: "credit",
  },
  {
    id: "bank",
    title: "Bank Transfer",
    subtitle: "Pay via bank transfer",
    icon: "bank",
  },
  {
    id: "paypal",
    title: "PayPal",
    subtitle: "Pay securely with PayPal",
    icon: "paypal",
  },
];

const paymentNames = {
  cash: "Cash on Delivery",
  card: "Credit / Debit Card",
  bank: "Bank Transfer",
  paypal: "PayPal",
};

const priceFormatter = new Intl.NumberFormat("en-US");

function formatPrice(amount) {
  return `$${priceFormatter.format(amount)}`;
}

export default function CheckoutPage() {
  const { cart, cartLoaded, clearCart } = useCart();
  const router = useRouter();

  const [payment, setPayment] = useState("cash");
  const [governorate, setGovernorate] = useState("");
  const [city, setCity] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  const items = [];

  for (const line of cart) {
    const product = products.find((entry) => entry.id === line.id);

    if (product) {
      items.push({
        ...product,
        quantity: line.quantity,
      });
    }
  }

  let total = 0;
  let itemCount = 0;

  for (const item of items) {
    total += item.price * item.quantity;
    itemCount += item.quantity;
  }

  function handleGovernorateChange(event) {
    setGovernorate(event.target.value);
    setCity("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!acceptedTerms) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const currentDate = new Date();
    const datePart = currentDate.toISOString().slice(0, 10).replaceAll("-", "");
    const randomNumber = Math.floor(100 + Math.random() * 900);
    const orderNumber = `CG-${datePart}-${randomNumber}`;

    const addressParts = [
      formData.get("address"),
      formData.get("apartment"),
      formData.get("city"),
      formData.get("governorate"),
      "Egypt",
    ];

    const deliveryAddress = addressParts
      .filter((part) => Boolean(part))
      .join(", ");

    const orderSummary = {
      orderNumber,
      paymentMethod: paymentNames[payment],
      total,
      deliveryAddress,
      itemCount,
      createdAt: currentDate.toISOString(),
    };

    try {
      sessionStorage.setItem(
        "creatorgear-last-order",
        JSON.stringify(orderSummary)
      );
    } catch {}

    clearCart();
    router.push("/order-success");
  }

  if (!cartLoaded) {
    return (
      <main className="checkout-shell">
        <p className="checkout-loading">Loading your order...</p>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="checkout-shell">
        <section className="checkout-empty">
          <div className="page-breadcrumb checkout-breadcrumb">
            <Link href="/cart">Cart</Link>
            <span>›</span>
            <strong className="breadcrumb-current" aria-current="page">
              Checkout
            </strong>
          </div>

          <div><Icon name="cart" size={42} /></div>
          <h1>Your cart is empty</h1>
          <p>Add some creator gear before checking out.</p>
          <Link href="/shop" className="checkout-primary-button">
            Explore Products
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-shell">
      <form className="checkout-card" onSubmit={handleSubmit}>
        <div className="page-breadcrumb checkout-breadcrumb">
          <Link href="/cart">Cart</Link>
          <span>›</span>
          <strong className="breadcrumb-current" aria-current="page">
            Checkout
          </strong>
        </div>

        <header className="checkout-heading">
          <span className="checkout-heading-icon">
            <Icon name="cart" size={42} />
          </span>
          <div>
            <h1>Checkout</h1>
            <p>Complete your order and get your gear</p>
          </div>
        </header>

        <section className="checkout-section">
          <h2 className="checkout-shipping-title">
            <span><Icon name="pin" size={25} /></span> Shipping Information
          </h2>

          <div className="checkout-fields-grid">
            <label className="checkout-field">
              <span><Icon name="user" size={17} /></span>
              <input name="fullName" autoComplete="name" placeholder="Full Name *" required />
            </label>

            <label className="checkout-field">
              <span><Icon name="mail" size={17} /></span>
              <input name="email" type="email" autoComplete="email" placeholder="Email Address *" required />
            </label>

            <label className="checkout-field">
              <span><Icon name="phone" size={17} /></span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Phone Number *"
                pattern="[0-9+()\s-]{8,20}"
                title="Enter a valid phone number"
                required
              />
            </label>

            <label className="checkout-field">
              <span><Icon name="pin" size={17} /></span>
              <select
                name="governorate"
                value={governorate}
                onChange={handleGovernorateChange}
                required
              >
                <option value="">Governorate *</option>
                {Object.keys(governorates).sort().map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>

            <label className="checkout-field">
              <span><Icon name="pin" size={17} /></span>
              <select
                name="city"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                disabled={!governorate}
                required
              >
                <option value="">City *</option>
                {(governorates[governorate] || []).map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>

            <label className="checkout-field">
              <span><Icon name="box" size={17} /></span>
              <input
                name="postalCode"
                inputMode="numeric"
                placeholder="Postal Code *"
                pattern="[0-9]{4,10}"
                title="Enter a valid postal code"
                required
              />
            </label>

            <label className="checkout-field checkout-field-tall">
              <span><Icon name="home" size={17} /></span>
              <textarea
                name="address"
                autoComplete="street-address"
                placeholder={"Address *\nStreet, Building, Area..."}
                required
              />
            </label>

            <label className="checkout-field checkout-field-tall">
              <span><Icon name="box" size={17} /></span>
              <textarea
                name="apartment"
                placeholder="Apartment / Floor (Optional)"
              />
            </label>

            <label className="checkout-field checkout-field-tall">
              <span><Icon name="box" size={17} /></span>
              <textarea
                name="notes"
                placeholder={"Notes (Optional)\nAny special notes..."}
              />
            </label>
          </div>
        </section>

        <section className="checkout-section checkout-payment-section">
          <h2 className="checkout-payment-title">
            <span><Icon name="credit" size={29} /></span> Payment Method
          </h2>

          <div className="checkout-payment-options">
            {paymentMethods.map((method) => (
              <button
                className={`checkout-payment-option ${payment === method.id ? "selected" : ""}`}
                type="button"
                key={method.id}
                aria-pressed={payment === method.id}
                onClick={() => setPayment(method.id)}
              >
                <span className="checkout-radio">
                  {payment === method.id ? "●" : ""}
                </span>
                <span className={`checkout-payment-logo payment-${method.id}`}>
                  <Icon name={method.icon} size={25} />
                </span>
                <strong>{method.title}</strong>
                <small>{method.subtitle}</small>
              </button>
            ))}
          </div>

          {payment === "cash" && (
            <div className="checkout-payment-details">
              <div className="checkout-detail-illustration cash-illustration">
                <Icon name="wallet" size={48} />
                <span><Icon name="check" size={15} /></span>
              </div>
              <div className="checkout-detail-copy">
                <h3>Cash on Delivery</h3>
                <p>
                  Pay in cash when your order arrives. Please make sure someone is available to receive the package and payment.
                </p>
                <div className="checkout-detail-note">
                  No advance payment is required for this demo option.
                </div>
              </div>
            </div>
          )}

          {payment === "card" && (
            <div className="checkout-payment-details">
              <div className="checkout-detail-illustration card-illustration">
                <Icon name="credit" size={48} />
                <span><Icon name="check" size={15} /></span>
              </div>
              <div className="checkout-detail-copy">
                <h3>Card Details</h3>
                <p>
                  Enter test details to preview the checkout form. This demo does not process or store card information.
                </p>
                <div className="checkout-card-fields">
                  <label className="checkout-field">
                    <span><Icon name="credit" size={17} /></span>
                    <input
                      name="cardNumber"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="Card Number *"
                      pattern="[0-9 ]{13,23}"
                      required
                    />
                  </label>

                  <label className="checkout-field">
                    <span><Icon name="user" size={17} /></span>
                    <input
                      name="cardholder"
                      autoComplete="off"
                      placeholder="Cardholder Name *"
                      required
                    />
                  </label>

                  <label className="checkout-field">
                    <span><Icon name="calendar" size={17} /></span>
                    <input
                      name="expiry"
                      placeholder="Expiry Date (MM/YY) *"
                      pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                      title="Use MM/YY format"
                      required
                    />
                  </label>

                  <label className="checkout-field">
                    <span><Icon name="shield" size={17} /></span>
                    <input
                      name="cvv"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="CVV *"
                      pattern="[0-9]{3,4}"
                      required
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {payment === "bank" && (
            <div className="checkout-payment-details">
              <div className="checkout-detail-illustration bank-illustration">
                <Icon name="bank" size={46} />
                <span><Icon name="check" size={15} /></span>
              </div>
              <div className="checkout-detail-copy">
                <h3>Bank Transfer Details</h3>
                <p>
                  For a real store, verified bank details and payment confirmation instructions would appear here.
                </p>
                <div className="checkout-bank-grid">
                  <div>
                    <Icon name="bank" size={19} />
                    <span className="checkout-bank-copy">
                      <b>Bank Name</b>
                      <small>Example Bank (Demo)</small>
                    </span>
                  </div>
                  <div>
                    <Icon name="credit" size={19} />
                    <span className="checkout-bank-copy">
                      <b>Account Number</b>
                      <small>Not configured</small>
                    </span>
                  </div>
                  <div>
                    <Icon name="user" size={19} />
                    <span className="checkout-bank-copy">
                      <b>Account Name</b>
                      <small>CreatorGear Store (Demo)</small>
                    </span>
                  </div>
                  <div>
                    <Icon name="shield" size={19} />
                    <span className="checkout-bank-copy">
                      <b>IBAN</b>
                      <small>Not configured</small>
                    </span>
                  </div>
                </div>
                <div className="checkout-detail-note">
                  Do not transfer money using these sample details. Replace them with verified store banking information before launch.
                </div>
              </div>
            </div>
          )}

          {payment === "paypal" && (
            <div className="checkout-payment-details">
              <div className="checkout-detail-illustration paypal-illustration">
                <Icon name="paypal" size={50} />
                <span><Icon name="check" size={15} /></span>
              </div>
              <div className="checkout-detail-copy">
                <h3>PayPal Checkout</h3>
                <p>
                  PayPal needs a merchant account and an approved payment integration before real payments can be accepted.
                </p>
                <label className="checkout-field">
                  <span><Icon name="mail" size={17} /></span>
                  <input
                    name="paypalEmail"
                    type="email"
                    placeholder="PayPal account email (optional)"
                  />
                </label>
                <div className="checkout-detail-note">
                  No PayPal account is connected. Selecting this option will not charge your account.
                </div>
              </div>
            </div>
          )}
        </section>

        <div className="checkout-security-total">
          <div>
            <span className="checkout-shield"><Icon name="shield" size={19} /></span>
            <strong>Checkout Preview</strong>
            <small>Demo interface · No payment processing</small>
          </div>
          <div className="checkout-total-divider" />
          <div className="checkout-total">
            <span>Total Amount:</span>
            <strong>{formatPrice(total)}</strong>
          </div>
        </div>

        <label className="checkout-terms">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(event) => setAcceptedTerms(event.target.checked)}
            required
          />
          <span>I agree to the Terms of Service and Return Policy</span>
        </label>

        <button
          className="checkout-place-order"
          type="submit"
          disabled={!acceptedTerms}
        >
          <Icon name="credit" size={18} /> Place Order
          <b><Icon name="arrow" size={17} /></b>
        </button>

        <p className="checkout-demo-disclaimer">
          Demo only: this form does not submit personal or payment details to a server.
        </p>
      </form>
    </main>
  );
}