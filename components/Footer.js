"use client";

import { useState } from "react";
import Icon from "./Icon";

const footerGroups = [
  {
    title: "Explore",
    links: ["Home", "Shop All", "New Arrivals", "Best Sellers", "Special Deals"],
  },
  {
    title: "Customer Care",
    links: [
      "Help Center",
      "FAQs",
      "Shipping Information",
      "Returns & Exchanges",
      "Contact Support",
    ],
  },
];

export default function Footer() {
  const [selected, setSelected] = useState("");

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand-column">
          <div className="logo footer-logo">
            <span className="logo-mark">CG</span>
            <span>
              <b>Creator<span>Gear</span></b>
              <small>Gear Up. Create More</small>
            </span>
          </div>

          <div className="socials">
            <a href="#youtube" aria-label="YouTube">
              <Icon name="youtube" size={25} strokeWidth={1.9} />
            </a>
            <a href="#instagram" aria-label="Instagram">
              <Icon name="instagram" size={25} strokeWidth={1.9} />
            </a>
            <a href="#facebook" aria-label="Facebook">
              <Icon name="facebook" size={25} strokeWidth={1.9} />
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              <Icon name="linkedin" size={25} strokeWidth={1.9} />
            </a>
          </div>
        </div>

        {footerGroups.map((group) => (
          <div className="footer-link-group" key={group.title}>
            <h3>{group.title}</h3>

            <div className="footer-link-list">
              {group.links.map((label) => (
                <button
                  key={label}
                  type="button"
                  className={
                    selected === label
                      ? "footer-text-link selected"
                      : "footer-text-link"
                  }
                  onClick={() => setSelected(label)}
                  aria-pressed={selected === label}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="footer-image" aria-hidden="true" />
      </div>

      <div className="copyright">Designed & Developed By Mina Morcos</div>
    </footer>
  );
}