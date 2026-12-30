const rupiahFormatter = new Intl.NumberFormat('id-ID')

// 38000 -> "Rp38.000" (tanpa spasi, konsisten di semua peramban).
export function formatRupiah(value) {
  return `Rp${rupiahFormatter.format(Number(value) || 0)}`
}
