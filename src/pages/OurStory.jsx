
import Navbar from "../components/Navbar";
import "../App.css";

function OurStory() {
  return (
    <div className="site-wrapper">

      <Navbar />

      
      {/* OUR STORY HERO */}
      <section className="our-story-hero">

        <div className="hero-animal-decoration">
          <img
            src="/images/animal-pattern.png"
            alt=""
            aria-hidden="true"
          />
        </div>

        <div className="our-story-hero-content">

          <div className="section-label">
            <span></span>
            THE ART HOME STORY
          </div>

          <h1>
            The art of
            <br />
            handmade.
            <br />
            The beauty
            <br />
            of stories.
          </h1>

          <p>
            Celebrating creativity, culture and the beauty
            of handcrafted expression.
          </p>

        </div>

        <div className="our-story-hero-image">
          <img
            src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=1000"
            alt="Portrait for the Art Home story"
          />
        </div>

      </section>


      
      {/* OUR INSPIRATION */}
      <section className="story-inspiration">

        <div className="inspiration-image">
          <img
            src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200"
            alt="Colourful handmade beadwork"
          />
        </div>

        <div className="inspiration-text">

          <div className="section-label">
            <span></span>
            OUR INSPIRATION
          </div>

          <h2>
            Where creativity
            <br />
            meets culture.
          </h2>

          <p>
            Art Home celebrates the beauty of handmade
            creativity, bringing together beadwork,
            thread art and carefully crafted accessories.
          </p>

          <p>
            Inspired by culture, creativity and timeless
            craftsmanship, we believe every piece deserves
            to tell a story.
          </p>

        </div>

      </section>



      {/* OUR PHILOSOPHY */}
      <section className="story-philosophy">

        <div className="section-label">
          <span></span>
          WHAT WE BELIEVE
          <span></span>
        </div>

        <h2>Every detail tells a story.</h2>

        <p>
          We celebrate the creativity, thoughtful details
          and cultural expression that make handmade
          creations special.
        </p>

      </section>


      {/* OUR COLLECTIONS */}
     
{/* OUR COLLECTIONS */}
<section className="story-collections">

  <div className="story-collections-content">

    <div className="section-label">
      <span></span>
      EXPLORE ART HOME
    </div>

    <h2>A world of handmade creations.</h2>

    <a href="/#collections" className="story-button">
      Explore Our Collections
      <span>→</span>
    </a>

  </div>

</section>

{/* ART HOME FOOTER */}
<footer className="story-footer">

  <div className="footer-main">

    <div className="footer-brand">
      <h2>ART HOME</h2>

      <p>
        Handcrafted stories in beads and thread.
      </p>

      <span className="footer-caption">
        HANDMADE. INSPIRED. TIMELESS.
      </span>
    </div>

    <div className="footer-links">
      <h4>EXPLORE</h4>
      <a href="/">Home</a>
      <a href="/our-story">Our Story</a>
      <a href="/#collections">Collections</a>
      <a href="/#contact">Contact</a>
    </div>

    <div className="footer-social">
      <h4>CONNECT WITH US</h4>
      <a href="#" aria-label="Instagram">Instagram ↗</a>
      <a href="#" aria-label="Facebook">Facebook ↗</a>
      <a href="#" aria-label="Pinterest">Pinterest ↗</a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 Art Home. All rights reserved.</p>
    <p>Made with creativity and purpose.</p>
  </div>

</footer>


    </div>
  );
}

export default OurStory;
