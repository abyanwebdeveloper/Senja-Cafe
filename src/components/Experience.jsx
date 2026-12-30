import { BookOpen, Plug, Sunset, Wifi } from 'lucide-react'
import hall from '../assets/interior-hall.webp'
import pour from '../assets/pour.webp'
import sunset from '../assets/sunset.webp'
import Reveal from './Reveal.jsx'

const FACILITIES = [
  { icon: Wifi, label: 'Wi-Fi cepat di seluruh ruangan' },
  { icon: Plug, label: 'Colokan di setiap meja' },
  { icon: BookOpen, label: 'Sudut baca yang tenang' },
]

export default function Experience() {
  return (
    <section className="section space" id="ruang" aria-labelledby="space-title">
      <div className="container">
        <div className="space__head">
          <div>
            <Reveal className="section-label">
              <span className="section-label__no">03</span>
              <span className="section-label__line" aria-hidden="true" />
              <span>Ruang &amp; suasana</span>
            </Reveal>
            <Reveal as="h2" id="space-title" className="display space__title" delay={80}>
              Tempat pulang <em>sebelum pulang.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="space__intro" delay={160}>
            Kami merancang Senja Cafe seperti ruang tamu sendiri: hangat, tenang,
            dan tidak dibuat rumit. Datang sendiri atau berdua, selalu ada sudut
            yang menunggu.
          </Reveal>
        </div>

        <div className="space__grid">
          <Reveal as="figure" className="space__cell space__cell--interior">
            <img
              src={hall}
              width="1600"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Ruang utama Senja Cafe dengan meja kayu panjang, lampu gantung, dan suasana yang hangat"
            />
            <figcaption className="space__caption">
              <span className="space__caption-kicker">Ruang utama</span>
              <span className="space__caption-text">
                Meja kayu, lampu hangat, dan kursi yang tak ingin cepat pergi.
              </span>
            </figcaption>
          </Reveal>

          <Reveal as="figure" className="space__cell space__cell--pour" delay={80}>
            <img
              src={pour}
              width="900"
              height="1100"
              loading="lazy"
              decoding="async"
              alt="Barista menuangkan susu ke dalam cangkir untuk membuat latte art"
            />
            <figcaption className="space__caption">
              <span className="space__caption-kicker">Slow bar</span>
            </figcaption>
          </Reveal>

          <Reveal className="space__note" delay={140}>
            <div className="space__note-head">
              <span className="space__note-icon" aria-hidden="true">
                <Sunset size={20} strokeWidth={1.8} />
              </span>
              <p className="space__note-title">Jam emas, setiap hari.</p>
            </div>
            <p className="space__note-text">
              Menjelang sore, cahaya dari jendela barat membuat ruangan terasa
              lebih hangat. Itulah jam favorit kami.
            </p>
            <ul className="space__facilities">
              {FACILITIES.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="figure" className="space__cell space__cell--sunset" delay={120}>
            <img
              src={sunset}
              width="2000"
              height="1200"
              loading="lazy"
              decoding="async"
              alt="Matahari terbenam berwarna jingga di balik perbukitan"
            />
            <figcaption className="space__caption">
              <span className="space__caption-kicker">Senja, di luar sana</span>
            </figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
