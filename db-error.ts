import type { AuthUser, Language } from "../lib/types";
import { copy } from "../lib/i18n";

type SiteHeaderProps = {
  lang: Language;
  onLangChange: (lang: Language) => void;
  user: AuthUser | null;
  onOpenAccount: () => void;
  onOpenPostModal: () => void;
};

export function SiteHeader({ lang, onLangChange, user, onOpenAccount, onOpenPostModal }: SiteHeaderProps) {
  const t = copy[lang];
  return (
    <header className="topbar">
      <a className="brand" href="#">
        <span className="brand-mark">F</span>
        <span>findovio</span>
      </a>
      <nav>
        <a className="active" href="#pinnwand">{t.board}</a>
        <a href="#how">{t.how}</a>
        <a href="#about">{t.about}</a>
      </nav>
      <div className="header-actions">
        <select
          className="language"
          value={lang}
          onChange={(e) => onLangChange(e.target.value as Language)}
          aria-label="Sprache"
        >
          <option>DE</option>
          <option>FR</option>
          <option>IT</option>
          <option>EN</option>
        </select>
        <button className="account-button" onClick={onOpenAccount}>
          <span>{user ? user.initials : "?"}</span>
          <b>{user ? "Mein Findovio" : "Anmelden"}</b>
        </button>
        <button className="primary small" onClick={onOpenPostModal}>
          ＋ {t.post}
        </button>
      </div>
    </header>
  );
}
