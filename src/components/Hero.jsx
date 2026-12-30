import { ArrowDown, ArrowUpRight, Sunset } from 'lucide-react'
import heroCups from '../assets/hero-cups.webp'
import { SunSeal } from './Icons.jsx'

export default function Hero() {
  return (
    <section className="hero grain" id="beranda" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow hero__anim" style={{ '--d': '0.05s' }}>
            <span className="hero__pulse" aria-hidden="true" />
            <span>Segera hadir</span>
            <span className="hero__eyebrow-sep" aria-hidden="true">
              /
            </span>
            <span>Jakarta Selatan</span>
          </p>

          <h1
            id="hero-title"
            className="hero__title hero__anim"
            style={{ '--d': '0.14s' }}
          >
            Kopi yang setia
            <br />
            pada <em>senja.</em>
          </h1>

          <p className="hero__lead hero__anim" style={{ '--d': '0.24s' }}>
            Di bawah langit yang perlahan berwarna, kami menyeduh kopi Nusantara
            dengan sabar — untuk menemani obrolan panjang dan sore yang tak ingin
            cepat usai.
          </p>

          <div className="hero__actions hero__anim" style={{ '--d': '0.34s' }}>
            <a className="btn btn--primary" href="#kopi">
              Jelajahi signature
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#pembukaan">
              Ikut antrean pembukaan
              <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__proof hero__anim" style={{ '--d': '0.44s' }}>
            <div className="hero__date">
              <span className="hero__date-day" aria-hidden="true">
                17
              </span>
              <span className="hero__date-text">
                <small>Januari 2027</small>
                <strong>Soft opening · 16.00 WIB</strong>
              </span>
            </div>
            <span className="hero__proof-rule" aria-hidden="true" />
            <p className="hero__proof-note">
              Kopi Nusantara,
              <br />
              diracik tanpa terburu-buru.
            </p>
          </div>
        </div>

        <div className="hero__stage hero__anim" style={{ '--d': '0.2s' }}>
          <div className="hero__sun" aria-hidden="true" />

          <div className="hero__arch-wrap">
            <div className="hero__arch-back" aria-hidden="true" />

            <figure className="hero__arch">
              <img
                src={heroCups}
                width="1200"
                height="1600"
                alt="Dua cangkir kopi latte dengan latte art di atas meja kayu, ditemani daun hijau"
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero__arch-shade" aria-hidden="true" />
            </figure>

            <div className="hero__seal" aria-hidden="true">
              <SunSeal />
            </div>

            <div className="hero__ticket">
              <div className="hero__ticket-top">
                <span>Signature No. 01</span>
                <span className="hero__ticket-icon" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={2.2} />
                </span>
              </div>
              <strong className="hero__ticket-name">Senja Latte</strong>
              <p className="hero__ticket-desc">
                Espresso · susu oat · gula aren
              </p>
              <div className="hero__ticket-foot">
                <span>Rp38.000</span>
                <span>Hangat / dingin</span>
              </div>
            </div>

            <div className="hero__chip">
              <Sunset size={19} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <small>Golden hour</small>
                <strong>16.30 — 18.00</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#cerita" className="hero__scroll" aria-label="Gulir untuk melihat cerita kami">
        <span>Gulir</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>

      <div className="hero__horizon" aria-hidden="true">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path
            d="M0 112 C 180 32, 330 42, 520 94 C 720 148, 880 62, 1080 64 C 1240 66, 1340 114, 1440 82 L1440 200 L0 200Z"
            fill="#3a1a22"
            opacity="0.6"
          />
          <path
            d="M0 152 C 200 106, 380 114, 580 148 C 800 184, 950 118, 1140 120 C 1290 122, 1370 152, 1440 140 L1440 200 L0 200Z"
            fill="#180e10"
          />
        </svg>
      </div>
    </section>
  )
}
