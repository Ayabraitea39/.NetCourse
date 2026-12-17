import { Link, NavLink } from "react-router-dom";
import { Search, Heart, ShoppingBag } from "lucide-react";
import "./Header.css";

const cartCount = 0; // becomes real when we build the cart

function Header() {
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
        <Search size={22} />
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