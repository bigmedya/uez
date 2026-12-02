import { useEffect, useState } from "react";
import {
  THEME_TEXT,
  STRENGTH_TEXT,
  SOCIAL_LINKS,
  summitCountdown,
} from "@shared/summit2027";
import "./ClosingPage.css";

export default function ClosingPage() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const countdown = now === null ? null : summitCountdown(now, true);
  return (
    <div className="uez-2027">
      <header className="summit-header">
        <a href="/" aria-label="UEZ ana sayfa">
          <img src="/logo.png" alt="Uluslararası Ekonomi Zirvesi" />
        </a>
        <nav aria-label="Ana menü">
          <a href="/hakkimizda/">Hakkımızda</a>
          <a href="/bize-ulasin/">Bize Ulaşın</a>
        </nav>
      </header>
      <main>
        <section className="summit-hero" aria-labelledby="summit-title">
          <div className="summit-hero-content">
            <p className="summit-eyebrow">16. ULUSLARARASI EKONOMİ ZİRVESİ</p>
            <h1 id="summit-title">
              YENİ DENGE
              <br />
              <span>ARAYIŞI</span>
            </h1>
            <p className="summit-date">
              8–11 Nisan 2027 <span aria-hidden="true">·</span> Sapanca
            </p>
            <p className="summit-tagline">
              İş dünyası 16. kez UEZ'de buluşuyor
            </p>
            <a className="summit-archive" href="/arsiv/2026/zirve/">
              2026 arşivini keşfedin <span aria-hidden="true">↗</span>
            </a>
          </div>
          <aside
            className="summit-timer-panel"
            aria-label="UEZ 2027 geri sayım"
          >
            <p className="summit-timer-eyebrow">
              16. ULUSLARARASI EKONOMİ ZİRVESİ
            </p>
            <h2>Buluşmaya kalan süre</h2>
            <div
              className="summit-countdown"
              role="timer"
              aria-label="Zirveye kalan süre"
            >
              {[
                [countdown?.days, "Gün"],
                [countdown?.hours, "Saat"],
                [countdown?.minutes, "Dakika"],
              ].map(([value, label]) => (
                <div key={label}>
                  <strong>
                    {value === undefined ? "—" : String(value).padStart(2, "0")}
                  </strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="summit-timer-bottom">
              <span>8–11 Nisan 2027</span>
              <span>Sapanca</span>
            </div>
          </aside>
          <a className="summit-scroll" href="#yeni-denge">
            Yeni bir dönemin gündemi <span aria-hidden="true">↓</span>
          </a>
        </section>
        <section
          className="summit-theme summit-section"
          id="yeni-denge"
          aria-labelledby="theme-title"
        >
          <p className="summit-section-number">01 / UEZ 2027</p>
          <div>
            <h2 id="theme-title">Yeni Denge Arayışı</h2>
            <p>{THEME_TEXT}</p>
          </div>
        </section>
        <section
          className="summit-strength summit-section"
          aria-labelledby="strength-title"
        >
          <p className="summit-section-number">02 / BİRLİKTE DAHA GÜÇLÜ</p>
          <div>
            <h2 id="strength-title">UEZ'in gücü</h2>
            <p>{STRENGTH_TEXT}</p>
          </div>
          <div className="summit-stats">
            {[
              ["16 yıl", "aralıksız"],
              ["1.500+", "katılımcı"],
              ["2.078", "haber"],
              ["81,4 milyon", "medya erişimi"],
            ].map(([value, label]) => (
              <div className="summit-stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <p className="summit-stats-note">2026 verileri</p>
        </section>
      </main>
      <footer className="summit-footer">
        <a href="/" aria-label="UEZ ana sayfa">
          <img src="/logo.png" alt="UEZ" />
        </a>
        <nav aria-label="Sosyal medya">
          {SOCIAL_LINKS.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
              {name} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} Uluslararası Ekonomi Zirvesi</small>
      </footer>
    </div>
  );
}
