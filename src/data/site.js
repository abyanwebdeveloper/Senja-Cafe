export const NAV_LINKS = [
  { label: 'Cerita', href: '#cerita' },
  { label: 'Kopi', href: '#kopi' },
  { label: 'Ruang', href: '#ruang' },
  { label: 'Kunjungan', href: '#kunjungan' },
]

// Ubah tanggal ini sesuai jadwal pembukaan kafe kamu.
export const OPENING_DATE = new Date('2027-01-17T16:00:00+07:00')
export const OPENING_DATE_LABEL = 'Minggu, 17 Januari 2027'
export const OPENING_TIME_LABEL = '16.00 WIB'
// Format ringkas untuk tiket undangan di kartu sukses antrean.
export const OPENING_TICKET_DATE = '17.01.2027'

// Jam buka operasional (dipakai di bagian Kunjungan dan ringkasan footer).
export const HOURS = [
  { days: 'Senin — Kamis', time: '10.00 — 22.00' },
  { days: 'Jumat', time: '10.00 — 23.00' },
  { days: 'Sabtu — Minggu', time: '09.00 — 23.00' },
]

// Ringkasan jam buka untuk footer — ditampilkan satu baris per grup.
export const HOURS_SUMMARY = [
  'Sen–Kam · 10.00–22.00',
  'Jum · 10.00–23.00',
  'Sab–Min · 09.00–23.00',
]

// Pilihan rencana pengambilan pesanan di keranjang.
export const PICKUP_OPTIONS = [
  {
    value: 'pembukaan',
    title: 'Hari pembukaan',
    detail: `${OPENING_DATE_LABEL} · ${OPENING_TIME_LABEL}`,
    receipt: `Soft opening · ${OPENING_TICKET_DATE}, ${OPENING_TIME_LABEL}`,
  },
  {
    value: 'setelah-pembukaan',
    title: 'Setelah pembukaan',
    detail: 'Mulai 18 Januari 2027 · sesuai jam buka',
    receipt: 'Setelah pembukaan · mulai 18 Januari 2027',
  },
]

export const SITE = {
  name: 'Senja Cafe',
  fullName: "Senja Cafe by Tya's Kitchen",
  city: 'Jakarta Selatan',
  instagram: '@senjacafe.id',
  instagramUrl: 'https://www.instagram.com/senjacafe.id',
  email: 'halo@senjacafe.id',
  address: 'Jl. Senja Raya No. 17, Kebayoran Baru, Jakarta Selatan 12110',
  addressLines: ['Jl. Senja Raya No. 17', 'Kebayoran Baru', 'Jakarta Selatan 12110'],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kebayoran+Baru+Jakarta+Selatan',
}
