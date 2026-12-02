import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Clock, ExternalLink, Gift, MapPin, Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { BAKERY_INFO } from "../data/bakeryData";

const CURRENT_YEAR = new Date().getFullYear();

function getClaytonOpenStatus() {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(new Date());

    const weekday = parts.find((p) => p.type === "weekday")?.value;
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const mins = hour * 60 + minute;

    if (weekday === "Sun" || weekday === "Mon") {
      return { isOpen: false, label: "Closed Today · Opens Tue 7:00 AM" };
    }
    if (weekday === "Sat") {
      const open = mins >= 420 && mins < 960; // 7 AM - 4 PM
      return open
        ? { isOpen: true, label: "Open Now · Closes 4:00 PM EST" }
        : { isOpen: false, label: "Closed Now · Sat Hours 7 AM – 4 PM" };
    }
    const open = mins >= 420 && mins < 1020; // 7 AM - 5 PM
    return open
      ? { isOpen: true, label: "Open Now · Closes 5:00 PM EST" }
      : { isOpen: false, label: "Closed Now · Tue–Fri 7 AM – 5 PM" };
  } catch {
    return { isOpen: true, label: "Fresh Pastries Tue–Sat" };
  }
}

export default function Footer({ onOpenGiftCard, isModalOpen = false }) {
  const status = useMemo(() => getClaytonOpenStatus(), []);

  return (
    <footer id="visit" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand + Digital Gift Cards */}
          <div className="footer-brand-block">
            <div className="footer-brand-row">
              <BrandLogo variant="footer" />
            </div>
            <p className="footer-copy">
              Handcrafted stuffed croissants, custom pastries, and celebration catering baked fresh
              in downtown Clayton, North Carolina.
            </p>

            <div className="gift-card-box">
              <p>
                <strong>Digital Gift Cards:</strong> Share the love! Click here to purchase or send
                an instant e-gift card portal voucher.
              </p>
              <button type="button" className="btn btn-gold" onClick={onOpenGiftCard}>
                <Gift size={16} aria-hidden="true" />
                <span>Buy E-Gift Card</span>
              </button>
            </div>
          </div>

          {/* Column 2: Location, Phone & Operating Hours */}
          <div>
            <h3 className="footer-col-title">Location &amp; Operating Hours</h3>
            <span className={`status-pill ${status.isOpen ? "is-open" : "is-closed"}`}>
              <Clock size={13} aria-hidden="true" />
              <span>{status.label}</span>
            </span>

            <div className="footer-info-list">
              <div className="footer-info-item">
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>Physical Location</strong>
                  <div>{BAKERY_INFO.address}</div>
                </div>
              </div>

              <div className="footer-info-item">
                <Phone size={18} aria-hidden="true" />
                <div>
                  <strong>Operating Line</strong>
                  <div>
                    <a href={BAKERY_INFO.phoneHref} style={{ color: "#F3D299", fontWeight: 600 }}>
                      {BAKERY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="hours-table" aria-label="Operating hours">
              {BAKERY_INFO.hours.map((row) => (
                <div className="hours-row" key={row.days}>
                  <span>{row.days}</span>
                  <strong>{row.time}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Dynamic Location Map */}
          <div className="footer-map-col">
            <h3 className="footer-col-title">Find Us in Downtown Clayton</h3>
            <div className="map-card">
              {isModalOpen ? (
                <div
                  style={{
                    height: 220,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(253, 247, 239, 0.72)",
                    fontSize: "0.88rem",
                  }}
                >
                  {BAKERY_INFO.address}
                </div>
              ) : (
                <iframe
                  title="Map of Burney's Sweets & More at 312 E Main St, Clayton, NC"
                  src={BAKERY_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
              <div className="map-card-footer">
                <span>{BAKERY_INFO.address}</span>
                <a
                  href={BAKERY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-directions-link"
                >
                  <span>Directions</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {CURRENT_YEAR} {BAKERY_INFO.fullName}. All rights reserved.
          </span>
          <div className="footer-bottom-links">
            <Link to="/">Home &amp; Flavors</Link>
            <Link to="/catering">Catering &amp; Pre-Orders</Link>
            <a href={BAKERY_INFO.phoneHref}>{BAKERY_INFO.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
