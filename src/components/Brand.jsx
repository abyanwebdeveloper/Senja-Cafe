import logoIcon from '../assets/brand/senja-cafe-icon.png'
import logoTitle from '../assets/brand/senja-cafe-title.png'
import logoTagline from '../assets/brand/senja-cafe-tagline.png'

/**
 * Logo Senja Cafe by Tya's Kitchen.
 * Berkas PNG berasal dari logo resmi yang diberikan, dengan latar dibuat
 * transparan dan teks judul diadaptasi menjadi krem agar terbaca di latar gelap.
 */
export default function Brand({ className = '', ...rest }) {
  return (
    <a
      href="#beranda"
      className={`brand ${className}`.trim()}
      aria-label="Senja Cafe by Tya's Kitchen — kembali ke beranda"
      {...rest}
    >
      <img
        className="brand__mark"
        src={logoIcon}
        alt=""
        width="163"
        height="123"
        aria-hidden="true"
      />
      <span className="brand__lockup" aria-hidden="true">
        <img
          className="brand__name"
          src={logoTitle}
          alt=""
          width="304"
          height="51"
        />
        <img
          className="brand__tagline"
          src={logoTagline}
          alt=""
          width="202"
          height="20"
        />
      </span>
    </a>
  )
}
