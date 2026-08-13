import type { RankedMarketResult } from "../lib/types";
import { matchesSourceTab } from "../lib/matching";

const SOURCE_TABS = ["Alle Quellen", "Findovio", "Firmen", "Händler", "Marktplätze"];

type MarketScanProps = {
  searchedQuery: string;
  searchLoading: boolean;
  rankedResults: RankedMarketResult[];
  sourceFilter: string;
  onSourceFilterChange: (source: string) => void;
  onChangeSearch: () => void;
  onContact: (result: RankedMarketResult) => void;
  onCreateRequestFromQuery: (query: string) => void;
  onSafetyInfoClick: () => void;
};

export function MarketScan({
  searchedQuery,
  searchLoading,
  rankedResults,
  sourceFilter,
  onSourceFilterChange,
  onChangeSearch,
  onContact,
  onCreateRequestFromQuery,
  onSafetyInfoClick,
}: MarketScanProps) {
  const visibleResults = rankedResults.filter((r) => matchesSourceTab(r.sourceType, sourceFilter));

  return (
    <section className="market-scan" id="marktvergleich">
      <div className="search-summary">
        <span>Suchergebnisse für</span>
        <strong>„{searchedQuery}“</strong>
        <button onClick={onChangeSearch}>Suche ändern</button>
      </div>

      <div className="scan-head">
        <div>
          <span className="eyebrow"><span>✦</span> FINDOVIO MARKT-ABGLEICH</span>
          <h2>Die besten Treffer aus dem gesamten erlaubten Markt</h2>
          <p>Findovio bewertet Übereinstimmung, Region, Quelle und Aktualität – und erklärt die Rangfolge.</p>
        </div>
        <div className="scan-status">
          <i />
          {searchLoading ? "Markt wird abgeglichen …" : `${rankedResults.length} Treffer sortiert`}
        </div>
      </div>

      <div className="safety-banner">
        <span>♢</span>
        <div>
          <b>Sichere Suche ist aktiv</b>
          <small>Erotik, Alkohol, Drogen, Waffen und illegale Angebote werden automatisch ausgeschlossen.</small>
        </div>
        <button onClick={onSafetyInfoClick}>Schutzregeln</button>
      </div>

      {searchLoading ? (
        <div className="search-loading">
          <span />
          <b>Findovio versteht dein Anliegen</b>
          <small>Angebote und Quellen werden verglichen …</small>
        </div>
      ) : (
        <>
          <div className="source-tabs">
            {SOURCE_TABS.map((s) => (
              <button
                key={s}
                className={sourceFilter === s ? "active" : ""}
                onClick={() => onSourceFilterChange(s)}
              >
                {s}
              </button>
            ))}
          </div>

          {visibleResults.length ? (
            <div className="market-results">
              {visibleResults.map((r) => (
                <article key={`${r.sourceType}-${r.id}`}>
                  <b className="rank">{r.rank}</b>
                  <div className="source-logo">{r.source.charAt(0)}</div>
                  <div className="market-copy">
                    <div>
                      <span className="source-type">{r.sourceType}</span>
                      {r.verified && <span className="verified">✓ Geprüfte Quelle</span>}
                    </div>
                    <h3>{r.title}</h3>
                    <p>{r.reason}</p>
                    <small>⌖ {r.place} · Quelle: {r.source}</small>
                  </div>
                  <div className="market-price">
                    <strong>{r.price}</strong>
                    <span><i style={{ width: `${r.score}%` }} />{r.score}% Match</span>
                    <button onClick={() => onContact(r)}>
                      {r.sourceType === "Findovio" ? "Kontaktieren" : "Zur Originalseite"} ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-match">
              <span>⌕</span>
              <h3>Noch kein genauer Treffer</h3>
              <p>Veröffentliche dein Gesuch kostenlos. Findovio gleicht neue Angebote laufend damit ab.</p>
              <button className="primary" onClick={() => onCreateRequestFromQuery(searchedQuery)}>
                Gesuch für „{searchedQuery}“ erstellen
              </button>
            </div>
          )}
        </>
      )}
      <p className="source-note">
        Prototyp mit Beispieldaten. Echte Händler- und Plattformdaten werden nur über erlaubte Schnittstellen und
        Partnerschaften eingebunden.
      </p>
    </section>
  );
}
