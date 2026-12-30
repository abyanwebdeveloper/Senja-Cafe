import latte from '../assets/latte.webp'
import icedCoffee from '../assets/iced-coffee.webp'
import blackCoffee from '../assets/black-coffee.webp'

// Harga di data ditulis dalam ribuan rupiah (mis. '38' atau '38K').
export const priceToRupiah = (price) => Number.parseInt(price, 10) * 1000

export const signatures = [
  {
    id: 'senja-latte',
    no: '01',
    name: 'Senja Latte',
    price: '38K',
    tag: 'Paling dicari',
    description:
      'Espresso single origin Gayo bertemu susu oat, gula aren, dan sejumput kayu manis. Hangat, lembut, seperti pelukan saat matahari mulai turun.',
    notes: ['Gayo', 'Susu Oat', 'Gula Aren'],
    image: latte,
    imageAlt: 'Latte art di atas cangkir kopi berwarna cokelat keemasan',
  },
  {
    id: 'langit-jingga',
    no: '02',
    name: 'Langit Jingga',
    price: '42K',
    tag: 'Segar',
    description:
      'Cold brew 16 jam dengan perasan jeruk mandarin, tonic, dan daun rosemary. Segar bergelembung dengan akhir pahit yang bersih.',
    notes: ['Cold Brew', 'Jeruk', 'Rosemary'],
    image: icedCoffee,
    imageAlt: 'Es kopi susu dalam gelas kaca dengan latar bokeh hangat',
  },
  {
    id: 'rembulan',
    no: '03',
    name: 'Rembulan',
    price: '40K',
    tag: 'Single Origin',
    description:
      'Manual brew V60 dengan aroma pandan dan kelapa muda. Ringan, wangi, dan menenangkan untuk dinikmati perlahan sampai langit gelap.',
    notes: ['V60', 'Pandan', 'Kelapa'],
    image: blackCoffee,
    imageAlt: 'Secangkir kopi hitam dari atas di atas meja marmer dengan daun hijau',
  },
]

// `id` dipakai sebagai kunci keranjang. Nama signature di kategori pertama
// harus sama dengan `signatures` di atas agar item digabung dengan benar.
export const menuCategories = [
  {
    id: 'signature',
    label: 'Signature',
    note: 'Racikan khas Senja Cafe — dibuat untuk menemani jam emas.',
    items: [
      {
        id: 'senja-latte',
        name: 'Senja Latte',
        desc: 'Espresso Gayo, susu oat, gula aren, kayu manis',
        price: '38',
      },
      {
        id: 'langit-jingga',
        name: 'Langit Jingga',
        desc: 'Cold brew 16 jam, jeruk mandarin, tonic, rosemary',
        price: '42',
      },
      {
        id: 'rembulan',
        name: 'Rembulan',
        desc: 'V60 single origin, pandan, kelapa muda',
        price: '40',
      },
      {
        id: 'bulan-sabit',
        name: 'Bulan Sabit',
        desc: 'Cappuccino, cokelat hitam 70%, garam laut',
        price: '36',
      },
    ],
  },
  {
    id: 'kopi',
    label: 'Kopi',
    note: 'Biji single origin Nusantara, diroasting dalam batch kecil.',
    items: [
      { id: 'espresso', name: 'Espresso', desc: 'Dua shot, 18 gram, Gayo', price: '28' },
      { id: 'americano', name: 'Americano', desc: 'Espresso, air panas atau dingin', price: '32' },
      { id: 'kopi-susu-senja', name: 'Kopi Susu Senja', desc: 'Espresso, susu segar, gula aren', price: '34' },
      { id: 'cappuccino', name: 'Cappuccino', desc: 'Espresso, susu steamed, busa lembut', price: '36' },
      { id: 'flat-white', name: 'Flat White', desc: 'Double ristretto, microfoam', price: '38' },
      { id: 'v60-single-origin', name: 'V60 Single Origin', desc: 'Tanya barista untuk biji hari ini', price: '40' },
      { id: 'cold-brew-16-jam', name: 'Cold Brew 16 Jam', desc: 'Diseduh dingin, rendah asam', price: '36' },
      { id: 'affogato', name: 'Affogato', desc: 'Vanila bean, espresso panas', price: '42' },
    ],
  },
  {
    id: 'non-kopi',
    label: 'Non-Kopi',
    note: 'Untuk yang datang demi senja, bukan sekadar kafein.',
    items: [
      { id: 'cokelat-senja', name: 'Cokelat Senja', desc: 'Dark chocolate 70%, susu pilihan', price: '36' },
      { id: 'matcha-awan', name: 'Matcha Awan', desc: 'Matcha upacara, susu oat', price: '38' },
      { id: 'teh-serai-madu', name: 'Teh Serai Madu', desc: 'Serai segar, madu bunga liar', price: '32' },
      { id: 'lemon-rosemary-fizz', name: 'Lemon Rosemary Fizz', desc: 'Lemon, rosemary, soda', price: '32' },
    ],
  },
  {
    id: 'pendamping',
    label: 'Pendamping',
    note: 'Dipanggang setiap pagi, habis sebelum senja berakhir.',
    items: [
      { id: 'butter-croissant', name: 'Butter Croissant', desc: 'Berlapis, renyah, mentega Prancis', price: '28' },
      { id: 'pain-au-chocolat', name: 'Pain au Chocolat', desc: 'Croissant, batang cokelat hitam', price: '32' },
      { id: 'banana-bread', name: 'Banana Bread', desc: 'Pisang matang, walnut, madu', price: '30' },
      { id: 'basque-cheesecake', name: 'Basque Cheesecake', desc: 'Permukaan karamel, tengah lembut', price: '42' },
    ],
  },
]
