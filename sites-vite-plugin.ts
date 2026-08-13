import type { Language } from "../lib/types";
import { copy } from "../lib/i18n";

const QUICK_SEARCHES = ["Gartenhilfe Bern", "Hausgemachtes Öl", "Rennvelo Basel", "Malerfirma Bern"];

type HeroProps = {
  lang: Language;
  query: string;
  onQueryChange: (value: string) => void;
  searchError: string;
  onOpenOfferModal: () => void;
  onOpenRequestModal: () => void;
  onSubmitSearch: (e: React.FormEvent) => void;
  onQuickSearch: (text: string) => void;
};

export function Hero({
  lang,
  query,
  onQueryChange,
  searchError,
  onOpenOfferModal,
  onOpenRequestModal,
  onSubmitSearch,
  onQuickSearch,
}: HeroProps) {
  const t = copy[lang];
  return (
    <section className="hero">
      <div className="eyebrow"><span>✦</span> {t.eyebrow}</div>
      <h1>
        {t.titleA} <em>{t.titleB}</em> {t.titleC}
      </h1>
      <p>
        {t.intro}
        <br />
        Findovio findet die besten Verbindungen.
      </p>
      <div className="choice-cards">
        <button className="choice offer" onClick={onOpenOfferModal}>
          <span className="choice-icon">↗</span>
          <span>
            <b>{t.offer}</b>
            <small>{t.offerSub}</small>
          </span>
          <span className="arrow">→</span>
        </button>
        <button className="choice request" onClick={onOpenRequestModal}>
          <span className="choice-icon">⌕</span>
          <span>
            <b>{t.request}</b>
            <small>{t.requestSub}</small>
          </span>
          <span className="arrow">→</span>
        </button>
      </div>
      <form className="searchbox" onSubmit={onSubmitSearch}>
        <span>⌕</span>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={t.placeholder}
          aria-label="Markt durchsuchen"
        />
        <button type="submit">{t.search}</button>
      </form>
      {searchError && <div className="search-error">! {searchError}</div>}
      <div className="quick-search">
        <small>Beliebte Suchen</small>
        {QUICK_SEARCHES.map((s) => (
          <button key={s} onClick={() => onQuickSearch(s)}>{s}</button>
        ))}
      </div>
      <div className="source-preview">
        <span>Findovio</span>
        <span>Lokale Firmen</span>
        <span>Händler</span>
        <span>Marktplätze</span>
        <span>Onlineshops</span>
      </div>
      <div className="trust">
        <span>✓ Kostenlos inserieren</span>
        <span>✓ KI-gestützte Treffer</span>
        <span>✓ Jugendschutz & sichere Suche</span>
      </div>
    </section>
  );
}
