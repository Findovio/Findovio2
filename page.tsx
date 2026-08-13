import type { AuthUser, Listing, Transaction } from "../../lib/types";
import { TransactionCenter } from "./TransactionCenter";

export type AccountTab = "overview" | "listings" | "favorites" | "transactions";

type AccountPanelProps = {
  user: AuthUser;
  onClose: () => void;
  onLogout: () => void;
  accountTab: AccountTab;
  onAccountTabChange: (tab: AccountTab) => void;
  listings: Listing[];
  favoriteIds: number[];
  transactions: Transaction[];
  onNewOffer: () => void;
  onNewRequest: () => void;
  onMarkShipped: (id: number) => void;
  onConfirmReceived: (id: number) => void;
  onReportProblem: (id: number, note: string) => void;
};

export function AccountPanel({
  user,
  onClose,
  onLogout,
  accountTab,
  onAccountTabChange,
  listings,
  favoriteIds,
  transactions,
  onNewOffer,
  onNewRequest,
  onMarkShipped,
  onConfirmReceived,
  onReportProblem,
}: AccountPanelProps) {
  const myListings = listings.filter((x) => x.ownerId === user.id);
  const favoriteListings = listings.filter((x) => favoriteIds.includes(x.id));
  const openIssues = transactions.filter((t) => t.status === "dispute").length;

  return (
    <div className="account-backdrop" onMouseDown={onClose}>
      <aside className="account-panel" onMouseDown={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>

        <div className="profile-head">
          <span>{user.initials}</span>
          <div>
            <h2 className="account-user-name">{user.displayName}</h2>
            <p>{user.email} · {user.place}</p>
          </div>
          <i>✓</i>
        </div>
        <div className="profile-note">Dein Findovio-Konto</div>

        <div className="account-tabs">
          <button className={accountTab === "overview" ? "active" : ""} onClick={() => onAccountTabChange("overview")}>
            Übersicht
          </button>
          <button className={accountTab === "listings" ? "active" : ""} onClick={() => onAccountTabChange("listings")}>
            Meine Inserate
          </button>
          <button className={accountTab === "favorites" ? "active" : ""} onClick={() => onAccountTabChange("favorites")}>
            Favoriten
          </button>
          <button className={accountTab === "transactions" ? "active" : ""} onClick={() => onAccountTabChange("transactions")}>
            Transaktionen{openIssues > 0 && <sup className="account-tab-badge">{openIssues}</sup>}
          </button>
        </div>

        {accountTab === "overview" && (
          <div className="account-content">
            <div className="account-stats">
              <div><b>{myListings.length}</b><span>Inserate</span></div>
              <div><b>{favoriteIds.length}</b><span>Favoriten</span></div>
              <div><b>{transactions.length}</b><span>Transaktionen</span></div>
            </div>
            <h3>Schnellzugriff</h3>
            <button className="account-action" onClick={onNewOffer}>
              <span>↗</span>
              <div><b>Neues Angebot</b><small>Ware oder Dienstleistung anbieten</small></div>
              <i>→</i>
            </button>
            <button className="account-action" onClick={onNewRequest}>
              <span>⌕</span>
              <div><b>Neues Gesuch</b><small>Findovio sucht passende Treffer</small></div>
              <i>→</i>
            </button>
            <button className="account-action" onClick={() => onAccountTabChange("transactions")}>
              <span>◇</span>
              <div><b>Transaktionszentrum</b><small>Käufe, Verkäufe, Versand und Problemfälle</small></div>
              <i>→</i>
            </button>
          </div>
        )}

        {accountTab === "listings" && (
          <div className="account-content">
            <h3>Meine Inserate</h3>
            {myListings.length ? (
              myListings.map((x) => (
                <div className="mini-item" key={x.id}>
                  <span className={`kind ${x.kind}`}>{x.kind === "offer" ? "ANGEBOT" : "GESUCH"}</span>
                  <b>{x.title}</b>
                  <small>{x.time} · Aktiv</small>
                </div>
              ))
            ) : (
              <div className="account-empty">
                <b>Noch keine eigenen Inserate</b>
                <p>Erstelle dein erstes kostenloses Angebot oder Gesuch.</p>
                <button className="primary" onClick={onNewOffer}>Erstes Inserat erstellen</button>
              </div>
            )}
          </div>
        )}

        {accountTab === "favorites" && (
          <div className="account-content">
            <h3>Gespeicherte Favoriten</h3>
            {favoriteListings.map((x) => (
              <div className="mini-item" key={x.id}>
                <span className={`kind ${x.kind}`}>{x.kind === "offer" ? "ANGEBOT" : "GESUCH"}</span>
                <b>{x.title}</b>
                <small>{x.place} · {x.price}</small>
              </div>
            ))}
          </div>
        )}

        {accountTab === "transactions" && (
          <TransactionCenter
            transactions={transactions}
            onMarkShipped={onMarkShipped}
            onConfirmReceived={onConfirmReceived}
            onReportProblem={onReportProblem}
          />
        )}

        <div className="account-security">
          ♢ Deine Inserate sind gespeichert und deinem Konto zugeordnet. Favoriten und Transaktionen sind aktuell noch nicht dauerhaft gespeichert.
        </div>
        <button className="account-logout" onClick={onLogout}>Abmelden</button>
      </aside>
    </div>
  );
}
