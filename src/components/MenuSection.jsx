import { useCallback, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { signatures } from '../data/menu.js'
import AddToCartButton from './AddToCartButton.jsx'
import MenuModal from './MenuModal.jsx'
import Reveal from './Reveal.jsx'

export default function MenuSection() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <section
      className="section menu-section grain"
      id="kopi"
      aria-labelledby="menu-title"
    >
      <div className="container">
        <div className="menu-section__head">
          <div className="menu-section__heading">
            <Reveal className="section-label section-label--light">
              <span className="section-label__no">02</span>
              <span className="section-label__line" aria-hidden="true" />
              <span>Signature</span>
            </Reveal>
            <Reveal
              as="h2"
              id="menu-title"
              className="display menu-section__title"
              delay={80}
            >
              Tiga cangkir untuk
              <br />
              <em>satu senja.</em>
            </Reveal>
          </div>

          <Reveal className="menu-section__aside" delay={160}>
            <p>
              Kami tidak ingin membuat menu yang panjang. Tiga racikan ini adalah
              cara kami bercerita tentang senja — masing-masing diseduh dari biji
              Nusantara pilihan, dengan karakter yang berbeda.
            </p>
            <button
              type="button"
              className="btn btn--outline-light"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
            >
              Lihat menu lengkap
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <div className="menu-grid">
          {signatures.map((item, index) => (
            <Reveal
              as="article"
              className="menu-card"
              key={item.name}
              delay={index * 110}
            >
              <div className="menu-card__media">
                <img
                  src={item.image}
                  width="900"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  alt={item.imageAlt}
                />
                <span className="menu-card__no" aria-hidden="true">
                  {item.no}
                </span>
                <span className="menu-card__tag">{item.tag}</span>
              </div>

              <div className="menu-card__body">
                <div className="menu-card__row">
                  <h3>{item.name}</h3>
                  <span
                    className="menu-card__price"
                    aria-label={`${item.price.replace('K', '')} ribu rupiah`}
                  >
                    {item.price.replace('K', '')}
                    <small>K</small>
                  </span>
                </div>
                <p className="menu-card__desc">{item.description}</p>
                <ul className="menu-card__notes" aria-label="Catatan rasa">
                  {item.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
                <AddToCartButton item={item} className="menu-card__add" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="menu-section__foot">
          <span>Harga dalam ribuan rupiah</span>
          <span aria-hidden="true">·</span>
          <span>Semua signature tersedia hangat maupun dingin</span>
        </Reveal>
      </div>

      <MenuModal open={menuOpen} onClose={closeMenu} />
    </section>
  )
}
