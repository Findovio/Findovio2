import type { Listing } from "../lib/types";

const CATEGORY_ICON: Record<string, string> = {
  Lebensmittel: "◉",
  Dienstleistungen: "✦",
  Fahrzeuge: "◌",
  Handgemacht: "◇",
};

type ListingCardProps = {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onPrimaryAction: (listing: Listing) => void;
};

export function ListingCard({ listing, isFavorite, onToggleFavorite, onPrimaryAction }: ListingCardProps) {
  const icon = CATEGORY_ICON[listing.category] ?? "○";
  return (
    <article className="listing">
      <button
        className={`favorite ${isFavorite ? "saved" : ""}`}
        onClick={() => onToggleFavorite(listing.id)}
        aria-label="Favorit"
      >
        {isFavorite ? "♥" : "♡"}
      </button>
      <div className={`visual ${listing.accent}`}>
        <span>{icon}</span>
      </div>
      <div className="listing-body">
        <div className="badges">
          <span className={`kind ${listing.kind}`}>{listing.kind === "offer" ? "ANGEBOT" : "GESUCH"}</span>
          <span className="category">{listing.category}</span>
          {listing.match && <span className="matches">✦ {listing.match} passende Angebote</span>}
        </div>
        <h3>{listing.title}</h3>
        <p>{listing.description}</p>
        <div className="meta">
          <span className="avatar">{listing.initials}</span>
          <span>{listing.person}</span>
          <span>⌖ {listing.place}</span>
          <span>· {listing.time}</span>
        </div>
      </div>
      <div className="listing-side">
        <strong>{listing.price}</strong>
        <button onClick={() => onPrimaryAction(listing)}>
          {listing.kind === "request" ? "Treffer ansehen" : "Kontaktieren"} <span>→</span>
        </button>
      </div>
    </article>
  );
}
