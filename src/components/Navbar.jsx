import msitLogo from "../assets/msit logo.jpeg";
import gdgcLogo from "../assets/gdgc logo.jpeg";

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="site-navbar">

      <div className="navbar-inner">

        {/* BRANDING */}

        <a
          href="#home"
          className="navbar-brand"
          aria-label="MSIT × GDGC Home"
        >

          <img
            src={msitLogo}
            alt="MSIT Logo"
            className="brand-msit-logo"
          />

          <span className="brand-msit-text">
            MSIT
          </span>

          <span className="brand-cross">
            ×
          </span>

          <img
            src={gdgcLogo}
            alt="GDGC Logo"
            className="brand-gdgc-logo"
          />

          <span className="brand-gdgc-text">
            GOOGLE DEVELOPER
            <br />
            GROUP ON CAMPUS
          </span>

        </a>


        {/* NAVIGATION */}

        <nav className="navbar-links">

          <a href="#about">About</a>

          <a href="#highlights">Overview</a>

          <a href="#details">Details</a>

        </nav>


        {/* ACTIONS */}

        <div className="navbar-actions">

          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${
              theme === "light" ? "dark" : "light"
            } mode`}
            title={`Switch to ${
              theme === "light" ? "dark" : "light"
            } mode`}
          >
            {theme === "light" ? "☾" : "☀"}
          </button>


          <a href="#register" className="navbar-cta">
            Register <span>↗</span>
          </a>

        </div>

      </div>

    </header>
  );
}

export default Navbar;