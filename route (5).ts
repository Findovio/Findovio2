import type { PaymentMethod } from "../../lib/types";

type CheckoutModalProps = {
  step: 1 | 2 | 3;
  paymentMethod: PaymentMethod;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  onClose: () => void;
  onGoToStep: (step: 1 | 2 | 3) => void;
  onViewInAccount: () => void;
};

export function CheckoutModal({
  step,
  paymentMethod,
  onPaymentMethodChange,
  onClose,
  onGoToStep,
  onViewInAccount,
}: CheckoutModalProps) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal protection-modal checkout-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>
        <div className="checkout-progress">
          <span className={step >= 1 ? "active" : ""}>1</span>
          <i />
          <span className={step >= 2 ? "active" : ""}>2</span>
          <i />
          <span className={step >= 3 ? "active" : ""}>3</span>
        </div>

        {step === 1 && (
          <>
            <div className="protection-title">
              <span>◇</span>
              <div>
                <small>FINDOVIO KÄUFERSCHUTZ</small>
                <h2>Sicher kaufen</h2>
              </div>
            </div>
            <div className="product-summary">
              <div className="product-thumb">◉</div>
              <div>
                <small>ANGEBOT VON MARA K.</small>
                <strong>Hausgemachtes Bio-Walnussöl</strong>
                <span>250 ml · Bern · Versand möglich</span>
              </div>
              <b>CHF 18.–</b>
            </div>
            <ol className="transaction-flow compact">
              <li><b>1</b><span><strong>Zahlung wird geschützt verwahrt</strong><small>Nicht direkt an den Verkäufer.</small></span></li>
              <li><b>2</b><span><strong>Versand wird nachverfolgt</strong><small>Der Verkäufer versendet erst nach bestätigter Zahlung.</small></span></li>
              <li><b>3</b><span><strong>Du prüfst die Ware</strong><small>Danach Geld freigeben oder ein Problem melden.</small></span></li>
            </ol>
            <div className="seller-card">
              <span>MK</span>
              <div>
                <b>Mara K.</b>
                <small>✓ Identität geprüft · 18 Verkäufe · 4.9 ★</small>
              </div>
            </div>
            <button className="primary full" onClick={() => onGoToStep(2)}>Weiter zur geschützten Zahlung →</button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="protection-title">
              <span>◇</span>
              <div>
                <small>SCHRITT 2 VON 3</small>
                <h2>Bestellung prüfen</h2>
              </div>
            </div>
            <div className="checkout-costs">
              <div><span>Walnussöl</span><b>CHF 18.–</b></div>
              <div><span>Versand mit Tracking</span><b>CHF 7.–</b></div>
              <div><span>Käuferschutz</span><b>CHF 1.50</b></div>
              <div className="total"><span>Gesamtbetrag</span><b>CHF 26.50</b></div>
            </div>
            <fieldset className="payment-options">
              <legend>Zahlungsart</legend>
              <button type="button" className={paymentMethod === "twint" ? "selected" : ""} onClick={() => onPaymentMethodChange("twint")}>
                <b>TWINT</b><span>{paymentMethod === "twint" ? "✓" : ""}</span>
              </button>
              <button type="button" className={paymentMethod === "card" ? "selected" : ""} onClick={() => onPaymentMethodChange("card")}>
                <b>Kredit- oder Debitkarte</b><span>{paymentMethod === "card" ? "✓" : ""}</span>
              </button>
            </fieldset>
            <div className="escrow-note">
              <span>◇</span>
              <small>
                <b>Geschützte Zahlung</b>
                Der Betrag wird vom regulierten Zahlungsdienstleister verwahrt und erst nach deiner Bestätigung freigegeben.
              </small>
            </div>
            <div className="checkout-actions">
              <button className="back-button" onClick={() => onGoToStep(1)}>← Zurück</button>
              <button className="primary" onClick={() => onGoToStep(3)}>Zahlung simulieren</button>
            </div>
            <small className="ai-note">Keine echte Zahlung und keine Eingabe von Zahlungsdaten.</small>
          </>
        )}

        {step === 3 && (
          <div className="success-state">
            <span>✓</span>
            <small>TRANSAKTION GESCHÜTZT</small>
            <h2>Zahlung wurde bestätigt</h2>
            <p>Der Verkäufer kann die Ware jetzt versenden. Dein Geld bleibt geschützt, bis du den Erhalt bestätigst.</p>
            <div className="tracking-card">
              <div className="current"><i />Zahlung geschützt</div>
              <div><i />Versand ausstehend</div>
              <div><i />Ware prüfen</div>
              <div><i />Geld freigeben</div>
            </div>
            <div className="fraud-warning">
              <b>Bleibe innerhalb von Findovio</b>
              <span>Reagiere nicht auf Zahlungslinks, QR-Codes oder Aufforderungen über SMS und WhatsApp.</span>
            </div>
            <button className="primary full" onClick={onViewInAccount}>Transaktion in „Mein Findovio“ ansehen</button>
          </div>
        )}
      </div>
    </div>
  );
}
