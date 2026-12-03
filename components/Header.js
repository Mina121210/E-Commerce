"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import Icon from "./Icon";

export default function Header() {
  const { count, wishlist } = useCart();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    let enabled = false;

    try {
      enabled = localStorage.getItem("creatorgear-dark-mode") === "true";
    } catch {
      enabled = false;
    }

    setDarkMode(enabled);
    document.body.classList.toggle("dark", enabled);
  }, []);

  function toggleDarkMode() {
    const nextMode = !darkMode;

    setDarkMode(nextMode);
    document.body.classList.toggle("dark", nextMode);

    try {
      localStorage.setItem("creatorgear-dark-mode", String(nextMode));
    } catch {}
  }

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="header">
      <Link href="/" className="logo">
        <span className="logo-mark">CG</span>
        <span>
          <b>Creator<span>Gear</span></b>
          <small>Gear Up. Create More</small>
        </span>
      </Link>

      <button
        type="button"
        className="menu-button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        <Icon name={open ? "close" : "menu"} size={23} />
      </button>

      <nav className={open ? "nav nav-open" : "nav"}>
        <Link
          href="/shop"
          className={pathname === "/shop" ? "active" : ""}
          aria-current={pathname === "/shop" ? "page" : undefined}
          onClick={closeMenu}
        >
          <Icon name="shop" size={16} /> Shop
        </Link>

        <Link href="/#deals" onClick={closeMenu}>
          <Icon name="tag" size={16} /> Deals
        </Link>

        <Link
          href="/"
          className={pathname === "/" ? "active" : ""}
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={closeMenu}
        >
          <Icon name="home" size={16} /> Home
        </Link>

        <Link
          href="/contact"
          className={pathname === "/contact" ? "active" : ""}
          aria-current={pathname === "/contact" ? "page" : undefined}
          onClick={closeMenu}
        >
          <Icon name="mail" size={16} /> Contact
        </Link>
      </nav>

      <div className="header-icons">
        <Link
          href="/wishlist"
          className="wishlist-header-link"
          aria-label={`Wishlist, ${wishlist.length} saved items`}
        >
          <Icon name="heart" size={21} />
          {wishlist.length > 0 && <i>{wishlist.length}</i>}
        </Link>

        <Link href="/cart" className="cart-link" aria-label={`Cart, ${count} items`}>
          <Icon name="cart" size={21} />
          <i>{count}</i>
        </Link>

        <button
          type="button"
          className="moon theme-toggle"
          onClick={toggleDarkMode}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Light mode" : "Dark mode"}
        >
          <Icon name={darkMode ? "sun" : "moon"} size={17} />
        </button>
      </div>
    </header>
  );
}