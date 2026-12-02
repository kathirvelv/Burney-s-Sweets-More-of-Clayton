import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarClock, Sparkles } from "lucide-react";
import { COUNTDOWN_CONTENT } from "../data/bakeryData";

function getUpcomingHolidayDeadline() {
  const now = new Date();
  const year = now.getFullYear();
  // Target Dec 20 at 5:00 PM local time; if already past, target next holiday cycle (+14 days)
  let target = new Date(year, 11, 20, 17, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
    target.setHours(17, 0, 0, 0);
  }
  return target;
}

function computeRemaining(targetDate) {
  const diff = Math.max(0, targetDate.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const pad2 = (n) => String(n).padStart(2, "0");

export default function HolidayCountdown() {
  const navigate = useNavigate();
  const [targetDate] = useState(getUpcomingHolidayDeadline);
  const [remaining, setRemaining] = useState(() => computeRemaining(targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining(targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  const formattedDeadline = targetDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="countdown-section" aria-label="Holiday Ordering Countdown">
      <div className="container">
        <div className="countdown-banner">
          <div className="countdown-copy">
            <span className="countdown-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>{COUNTDOWN_CONTENT.badge}</span>
            </span>
            <h2>The Holiday Baking Rush is On!</h2>
            <p>{COUNTDOWN_CONTENT.copy}</p>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => navigate("/catering?package=Elite%20Pastry%20Platter#pre-order-form")}
            >
              <CalendarClock size={17} aria-hidden="true" />
              <span>{COUNTDOWN_CONTENT.cta}</span>
            </button>
          </div>

          <div className="countdown-panel">
            <div className="countdown-grid" role="timer" aria-live="polite">
              <div className="countdown-cell">
                <span className="countdown-value">{pad2(remaining.days)}</span>
                <span className="countdown-label">Days</span>
              </div>
              <div className="countdown-cell">
                <span className="countdown-value">{pad2(remaining.hours)}</span>
                <span className="countdown-label">Hours</span>
              </div>
              <div className="countdown-cell">
                <span className="countdown-value">{pad2(remaining.minutes)}</span>
                <span className="countdown-label">Minutes</span>
              </div>
              <div className="countdown-cell">
                <span className="countdown-value">{pad2(remaining.seconds)}</span>
                <span className="countdown-label">Seconds</span>
              </div>
            </div>
            <p className="countdown-caption">
              Next holiday platter cutoff: <strong>{formattedDeadline} at 5:00 PM EST</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
