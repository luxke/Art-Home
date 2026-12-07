
import React, { useState } from "react";
import Navbar from "../components/Navbar";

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
    category: "Bead Art",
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

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = [
    "All",
    "Bead Art",
    "Thread Art",
    "Maasai Sandals",
    "Belts",
  ];

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);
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

        {/* CATEGORY FILTERS */}
        <section className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </section>

        {/* PRODUCT GRID */}
        <section className="gallery-products">

          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>

              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <p className="product-category">
                  {product.category}
                </p>

                <p className="product-price">
                  Price to be added
                </p>

                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>

            </article>
          ))}

        </section>

      </main>
    </>
  );
}

export default Gallery;
