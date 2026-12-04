import ArchiveMenu from "@/components/ArchiveMenu";
import { useState } from "react";
import { THEME_TEXT, STRENGTH_TEXT, SOCIAL_LINKS } from "@shared/summit2027";
import "./ClosingPage.css";

export default function ClosingPage() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="uez-2027">
      <header className="summit-header">
        <a href="/" aria-label="UEZ ana sayfa">
          <img src="/logo.png" alt="Uluslararası Ekonomi Zirvesi" />
        </a>
        <nav aria-label="Ana menü">
          <ArchiveMenu />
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
          </div>
          <aside className="summit-video-panel" aria-label="UEZ 2026 videosu">
            <div className="summit-video-frame">
              {playing ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/64Bq0_cpUqg?autoplay=1&rel=0&playsinline=1"
                  title="UEZ 2026 zirve videosu"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="UEZ 2026 videosunu oynat"
                >
                  <img
                    src="https://bigdigital.com.tr/uez-youtube.jpg"
                    alt="UEZ 2026 zirvesinden"
                  />
                  <span className="summit-video-play" aria-hidden="true">
                    ▶
                  </span>
                </button>
              )}
            </div>
            <p>UEZ 2026 · Büyük Dönüşüm</p>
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
