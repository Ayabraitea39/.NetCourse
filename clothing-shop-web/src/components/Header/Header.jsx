import { Link, NavLink } from "react-router-dom";
import { Heart, ShoppingBag,User } from "lucide-react";
import "./Header.css";
import { useCart } from "../../pages/Cart/CartContext";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const { count: cartCount } = useCart();
  const { user, logout } = useAuth();
  return (
    <header className="site-header">
      <Link to="/" className="logo">
        Rare clothes. Real days
      </Link>

      <nav className="nav">
        <NavLink to="/shop">Shop all</NavLink>
        <a href="#story">Our story</a>
      </nav>

      <div className="header-icons">
{user ? (
  <div className="user-menu">
    <span className="user-hello">
      Hi, <strong>{user.fullName.split(" ")[0]}</strong>
    </span>
    <button type="button" className="logout-btn" onClick={logout}>
      Log out
    </button>
  </div>
) : (
  <Link to="/signup" aria-label="Account">
    <User size={22} />
  </Link>
)}
  <Heart size={22} />
  <Link to="/cart" className="cart-link">
    <ShoppingBag size={22} />
    {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
  </Link>
</div>
    </header>
  );
}

export default Header;