"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { categories, products } from "../data/products";
import ProductCard from "./ProductCard";
import Icon from "./Icon";

const BRANDS = ["Sony", "Sigma", "RODE", "Godox", "Other"];
const CATEGORY_ICONS = ["box", "camera", "headphones", "lightbulb", "monitor", "grid"];
const SORT_OPTIONS = ["popular", "rating", "price-low", "price-high", "discount"];
const ITEMS_PER_PAGE = 9;

function formatPrice(value) {
  return value.toLocaleString("en-US");
}

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2500);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");
    const requestedSort = params.get("sort");

    const isValidCategory =
      requestedCategory === "All" ||
      categories.some((item) => item.name === requestedCategory);

    if (requestedCategory && isValidCategory) {
      setCategory(requestedCategory);
    }

    if (SORT_OPTIONS.includes(requestedSort)) {
      setSort(requestedSort);
    }
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const matchingProducts = products.filter((product) => {
      const searchableText = [
        product.name,
        product.subtitle,
        product.brand,
        product.category
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(normalizedSearch);
      const matchesCategory = category === "All" || product.category === category;
      const matchesBrand =
        selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
      const matchesRating = Number(product.rating) >= minRating;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesRating
      );
    });

    if (sort === "price-low") {
      return [...matchingProducts].sort((first, second) => first.price - second.price);
    }

    if (sort === "price-high") {
      return [...matchingProducts].sort((first, second) => second.price - first.price);
    }

    if (sort === "rating") {
      return [...matchingProducts].sort(
        (first, second) => Number(second.rating) - Number(first.rating)
      );
    }

    if (sort === "discount") {
      return [...matchingProducts].sort(
        (first, second) => second.discount - first.discount
      );
    }

    return matchingProducts;
  }, [search, category, selectedBrands, minPrice, maxPrice, minRating, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  function toggleBrand(brand) {
    setSelectedBrands((currentBrands) =>
      currentBrands.includes(brand)
        ? currentBrands.filter((item) => item !== brand)
        : [...currentBrands, brand]
    );
    setPage(1);
  }

  function chooseCategory(value) {
    setCategory(value);
    setPage(1);
  }

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setSelectedBrands([]);
    setMinPrice(0);
    setMaxPrice(2500);
    setMinRating(0);
    setSort("popular");
    setPage(1);
  }

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <div className="shop-breadcrumb">
          <Link href="/">Home</Link>
          <span>›</span>
          <strong className="breadcrumb-current">Shop</strong>
        </div>
        <h1>Shop Our <span>Products</span></h1>
        <p>
          Discover premium gear for creators, professionals,
          <br className="desktop-break" /> and enthusiasts.
        </p>
        <div className="shop-search">
          <span><Icon name="search" size={18} /></span>
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search for products..."
            aria-label="Search products"
          />
        </div>
      </section>

      <div className="shop-layout">
        <aside className="shop-sidebar">
          <section className="filter-panel">
            <h2>Categories</h2>
            <button
              type="button"
              className={category === "All" ? "category-filter active" : "category-filter"}
              onClick={() => chooseCategory("All")}
            >
              <Icon name="shop" size={16} />
              <span>All Products</span>
            </button>
            {categories.map((item, index) => (
              <button
                type="button"
                key={item.name}
                className={category === item.name ? "category-filter active" : "category-filter"}
                onClick={() => chooseCategory(item.name)}
              >
                <span className="category-symbol">
                  <Icon name={CATEGORY_ICONS[index] || "tag"} size={16} />
                </span>
                <span>{item.name}</span>
              </button>
            ))}
          </section>

          <section className="filter-panel">
            <h2>Price Range</h2>
            <div className="price-values">
              <span>${formatPrice(minPrice)}</span>
              <span>${formatPrice(maxPrice)}</span>
            </div>
            <label className="range-label">
              Minimum price
              <input
                type="range"
                min="0"
                max="2500"
                step="10"
                value={minPrice}
                onChange={(event) => {
                  setMinPrice(Math.min(Number(event.target.value), maxPrice));
                  setPage(1);
                }}
              />
            </label>
            <label className="range-label">
              Maximum price
              <input
                type="range"
                min="0"
                max="2500"
                step="10"
                value={maxPrice}
                onChange={(event) => {
                  setMaxPrice(Math.max(Number(event.target.value), minPrice));
                  setPage(1);
                }}
              />
            </label>
          </section>

          <section className="filter-panel">
            <h2>Brand</h2>
            {BRANDS.map((brand) => (
              <label className="check-filter" key={brand}>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                />
                {brand}
              </label>
            ))}
          </section>

          <section className="filter-panel">
            <h2>Rating</h2>
            {[5, 4, 3].map((rating) => (
              <label className="check-filter rating-check" key={rating}>
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === rating}
                  onChange={() => {
                    setMinRating(rating);
                    setPage(1);
                  }}
                />
                <span className="stars">★★★★★</span>
                <span>{rating} & Up</span>
              </label>
            ))}
            <button
              type="button"
              className="clear-rating"
              onClick={() => {
                setMinRating(0);
                setPage(1);
              }}
            >
              Clear rating
            </button>
          </section>

          <button type="button" className="reset-filters" onClick={resetFilters}>
            Reset all filters
          </button>
        </aside>

        <section className="shop-results">
          <div className="shop-toolbar">
            <p>
              Showing <b>{filteredProducts.length ? startIndex + 1 : 0}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)}</b>{" "}
              of <b>{filteredProducts.length}</b> products
            </p>
            <label>
              Sort by:
              <select
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  setPage(1);
                }}
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Top Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </label>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid shop-product-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="shop-empty">
              <h2>No products found</h2>
              <p>Try changing your search or filters.</p>
              <button type="button" onClick={resetFilters}>Clear filters</button>
            </div>
          )}

          {pageCount > 1 && (
            <nav className="pagination" aria-label="Product pages">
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
                  className={currentPage === number ? "current" : ""}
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
        </section>
      </div>
    </main>
  );
}