import { Sun } from 'lucide-react'
import interior from '../assets/interior.webp'
import roaster from '../assets/roaster.webp'
import Reveal from './Reveal.jsx'

const STATS = [
  {
    value: '100%',
    label: 'Biji kopi single origin dari petani Nusantara',
  },
  {
    value: '16.30',
    label: 'Jam emas terbaik untuk mulai singgah',
  },
  {
    value: '01',
    label: 'Kedai kecil yang dirancang untuk melambat',
  },
]

export default function Story() {
  return (
    <section className="section story" id="cerita" aria-labelledby="story-title">
      <div className="container">
        <div className="story__head">
          <Reveal className="section-label">
            <span className="section-label__no">01</span>
            <span className="section-label__line" aria-hidden="true" />
            <span>Cerita kami</span>
          </Reveal>
          <Reveal as="h2" id="story-title" className="display story__title" delay={80}>
            Kami percaya, secangkir kopi terasa lebih hangat saat{' '}
            <em>matahari mulai turun.</em>
          </Reveal>
        </div>

        <div className="story__grid">
          <Reveal className="story__media">
            <figure className="story__figure story__figure--main">
              <img
                src={interior}
                width="1600"
                height="1300"
                loading="lazy"
                decoding="async"
                alt="Suasana kedai kopi dengan lampu gantung hangat dan meja kayu"
              />
              <figcaption>Ruang utama, saat jam emas</figcaption>
            </figure>

            <figure className="story__figure story__figure--small">
              <img
                src={roaster}
                width="900"
                height="1100"
                loading="lazy"
                decoding="async"
                alt="Biji kopi yang baru selesai disangrai di mesin roaster"
              />
            </figure>

            <div className="story__stamp" aria-hidden="true">
              <Sun size={22} strokeWidth={1.6} />
              <span>
                pelan-pelan
                <br />
                saja.
              </span>
            </div>
          </Reveal>

          <Reveal className="story__copy" delay={120}>
            <p className="story__lead">
              Senja Cafe lahir dari kebiasaan sederhana: berhenti sejenak sebelum
              hari benar-benar usai.
            </p>
            <p>
              Kami ingin menciptakan ruang kecil tempat kopi tidak diminum sambil
              terburu-buru. Setiap cangkir diseduh dari biji pilihan petani
              Nusantara, diroasting dalam batch kecil, lalu diracik perlahan oleh
              barista kami.
            </p>
            <p>
              Di sini, musiknya pelan, lampunya hangat, dan jendela barat sengaja
              dibiarkan terbuka lebar — agar kamu bisa menikmati senja tanpa harus
              buru-buru pulang.
            </p>

            <dl className="story__stats">
              {STATS.map((stat) => (
                <div className="story__stat" key={stat.value}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
