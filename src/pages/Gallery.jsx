import React, { useState, useEffect, useRef, useMemo } from "react";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useAssistant } from "../context/AssistantContext";

const products = [
  {
    id: 1,
    name: "Beaded Necklace",
    category: "Bead Art",
    price: 0,
    image: "/images/beaded-necklace.jpg",
  },
  {
    id: 2,
    name: "Handcrafted Bracelet",
    category: "Bracelets",
    price: 0,
    image: "/images/beaded-bracelet.jpg",
  },
  {
    id: 3,
    name: "Thread Art Piece",
    category: "Thread Art",
    price: 0,
    image: "/images/thread-art.jpg",
  },
  {
    id: 4,
    name: "Maasai Sandals",
    category: "Maasai Sandals",
    price: 0,
    image: "/images/maasai-sandals.jpg",
  },
  {
    id: 5,
    name: "Beaded Belt",
    category: "Belts",
    price: 0,
    image: "/images/beaded-belt.jpg",
  },
  {
    id: 6,
    name: "Handmade Beadwork",
    category: "Bead Art",
    price: 0,
    image: "/images/handmade-beadwork.jpg",
  },
];

const categoryNames = [
  "All Products",
  "Bead Art",
  "Bracelets",
  "Thread Art",
  "Maasai Sandals",
  "Belts",
];



function ProductCard({ product, addToCart }) {
  const { openAssistant } = useAssistant();

  return (
    <article className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p className="product-category">
          {product.category}
        </p>

        <div className="product-purchase">

          <p className="product-price">
            Price to be added
          </p>

          <div className="product-actions">

          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              width="15"
              height="15"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
            </svg>
            Add to Cart
          </button>

            <button
              className="ask-ai-btn"
              onClick={() => openAssistant(product)}
            >
              <svg viewBox="0 0 24 24"
               fill="none" 
               stroke="currentColor"
              strokeWidth="1.8" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              width="15" height="15">
              <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
</svg>
              Ask AI
            </button>

          </div>

        </div>
      </div>

    </article>
  );
}



function CategoryCarousel({ title, categoryProducts, addToCart }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Watch when the carousel enters and leaves the screen
  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(viewport);

    return () => observer.disconnect();
  }, []);

  // Animate products continuously from right to left
  useEffect(() => {
    if (!isVisible) return;

    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) return;

    let offset = 0;
    let animationFrame;

    const firstGroup = track.querySelector(".carousel-group");

    const animate = () => {
      const groupWidth = firstGroup.offsetWidth;

      if (groupWidth > 0) {
        offset -= 0.5;

        if (Math.abs(offset) >= groupWidth) {
          offset = 0;
        }

        track.style.transform = `translate3d(${offset}px, 0, 0)`;

        const viewportRect = viewport.getBoundingClientRect();
        const center = viewportRect.left + viewportRect.width / 2;

        track.querySelectorAll(".product-card").forEach((card) => {
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;

          const distance = Math.abs(center - cardCenter);
          const strength = Math.max(
            0,
            1 - distance / (viewportRect.width * 0.65)
          );

          const scale = 0.86 + strength * 0.20;

          card.style.transform = `scale(${scale})`;
          card.style.opacity = 0.72 + strength * 0.28;
          card.style.zIndex = Math.round(strength * 10);
        });
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, categoryProducts]);

  // Repeat products to keep the carousel moving seamlessly.
  // We will replace these temporary repeats as more products are added.
  const loopProducts =
    categoryProducts.length >= 5
      ? categoryProducts
      : Array.from(
          { length: 5 },
          (_, index) => categoryProducts[index % categoryProducts.length]
        );

  return (
    <section
      className="gallery-category-section"
      id={`category-${title.toLowerCase().replaceAll(" ", "-")}`}
    >

      <div className="category-heading">
        <h2>{title}</h2>
        <span></span>
      </div>

      <div className="carousel-viewport" ref={viewportRef}>

        <div className="carousel-track" ref={trackRef}>

          {[0, 1].map((group) => (
            <div
              className="carousel-group"
              key={group}
              aria-hidden={group === 1}
            >
              {loopProducts.map((product, index) => (
                <ProductCard
                  key={`${group}-${product.id}-${index}`}
                  product={product}
                  addToCart={addToCart}
                />
              ))}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All Products");

  const { addToCart } = useCart();

  const sectionRefs = useRef({});

  const categorySections = useMemo(() => {
    return categoryNames.map((name) => ({
      name,
      products:
        name === "All Products"
          ? products
          : products.filter((product) => product.category === name),
    }));
  }, []);

  // Automatically update the active category during scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length > 0) {
          const name = visibleSections[0].target.dataset.category;
          setActiveCategory(name);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToCategory = (name) => {
    setActiveCategory(name);

    const section = sectionRefs.current[name];

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <Navbar />

      <main className="gallery-page">

        {/* GALLERY HEADING */}
        <section className="gallery-heading">
          <h1>THE GALLERY</h1>
          <p>Handcrafted stories in beads and thread.</p>
        </section>

        {/* STICKY CATEGORY NAVIGATION */}
        <nav className="gallery-filters">
          {categoryNames.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => scrollToCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        {/* CATEGORY CAROUSELS */}
        {categorySections.map((category) => (
          <div
            key={category.name}
            ref={(element) => {
              sectionRefs.current[category.name] = element;
            }}
            data-category={category.name}
            className="category-observer"
          >
            <CategoryCarousel
              title={category.name}
              categoryProducts={category.products}
              addToCart={addToCart}
            />
          </div>
        ))}

      </main>
    </>
  );
}

export default Gallery;
