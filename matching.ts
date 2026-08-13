import type { Listing, ListingKind } from "../lib/types";
import { categories } from "../lib/i18n";
import { ListingCard } from "./ListingCard";

type BoardProps = {
  listings: Listing[];
  filtered: Listing[];
  mode: "all" | ListingKind;
  onModeChange: (mode: "all" | ListingKind) => void;
  category: string;
  onCategoryChange: (category: string) => void;
  country: string;
  onCountryChange: (country: string) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  onListingPrimaryAction: (listing: Listing) => void;
  onLoadMore: () => void;
};

export function Board({
  listings,
  filtered,
  mode,
  onModeChange,
  category,
  onCategoryChange,
  country,
  onCountryChange,
  favoriteIds,
  onToggleFavorite,
  onListingPrimaryAction,
  onLoadMore,
}: BoardProps) {
  return (
    <section className="board" id="pinnwand">
      <div className="board-head">
        <div>
          <span className="live"><i /> LIVE-PINNWAND</span>
          <h2>Gerade angeboten & gesucht</h2>
          <p>Entdecke, was Menschen in deiner Nähe teilen, können oder brauchen.</p>
        </div>
        <div className="count">
          <strong>{listings.length * 214 + 12}</strong>
          <span>aktive Einträge</span>
        </div>
      </div>

      <div className="filters">
        <div className="segmented">
          <button className={mode === "all" ? "selected" : ""} onClick={() => onModeChange("all")}>Alle</button>
          <button className={mode === "offer" ? "selected" : ""} onClick={() => onModeChange("offer")}>
            <i className="dot offer-dot" /> Angebote
          </button>
          <button className={mode === "request" ? "selected" : ""} onClick={() => onModeChange("request")}>
            <i className="dot request-dot" /> Gesuche
          </button>
        </div>
        <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select
          className="location"
          value={country}
          onChange={(e) => onCountryChange(e.target.value)}
          aria-label="Land"
        >
          <option value="CH">🇨🇭 Schweiz</option>
          <option value="DE">🇩🇪 Deutschland</option>
          <option value="AT">🇦🇹 Österreich</option>
          <option value="FR">🇫🇷 Frankreich</option>
          <option value="IT">🇮🇹 Italien</option>
        </select>
        <span className="result-count">{filtered.length} Einträge</span>
      </div>

      {filtered.length ? (
        <div className="listings">
          {filtered.map((item) => (
            <ListingCard
              key={item.id}
              listing={item}
              isFavorite={favoriteIds.includes(item.id)}
              onToggleFavorite={onToggleFavorite}
              onPrimaryAction={onListingPrimaryAction}
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <b>Keine passenden Einträge gefunden</b>
          <span>Versuche einen anderen Suchbegriff oder erstelle selbst ein Inserat.</span>
        </div>
      )}
      <button className="load" onClick={onLoadMore}>Mehr anzeigen ↓</button>
    </section>
  );
}
