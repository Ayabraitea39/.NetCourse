import { Link } from "react-router-dom";
import { ArrowDownRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero">
      <div>

        <h1>
          Good clothes.
          <br />
          <em>Better days.</em>
        </h1>
        <p>
Relaxed fits, natural textures, and timeless design. Everyday pieces you’ll love to live in.
        </p>
        <Link to="/shop" className="btn">
          Shop the collection <ArrowDownRight size={18} />
        </Link>
      </div>

      <div className="hero-image">
        <img src="/images/landing/hero-section.png" alt="Everyday clothing lookbook" />
      </div>
    </section>
  );
}

export default Hero;