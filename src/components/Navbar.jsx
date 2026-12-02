import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { BAKERY_INFO } from "../data/bakeryData";

export default function Navbar() {
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const currentRouteKey = `${location.pathname}${location.hash}`;
  const menuOpen = openRouteKey === currentRouteKey;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenRouteKey(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setOpenRouteKey(null);

  const handleSectionLink = (event, targetPath, hash) => {
    event.preventDefault();
    closeMenu();

    if (location.pathname === targetPath && hash) {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    if (hash) {
      navigate(`${targetPath}#${hash}`);
    } else {
      navigate(targetPath);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isHomeActive = location.pathname === "/" && location.hash !== "#flavors" && location.hash !== "#visit";
  const isFlavorsActive = location.pathname === "/" && location.hash === "#flavors";
  const isCateringActive = location.pathname === "/catering";
  const isVisitActive = location.hash === "#visit";

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <Link
          to="/"
          aria-label={`${BAKERY_INFO.fullName} Home`}
          onClick={(e) => handleSectionLink(e, "/", "")}
        >
          <BrandLogo variant="navbar" />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link
            to="/"
            className={`nav-link ${isHomeActive ? "is-active" : ""}`}
            onClick={(e) => handleSectionLink(e, "/", "")}
          >
            Home
          </Link>
          <a
            href="/#flavors"
            className={`nav-link ${isFlavorsActive ? "is-active" : ""}`}
            onClick={(e) => handleSectionLink(e, "/", "flavors")}
          >
            Today&apos;s Flavors
          </a>
          <Link
            to="/catering"
            className={`nav-link ${isCateringActive ? "is-active" : ""}`}
          >
            Catering &amp; Pre-Orders
          </Link>
          <a
            href="#visit"
            className={`nav-link ${isVisitActive ? "is-active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              closeMenu();
              document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Visit &amp; Hours
          </a>
        </nav>

        <div className="nav-actions">
          <a href={BAKERY_INFO.phoneHref} className="nav-phone-pill">
            <Phone size={15} aria-hidden="true" />
            <span>{BAKERY_INFO.phoneDisplay}</span>
          </a>
          <Link to="/catering" className="btn btn-primary nav-cta-btn">
            <ShoppingBag size={16} aria-hidden="true" />
            <span>Order Catering</span>
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpenRouteKey((prev) => (prev === currentRouteKey ? null : currentRouteKey))}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-nav-list" aria-label="Mobile navigation">
          <Link
            to="/"
            className={`mobile-nav-link ${isHomeActive ? "is-active" : ""}`}
            onClick={(e) => handleSectionLink(e, "/", "")}
          >
            <span>Home &amp; Story</span>
          </Link>
          <a
            href="/#flavors"
            className={`mobile-nav-link ${isFlavorsActive ? "is-active" : ""}`}
            onClick={(e) => handleSectionLink(e, "/", "flavors")}
          >
            <span>Today&apos;s Stuffed Croissants</span>
          </a>
          <Link
            to="/catering"
            className={`mobile-nav-link ${isCateringActive ? "is-active" : ""}`}
            onClick={closeMenu}
          >
            <span>Catering Boxes &amp; Pre-Orders</span>
          </Link>
          <a
            href="#visit"
            className="mobile-nav-link"
            onClick={(e) => {
              e.preventDefault();
              closeMenu();
              document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>Location, Hours &amp; Gift Cards</span>
          </a>
        </nav>

        <div className="mobile-drawer-actions">
          <Link to="/catering" className="btn btn-primary" onClick={closeMenu}>
            <ShoppingBag size={16} aria-hidden="true" />
            <span>Pre-Order Catering Boxes</span>
          </Link>
          <a href={BAKERY_INFO.phoneHref} className="btn btn-secondary">
            <Phone size={16} aria-hidden="true" />
            <span>Call {BAKERY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
