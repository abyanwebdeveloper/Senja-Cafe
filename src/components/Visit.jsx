import { ArrowUpRight, Clock, Mail, MapPin, Sunset } from 'lucide-react'
import { HOURS, SITE } from '../data/site.js'
import Reveal from './Reveal.jsx'
import VisitMap from './VisitMap.jsx'
import { InstagramIcon } from './Icons.jsx'

export default function Visit() {
  return (
    <section className="section visit" id="kunjungan" aria-labelledby="visit-title">
      <div className="container">
        <div className="visit__head">
          <div>
            <Reveal className="section-label">
              <span className="section-label__no">05</span>
              <span className="section-label__line" aria-hidden="true" />
              <span>Kunjungan</span>
            </Reveal>
            <Reveal as="h2" id="visit-title" className="display visit__title" delay={80}>
              Sampai jumpa di <em>jam emas.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="visit__intro" delay={160}>
            Simpan alamatnya. Kami menunggu di antara aroma kopi dan cahaya sore —
            tempat yang tepat untuk mengakhiri hari.
          </Reveal>
        </div>

        <div className="visit__grid">
          <Reveal className="visit__info">
            <div className="visit__item">
              <span className="visit__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.8} />
              </span>
              <div className="visit__body">
                <h3>Alamat</h3>
                <p>{SITE.address}</p>
                <a
                  className="visit__link"
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Buka di Google Maps
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="visit__item">
              <span className="visit__icon" aria-hidden="true">
                <Clock size={20} strokeWidth={1.8} />
              </span>
              <div className="visit__body">
                <h3>Jam buka</h3>
                <dl className="visit__hours">
                  {HOURS.map((row) => (
                    <div key={row.days}>
                      <dt>{row.days}</dt>
                      <dd>{row.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="visit__golden">
                  <Sunset size={16} strokeWidth={1.8} aria-hidden="true" />
                  Golden hour setiap hari, 16.30 — 18.00
                </p>
              </div>
            </div>

            <div className="visit__item">
              <span className="visit__icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.8} />
              </span>
              <div className="visit__body">
                <h3>Kontak</h3>
                <p>
                  <a className="visit__inline-link" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </p>
                <a
                  className="visit__link"
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <InstagramIcon size={15} />
                  {SITE.instagram}
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="visit__map" delay={120}>
            <VisitMap />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
