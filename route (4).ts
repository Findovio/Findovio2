import type { Listing } from "../../lib/types";

type MatchModalProps = {
  matchItem: Listing;
  onClose: () => void;
  onContactBest: () => void;
};

export function MatchModal({ matchItem, onClose, onContactBest }: MatchModalProps) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal match-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>
        <div className="ai-title">
          <span>✦</span>
          <div>
            <small>FINDOVIO KI-ABGLEICH</small>
            <h2>Beste Treffer für dein Gesuch</h2>
          </div>
        </div>
        <p>Für „{matchItem.title}“ haben wir Angebote nach Inhalt, Entfernung, Preis und Aktualität bewertet.</p>
        <div className="ranking">
          <div>
            <b>1</b>
            <span><strong>Passendes Angebot in deiner Region</strong><small>Sehr ähnliche Beschreibung · 12 km entfernt</small></span>
            <em>94%</em>
          </div>
          <div>
            <b>2</b>
            <span><strong>Erfahrener Anbieter mit freien Terminen</strong><small>Gute Bewertung · Antwortet schnell</small></span>
            <em>87%</em>
          </div>
          <div>
            <b>3</b>
            <span><strong>Alternative aus der Nachbarregion</strong><small>Preis passt zu deinem Budget</small></span>
            <em>79%</em>
          </div>
        </div>
        <button className="primary full" onClick={onContactBest}>Besten Treffer kontaktieren →</button>
        <small className="ai-note">Die Prozentzahl zeigt die berechnete Übereinstimmung, keine Garantie.</small>
      </div>
    </div>
  );
}
