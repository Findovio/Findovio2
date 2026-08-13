export function BuyerProtectionTeaser({ onOpenCheckout }: { onOpenCheckout: () => void }) {
  return (
    <section className="protection">
      <div className="protection-copy">
        <span className="shield">◇</span>
        <div>
          <span className="eyebrow">FINDOVIO KÄUFERSCHUTZ</span>
          <h2>Bezahlen, ohne ein Risiko mit Vorauskasse einzugehen</h2>
          <p>Dein Geld bleibt beim Zahlungsdienstleister geschützt. Der Verkäufer erhält es erst, nachdem die Ware zugestellt und geprüft wurde.</p>
          <button className="primary" onClick={onOpenCheckout}>Sicheren Kauf ansehen →</button>
        </div>
      </div>
      <div className="protection-steps">
        <div>
          <b>1</b>
          <span><strong>Sicher bezahlen</strong><small>TWINT oder Karte beim Zahlungsdienstleister</small></span>
        </div>
        <i />
        <div>
          <b>2</b>
          <span><strong>Sendung verfolgen</strong><small>Verkäufer versendet erst nach Zahlungsbestätigung</small></span>
        </div>
        <i />
        <div>
          <b>3</b>
          <span><strong>Geld freigeben</strong><small>Nach Erhalt bestätigen oder Problem melden</small></span>
        </div>
      </div>
      <small className="prototype-label">Geplanter Prototyp · Noch keine echte Zahlungsfunktion</small>
    </section>
  );
}
