
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const [navSticky, setNavSticky] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartTotal,
  } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setNavSticky(window.scrollY >= 120);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const hasUnpricedProducts = cart.some((item) => item.price <= 0);

  return (
    <>
      <header className={`navbar ${navSticky ? "nav-sticky" : ""}`}>
        <Link to="/" className="brand-logo">
          <svg viewBox="0 0 100 45" aria-hidden="true">
            <path d="M8 20 L50 2 L92 20" />
          </svg>
          <span>ART</span>
          <span>HOME</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/#collections">
            Collections <span className="nav-arrow">⌄</span>
          </Link>
          <Link to="/our-story">Our Story</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/#contact">Contact</Link>
        </nav>

        <div className="nav-actions">

          <button
            className="ask-ai-btn"
            onClick={() => {
              // We'll connect the AI assistant here
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3a9 9 0 0 0-9 9v7l4-2.5A9 9 0 1 0 12 3Z" />
              <path d="M9 12h.01M12 12h.01M15 12h.01" />
            </svg>
            <span>Ask AI</span>
          </button>
          
         <button
            aria-label={`Shopping cart, ${cartCount} items`}
            className="nav-icon bag-icon"
            onClick={() => setCartOpen(true)}
           >
            <svg
              viewBox="0 0 24 24"
              width="27"
              height="27"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1.5" />
              <circle cx="19" cy="21" r="1.5" />
              <path d="M1 2h3l3.2 13.2a2 2 0 0 0 2 1.5h9.5a2 2 0 0 0 2-1.6L23 7H5" />
              <path d="M8 10h13M9 14h11M10 7l1.5 9M16 7l-.5 9" />
            </svg>

            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </button>

        </div>
      </header>

      {/* CART BACKDROP */}
      {cartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* SLIDE-OUT CART */}
      <aside className={`cart-drawer ${cartOpen ? "cart-open" : ""}`}>
        <div className="cart-drawer-header">
          <div>
            <h2>Your Shopping Bag</h2>
            <p>{cartCount} {cartCount === 1 ? "item" : "items"}</p>
          </div>

          <button
            className="cart-close"
            onClick={() => setCartOpen(false)}
            aria-label="Close shopping cart"
          >
            ×
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <span className="empty-bag-icon">♧</span>
              <h3>Your bag is waiting</h3>
              <p>Discover something beautiful in our gallery.</p>

              <Link
                to="/gallery"
                className="cart-shop-btn"
                onClick={() => setCartOpen(false)}
              >
                Explore Gallery
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>

                  <span className="cart-item-price">
                    {item.price > 0
                      ? `KSh ${item.price.toLocaleString()}`
                      : "Price to be added"}
                  </span>

                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <strong>
                {hasUnpricedProducts
                  ? "To be confirmed"
                  : `KSh ${cartTotal.toLocaleString()}`}
              </strong>
            </div>

            <p>
              Delivery charges and final pricing will be confirmed before
              checkout.
            </p>

            <button className="cart-checkout-btn" disabled>
              Checkout coming soon
            </button>

            <button
              className="continue-shopping"
              onClick={() => setCartOpen(false)}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

export default Navbar;
