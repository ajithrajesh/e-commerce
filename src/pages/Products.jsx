import { useEffect, useState, useContext } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/Cartcontext";
import { WishlistContext } from "../context/WishlistContext";
import { AuthContext } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  const [brandFilter, setBrandFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [qtyMap, setQtyMap] = useState({});

  const { cart, setCart } = useContext(CartContext);
  const { wishlist, setWishlist } = useContext(WishlistContext);
  const { user } = useContext(AuthContext);

  const PRODUCTS_PER_PAGE = 8;
  const category = searchParams.get("category");
  const searchQuery = searchParams.get("search");

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, searchQuery, brandFilter, priceFilter, sortOrder]);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:3001/products");
    setProducts(res.data);
  };

  let filteredProducts = [...products];

  if (category) {
    filteredProducts = filteredProducts.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (searchQuery) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  if (brandFilter) {
    filteredProducts = filteredProducts.filter(
      (p) => p.brand === brandFilter
    );
  }

  if (priceFilter) {
    const [min, max] = priceFilter.split("-").map(Number);
    filteredProducts = filteredProducts.filter(
      (p) => p.price >= min && p.price <= max
    );
  }

  if (sortOrder === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  const addToCart = (product) => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    if (cart.some((c) => c.id === product.id)) return;

    const qty = qtyMap[product.id] || 1;
    const updated = [...cart, { ...product, quantity: qty }];
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    toast.success("Added to cart ");
  };

  const isInCart = (id) => cart.some((c) => c.id === id);

  const toggleWishlist = (product) => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    const exists = wishlist.some((w) => w.id === product.id);
    let updated;

    if (exists) {
      updated = wishlist.filter((w) => w.id !== product.id);
      toast.info("Removed from wishlist");
    } else {
      updated = [...wishlist, product];
      toast.success("Added to wishlist ");
    }

    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const isWishlisted = (id) =>
    wishlist.some((w) => w.id === id);

  const changeQty = (id, delta) => {
    setQtyMap((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta),
    }));
  };

  const brands = [...new Set(products.map((p) => p.brand))];

  return (
    <div className="products-page">
      <h2>{category || "All"} Shoes</h2>

      <div className="filter-section">
        <div>
          <label>Brand</label>
          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
          >
            <option value="">All</option>
            {brands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Price</label>
          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="0-2000">0 - 2000</option>
            <option value="2001-3500">2001 - 3500</option>
            <option value="3501-5000">3501 - 5000</option>
          </select>
        </div>

        <div>
          <label>Sort</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="">Default</option>
            <option value="low-high">Price: Low → High</option>
            <option value="high-low">Price: High → Low</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {paginatedProducts.length === 0 && <p>No products found</p>}

        {paginatedProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <FontAwesomeIcon
              icon={faHeart}
              className={`wishlist-icon ${
                isWishlisted(product.id) ? "active" : ""
              }`}
              onClick={() => toggleWishlist(product)}
            />

            
            <Link to={`/product/${product.id}`}>
              <img src={product.image} alt={product.name} />
            </Link>

            <h4>{product.name}</h4>
            <p>{product.brand}</p>
            <p>₹{product.price}</p>

            <div className="qty-box">
              <button onClick={() => changeQty(product.id, -1)}>-</button>
              <span>{qtyMap[product.id] || 1}</span>
              <button onClick={() => changeQty(product.id, 1)}>+</button>
            </div>

            <button
              className="add-cart-btn"
              disabled={isInCart(product.id)}
              onClick={() => addToCart(product)}
            >
              {isInCart(product.id) ? "In Cart" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Products;
