import { useEffect, useState } from "react";
import { CheckCircle2, Gift, X } from "lucide-react";
import { BAKERY_INFO } from "../data/bakeryData";

const AMOUNTS = [25, 50, 75, 100];

export default function GiftCardModal({ isOpen, onClose }) {
  const [amount, setAmount] = useState(50);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setRecipientName("");
    setRecipientEmail("");
    setNote("");
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gift-card-modal-title"
      onClick={handleResetAndClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: "0.45rem" }}>
              <Gift size={13} aria-hidden="true" />
              <span>Digital Gift Cards</span>
            </span>
            <h2 id="gift-card-modal-title" style={{ fontSize: "1.85rem" }}>
              Send a Burney&apos;s E-Gift Card
            </h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close E-Gift Card modal"
            onClick={handleResetAndClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="gift-voucher-preview">
          <div>
            <div style={{ fontSize: "0.74rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#F3D299", fontWeight: 700 }}>
              Instant E-Gift Voucher
            </div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 700 }}>
              {BAKERY_INFO.fullName}
            </div>
            <div style={{ fontSize: "0.82rem", color: "rgba(253,247,239,0.8)" }}>
              Redeemable in-store at {BAKERY_INFO.address}
            </div>
          </div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: "2.25rem", fontWeight: 700, color: "#F3D299" }}>
            ${amount}
          </div>
        </div>

        {submitted ? (
          <div className="confirmation-box">
            <div className="confirmation-head">
              <CheckCircle2 size={24} />
              <h3>E-Gift Card Request Prepared!</h3>
            </div>
            <p style={{ fontSize: "0.94rem", color: "var(--text-cocoa)" }}>
              Your <strong>${amount}</strong> digital voucher for{" "}
              <strong>{recipientName || "your recipient"}</strong> ({recipientEmail}) is ready.
              Call our Clayton counter at{" "}
              <a href={BAKERY_INFO.phoneHref} style={{ fontWeight: 700, textDecoration: "underline" }}>
                {BAKERY_INFO.phoneDisplay}
              </a>{" "}
              or stop by <strong>{BAKERY_INFO.address}</strong> to finalize instant issuance.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleResetAndClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="form-field">
              <span className="form-label">Select Gift Amount</span>
              <div className="gift-amount-grid">
                {AMOUNTS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`gift-amount-btn ${amount === value ? "is-active" : ""}`}
                    onClick={() => setAmount(value)}
                  >
                    ${value}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="gift-recipient-name">
                Recipient Name <span className="form-required">*</span>
              </label>
              <input
                id="gift-recipient-name"
                className="form-input"
                type="text"
                required
                placeholder="e.g., Jordan Taylor"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="gift-recipient-email">
                Recipient Email <span className="form-required">*</span>
              </label>
              <input
                id="gift-recipient-email"
                className="form-input"
                type="email"
                required
                placeholder="jordan@example.com"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="gift-note">
                Personal Sweet Note (Optional)
              </label>
              <textarea
                id="gift-note"
                className="form-textarea"
                style={{ minHeight: 80 }}
                placeholder="Enjoy Clayton's best stuffed croissants on me!"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-gold" style={{ width: "100%" }}>
              <Gift size={17} aria-hidden="true" />
              <span>Send ${amount} E-Gift Voucher</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
