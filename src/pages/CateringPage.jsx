import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  BAKERY_INFO,
  CATERING_CONTENT,
  CATERING_PACKAGES,
  EVENT_FORMAT_OPTIONS,
} from "../data/bakeryData";

function getUpcomingPickupDates(count = 14) {
  const dates = [];
  const cursor = new Date();
  // Start from tomorrow so bakery staff has lead time
  cursor.setDate(cursor.getDate() + 1);

  while (dates.length < count) {
    const day = cursor.getDay(); // 0 = Sun, 1 = Mon, 2..5 = Tue..Fri, 6 = Sat
    if (day !== 0 && day !== 1) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, "0");
      const dateNum = String(cursor.getDate()).padStart(2, "0");
      const iso = `${year}-${month}-${dateNum}`;
      const formatted = cursor.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      });
      const hoursLabel = day === 6 ? "7:00 AM – 4:00 PM" : "7:00 AM – 5:00 PM";
      dates.push({
        value: `${formatted} (${iso})`,
        label: `${formatted} · Open ${hoursLabel}`,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

export default function CateringPage() {
  const [searchParams] = useSearchParams();
  const pickupOptions = useMemo(() => getUpcomingPickupDates(14), []);

  const initialPackage = searchParams.get("package");
  const initialFlavor = searchParams.get("flavor");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    pickupDate: pickupOptions[0]?.value ?? "",
    eventFormat: EVENT_FORMAT_OPTIONS.includes(initialPackage)
      ? initialPackage
      : EVENT_FORMAT_OPTIONS[0],
    notes: initialFlavor
      ? `Please include plenty of ${initialFlavor} in our box!`
      : "",
  });

  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const handleSelectPackage = (optionValue) => {
    setFormData((prev) => ({ ...prev, eventFormat: optionValue }));
    document
      .getElementById("pre-order-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your first and last name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (formData.phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Please enter a 10-digit phone number.";
    }
    if (!formData.pickupDate) {
      nextErrors.pickupDate = "Please select a target pickup date.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const refCode = `BS-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedOrder({
      ...formData,
      refCode,
      submittedAt: new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    });
  };

  return (
    <>
      {/* Catering Header */}
      <section className="catering-hero">
        <div className="container catering-hero-grid">
          <div className="catering-hero-copy">
            <span className="eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>{CATERING_CONTENT.eyebrow}</span>
            </span>
            <h1>{CATERING_CONTENT.title}</h1>
            <p>{CATERING_CONTENT.intro}</p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  document
                    .getElementById("pre-order-form")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <span>Start Pre-Order Inquiry</span>
              </button>
              <a href={BAKERY_INFO.phoneHref} className="btn btn-secondary">
                <Phone size={16} aria-hidden="true" />
                <span>Call {BAKERY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="catering-hero-photo">
            <img
              src="/images/catering-platter.jpg"
              alt="Burney's Sweets & More stuffed croissant catering spread"
            />
          </div>
        </div>
      </section>

      {/* Section 1: Pre-Order Packaging Breakdown */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Curated Catering Packages</span>
            <h2>Pre-Order Packaging Breakdown</h2>
            <p>
              Choose a structured box or celebration platter below to pre-select it in your
              inquiry form.
            </p>
          </div>

          <div className="packages-grid">
            {CATERING_PACKAGES.map((pkg) => {
              const isSelected = formData.eventFormat === pkg.optionValue;
              return (
                <article
                  key={pkg.id}
                  className={`package-card ${isSelected ? "is-selected" : ""}`}
                >
                  <div className="package-meta-row">
                    <span className="eyebrow">{pkg.tag}</span>
                    <span className="package-serves">{pkg.serves}</span>
                  </div>

                  <h3>{pkg.name}</h3>
                  <p className="package-desc">{pkg.description}</p>

                  <ul className="package-highlights">
                    {pkg.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={17} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="package-footer">
                    <span className="package-lead">{pkg.leadTime}</span>
                    <button
                      type="button"
                      className={`btn ${isSelected ? "btn-gold" : "btn-primary"}`}
                      onClick={() => handleSelectPackage(pkg.optionValue)}
                    >
                      <span>{isSelected ? "Selected · Customize Below" : "Select This Package"}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Order Intake Form */}
      <section id="pre-order-form" className="section-pad order-form-section">
        <div className="container order-form-shell">
          <div className="order-form-card">
            <div className="order-form-head">
              <span className="eyebrow">
                <ClipboardCheck size={13} aria-hidden="true" />
                <span>Automated Pre-Order Intake</span>
              </span>
              <h2>Submit Your Catering &amp; Event Inquiry</h2>
              <p>{CATERING_CONTENT.formSubheading}</p>
            </div>

            {submittedOrder ? (
              <div className="confirmation-box" role="status" aria-live="polite">
                <div className="confirmation-head">
                  <CheckCircle2 size={26} />
                  <h3>Pre-Order Inquiry Received ({submittedOrder.refCode})</h3>
                </div>
                <p style={{ color: "var(--text-cocoa)" }}>
                  Thank you, <strong>{submittedOrder.fullName}</strong>! Our Clayton bakery team
                  has logged your request and will reach out to{" "}
                  <strong>{submittedOrder.email}</strong> or{" "}
                  <strong>{submittedOrder.phone}</strong> to finalize packaging and deposit
                  invoicing.
                </p>

                <div className="confirmation-summary">
                  <div>
                    <strong>Event Format</strong>
                    <span>{submittedOrder.eventFormat}</span>
                  </div>
                  <div>
                    <strong>Target Pickup Date</strong>
                    <span>{submittedOrder.pickupDate}</span>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <strong>Notes &amp; Modifications</strong>
                    <span>
                      {submittedOrder.notes.trim() || "Standard baker's signature assortment"}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setSubmittedOrder(null)}
                  >
                    Submit Another Inquiry
                  </button>
                  <a href={BAKERY_INFO.phoneHref} className="btn btn-secondary">
                    <Phone size={15} aria-hidden="true" />
                    <span>Need Rush Help? Call {BAKERY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  {/* 1. Client Contact Details */}
                  <div className="form-field is-full">
                    <label className="form-label" htmlFor="client-full-name">
                      1. Client Contact Details — First &amp; Last Name{" "}
                      <span className="form-required">*</span>
                    </label>
                    <input
                      id="client-full-name"
                      className="form-input"
                      type="text"
                      placeholder="e.g., Morgan Davis"
                      value={formData.fullName}
                      onChange={handleChange("fullName")}
                      required
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  {/* 2. Notification Channel: Email & Phone */}
                  <div className="form-field">
                    <label className="form-label" htmlFor="client-email">
                      2. Notification Email Address <span className="form-required">*</span>
                    </label>
                    <input
                      id="client-email"
                      className="form-input"
                      type="email"
                      placeholder="morgan@company.com"
                      value={formData.email}
                      onChange={handleChange("email")}
                      required
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="client-phone">
                      Phone Number <span className="form-required">*</span>
                    </label>
                    <input
                      id="client-phone"
                      className="form-input"
                      type="tel"
                      placeholder="(919) 555-0148"
                      value={formData.phone}
                      onChange={handleChange("phone")}
                      required
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  {/* 3. Delivery Logic: Target Pickup Date Dropdown */}
                  <div className="form-field">
                    <label className="form-label" htmlFor="pickup-date">
                      3. Target Pickup Date <span className="form-required">*</span>
                    </label>
                    <select
                      id="pickup-date"
                      className="form-select"
                      value={formData.pickupDate}
                      onChange={handleChange("pickupDate")}
                      required
                    >
                      {pickupOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {errors.pickupDate && <span className="form-error">{errors.pickupDate}</span>}
                  </div>

                  {/* 4. Event Format Selection */}
                  <div className="form-field">
                    <label className="form-label" htmlFor="event-format">
                      4. Event Format Selection <span className="form-required">*</span>
                    </label>
                    <select
                      id="event-format"
                      className="form-select"
                      value={formData.eventFormat}
                      onChange={handleChange("eventFormat")}
                      required
                    >
                      {EVENT_FORMAT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 5. Notes & Modifications */}
                  <div className="form-field is-full">
                    <label className="form-label" htmlFor="order-notes">
                      5. Notes &amp; Modifications
                    </label>
                    <textarea
                      id="order-notes"
                      className="form-textarea"
                      placeholder="Specify flavor ratios, food safety allergens, or custom styling requests..."
                      value={formData.notes}
                      onChange={handleChange("notes")}
                    />
                  </div>
                </div>

                <div className="form-submit-row">
                  <span className="form-note">
                    No immediate charge — our staff confirms availability &amp; sends your deposit
                    invoice.
                  </span>
                  <button type="submit" className="btn btn-primary">
                    <span>Submit Pre-Order Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Helpful Pickup Sidebar */}
          <aside className="order-sidebar-card" aria-label="Pickup & Catering Details">
            <h3>Pickup &amp; Bakery Details</h3>
            <ul className="sidebar-list">
              <li>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>Pickup Location</strong>
                  <div>{BAKERY_INFO.address}</div>
                </div>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                <div>
                  <strong>Operating Hours</strong>
                  <div>Tue–Fri: 7:00 AM – 5:00 PM</div>
                  <div>Saturday: 7:00 AM – 4:00 PM</div>
                  <div>Sun–Mon: Closed</div>
                </div>
              </li>
              <li>
                <Calendar size={18} aria-hidden="true" />
                <div>
                  <strong>Smart Date Scheduling</strong>
                  <div>
                    Closed days (Sunday &amp; Monday) are automatically excluded from pickup
                    selection.
                  </div>
                </div>
              </li>
              <li>
                <Phone size={18} aria-hidden="true" />
                <div>
                  <strong>Same-Day Questions?</strong>
                  <div>
                    Call{" "}
                    <a
                      href={BAKERY_INFO.phoneHref}
                      style={{ color: "#F3D299", fontWeight: 700, textDecoration: "underline" }}
                    >
                      {BAKERY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
