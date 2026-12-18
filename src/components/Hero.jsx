import campusPhoto from "../assets/campus event.jpeg";

function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-container">

        {/* TOPLINE */}

        <div className="hero-topline">
          <span>MSIT / CAMPUS EVENT</span>
          <span>ORGANISED BY GDGC</span>
        </div>


        {/* HERO CONTENT */}

        <div className="hero-main">

          <div className="hero-content">

            <span className="section-label">
              MSIT × GDGC
            </span>

            <h1 className="hero-title">
              Campus
              <br />
              <span>Event</span>
              <sup>.</sup>
            </h1>


            <div className="hero-description-wrap">

              <span className="hero-side-mark">
                01
              </span>

              <p className="hero-description">
                A campus event at Meghnad Saha Institute of
                Technology, organised by Google Developer
                Group on Campus.
              </p>

            </div>


            <div className="hero-actions">

              <a href="#register" className="primary-button">
                Register now <span>↗</span>
              </a>

              <a href="#about" className="hero-secondary-link">
                Explore the event <span>↓</span>
              </a>

            </div>

          </div>


          {/* HERO IMAGE */}

          <div className="hero-visual">

            <div className="hero-image-frame">

              <img
                src={campusPhoto}
                alt="Meghnad Saha Institute of Technology Campus"
                className="hero-image"
              />

              <div className="hero-image-overlay">

                <span>MSIT</span>
                <span>GDGC</span>

              </div>

            </div>


            <span className="hero-image-caption">
              MEGHNAD SAHA INSTITUTE OF TECHNOLOGY
            </span>

          </div>

        </div>


        {/* BOTTOM LINE */}

        <div className="hero-bottomline">

          <span>
            GOOGLE DEVELOPER GROUP ON CAMPUS
          </span>

          <span>
            SCROLL TO EXPLORE ↓
          </span>

        </div>

      </div>

    </section>
  );
}

export default Hero;