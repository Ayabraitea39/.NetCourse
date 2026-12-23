import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Plus, ArrowLeft } from "lucide-react";
import { API_URL } from "../../config";
import { useCart } from "../Cart/CartContext";
import "./Shop.css";

const CATEGORIES = [
  { label: "All", id: null },
  { label: "T-shirts", id: 1 },
  { label: "Pants", id: 2 },
  { label: "Jackets", id: 3 },
];

function Shop() {
  const { addItem } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get("categoryId");
  const search = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const params = new URLSearchParams();
    if (categoryId) params.set("categoryId", categoryId);
    if (search) params.set("search", search);
    const query = params.toString();

    fetch(`${API_URL}/api/products${query ? `?${query}` : ""}`)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch(() => setError("Could not load products."))
      .finally(() => setLoading(false));
  }, [categoryId, search]);

  function selectCategory(id) {
    const next = {};
    if (id !== null) next.categoryId = id;
    if (search) next.search = search;
    setSearchParams(next);
  }

  function changeSearch(value) {
    const next = {};
    if (categoryId) next.categoryId = categoryId;
    if (value) next.search = value;
    setSearchParams(next, { replace: true });
  }

  return (
    <section className="shop">
    <div className="shop-top">
  <div className="title-row">
    <Link to="/" className="back-link" aria-label="Back to home">
      <ArrowLeft size={36} />
    </Link>
    <h1>Shop the collection</h1>
  </div>

  <input
    className="shop-search"
    type="search"
    placeholder="Search products..."
    value={search}
    onChange={(e) => changeSearch(e.target.value)}
  />

  <div className="pills">
    {CATEGORIES.map((c) => {
      const active =
        (c.id === null && !categoryId) || String(c.id) === categoryId;
      return (
        <button
          key={c.label}
          className={active ? "pill active" : "pill"}
          onClick={() => selectCategory(c.id)}
        >
          {c.label}
        </button>
      );
    })}
  </div>
</div>

      {loading && <p className="shop-msg">Loading...</p>}
      {error && <p className="shop-msg">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="shop-msg">
          No products found{search ? ` for "${search}"` : ""}.
        </p>
      )}

      {!loading && !error && (
        <div className="product-grid">
          {products.map((p) => (
            <article className="product-card" key={p.id}>
              <div className="product-image">
                <img src={`${API_URL}${p.imageUrl}`} alt={p.name} />
              </div>

              <div className="product-info">
                <h3>{p.name}</h3>
                <span className="product-price">${p.price.toFixed(0)}</span>
              </div>
              <p className="product-category">{p.categoryName}</p>

              <button
                className="add-btn"
                disabled={p.stock === 0}
                onClick={() => addItem(p)}
              >
                {p.stock === 0 ? "Out of stock" : "Add to bag"}
                <Plus size={18} />
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Shop;