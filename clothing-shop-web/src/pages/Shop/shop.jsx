import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus,ArrowLeft } from "lucide-react";
import { API_URL } from "../../config";
import "./Shop.css";

const CATEGORIES = [
  { label: "All", id: null },
  { label: "T-shirts", id: 1 },
  { label: "Pants", id: 2 },
  { label: "Jackets", id: 3 },
];

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get("categoryId");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const url = categoryId
      ? `${API_URL}/api/products?categoryId=${categoryId}`
      : `${API_URL}/api/products`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch(() => setError("Could not load products."))
      .finally(() => setLoading(false));
  }, [categoryId]);

  function selectCategory(id) {
    if (id === null) setSearchParams({});
    else setSearchParams({ categoryId: id });
  }

  return (
    <section className="shop">
      <Link to="/" className="back-link">
  <ArrowLeft size={20} /> Back to home
</Link>
      <div className="shop-top">
        <h1>Shop the collection</h1>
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

              <button className="add-btn" disabled={p.stock === 0}>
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