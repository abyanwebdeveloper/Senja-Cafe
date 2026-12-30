import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import Brand from './Brand.jsx'
import { InstagramIcon } from './Icons.jsx'
import { HOURS_SUMMARY, NAV_LINKS, SITE } from '../data/site.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer grain">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand-col">
            <Brand className="footer__brand" />
            <p className="footer__tagline">
              Kopi, senja, dan cerita yang belum selesai.
            </p>
            <a className="footer__email" href={`mailto:${SITE.email}`}>
              {SITE.email}
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <h3>Jelajahi</h3>
              <ul>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
                <li>
                  <a href="#pembukaan">Ikut antrean</a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h3>Terhubung</h3>
              <ul>
                <li>
                  <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">
                    <InstagramIcon size={16} />
                    {SITE.instagram}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`}>
                    <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer__col footer__col--address">
              <h3>Kunjungi</h3>
              <p>
                {SITE.addressLines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < SITE.addressLines.length - 1 && <br />}
                  </span>
                ))}
              </p>
              <p className="footer__hours">
                {HOURS_SUMMARY.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </p>
            </div>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          senja<span>.</span>
        </div>

        <div className="footer__bottom">
          <span>© {year} {SITE.fullName}. Semua hak dilindungi.</span>
          <span className="footer__made">Dibuat dengan kopi &amp; cahaya sore.</span>
          <a href="#beranda" className="footer__top-link">
            Kembali ke atas
            <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
