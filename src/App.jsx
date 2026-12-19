import './App.css';
import CollectionsCarousel from "./CollectionsCarousel";
import { Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import OurStory from "./pages/OurStory";
import Gallery from "./pages/Gallery";
import { CartProvider } from "./context/CartContext";
import { AssistantProvider } from "./context/AssistantContext";

function Home() {
  return (
    <div className="site-wrapper">

      {/* =====================================
              NAVBAR
      ===================================== */}

<Navbar />


{/* =====================================
          HERO SECTION
===================================== */}

<section className="hero" id="home">

  <div className="hero-overlay"></div>

  {/* Curved transition into Our Story */}
  <div className="hero-wave">
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
    >
      <path
        d="M0,25 C180,100 330,110 500,75 C700,25 850,115 1050,85 C1220,60 1330,25 1440,35 L1440,120 L0,120 Z"
        fill="#F8F0E7"
      />
    </svg>
  </div>

  <div className="hero-content">

    <div className="hero-eyebrow">
      <span>HANDCRAFTED STORIES</span>
      <span className="eyebrow-line"></span>
    </div>

    <h1 className="hero-title">
      ART HOME
    </h1>

    <p className="hero-subtitle">
      Handcrafted stories in beads and thread.
    </p>

    <a href="#collections" className="hero-button">
      Explore Collections
      <span>→</span>
    </a>

    <div className="scroll-indicator">
      <span className="scroll-icon"></span>
      <span>Scroll to explore</span>
    </div>

  </div>

</section>


      {/* =====================================
                  OUR STORY
      ===================================== */}

      


      <section className="story-section" id="story">

        {/* Decorative background circle */}
        <div className="story-decoration"></div>

        {/* Left side: Story text */}
        <div className="story-text">

          <div className="section-label">
            <span></span>
            OUR STORY
          </div>

        <h2>
          Every handmade piece{" "}
          <br />
          begins with a story.
        </h2>

          <p>
            Art Home celebrates craftsmanship through beadwork,
            thread art, handmade sandals and leather accessories.
            Every creation is carefully crafted by skilled artisans,
            carrying tradition, creativity and culture into every home.
          </p>

          <a href="#contact" className="story-button">
            Discover Our Story
            <span>→</span>
          </a>

        </div>


        {/* Right side: Creative image arrangement */}
        <div className="story-gallery">

          {/* Terracotta circle behind the photograph */}
          <div className="story-circle"></div>

          {/* Main photograph */}
          <div className="story-main-image">
            <img
              src="https://cdn.sanity.io/images/dtgxqbm7/production/3ae9dd0aa9f2433c5aad8cdd2efe49f5cea64922-2160x1440.jpg"
              alt="Colourful handmade beadwork"
            />
          </div>

          {/* Narrow detail photograph */}
          <div className="story-detail-image">
            <img
              src="https://cdn.sanity.io/images/dtgxqbm7/production/3ae9dd0aa9f2433c5aad8cdd2efe49f5cea64922-2160x1440.jpg"
              alt="Handcrafted textile details"
            />
          </div>

        </div>

      </section>


<CollectionsCarousel />


    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AssistantProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </AssistantProvider>
    </CartProvider>
  );
}

export default App;
