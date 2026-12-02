import { BAKERY_INFO } from "../data/bakeryData";

export default function BrandLogo({ variant = "navbar" }) {
  const isFooter = variant === "footer";

  return (
    <span className="brand-link">
      <span
        className="brand-emblem"
        style={isFooter ? { width: 58, height: 58 } : undefined}
      >
        <img
          src="/images/brand-logo.jpg"
          alt={`${BAKERY_INFO.fullName} Crest`}
        />
      </span>
      <span className="brand-wordmark">
        <span
          className="brand-title"
          style={isFooter ? { color: "#FDF7EF", fontSize: "1.45rem" } : undefined}
        >
          {BAKERY_INFO.name}
        </span>
        <span
          className="brand-subtitle"
          style={isFooter ? { color: "#F3D299" } : undefined}
        >
          of {BAKERY_INFO.locationTag}
        </span>
      </span>
    </span>
  );
}
