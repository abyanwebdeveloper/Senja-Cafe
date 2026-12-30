import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Wallet,
  X,
} from 'lucide-react'
import { MAX_QTY, useCart } from '../context/CartContext.jsx'
import { PICKUP_OPTIONS, SITE } from '../data/site.js'
import { formatRupiah } from '../utils/currency.js'

const PHONE_CHARS = /^[+\d\s().-]+$/
const FOCUSABLE =
  'button:not([disabled]):not([tabindex="-1"]), a[href]:not([tabindex="-1"]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'

const EMPTY_FORM = { name: '', phone: '', pickup: '', notes: '' }

const TITLES = {
  cart: (
    <>
      Keranjang<em>mu.</em>
    </>
  ),
  checkout: (
    <>
      Data <em>pengambilan.</em>
    </>
  ),
  success: (
    <>
      Sampai <em>jumpa.</em>
    </>
  ),
}

function validate(values) {
  const errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Tulis nama minimal 2 karakter.'
  }

  const phone = values.phone.trim()
  const digits = phone.replace(/\D/g, '')
  if (!phone) {
    errors.phone = 'Nomor WhatsApp wajib diisi.'
  } else if (!PHONE_CHARS.test(phone) || digits.length < 9 || digits.length > 15) {
    errors.phone = 'Masukkan nomor WhatsApp yang valid (9–15 angka).'
  }

  if (!PICKUP_OPTIONS.some((option) => option.value === values.pickup)) {
    errors.pickup = 'Pilih rencana pengambilan.'
  }

  if (values.notes.trim().length > 200) {
    errors.notes = 'Catatan maksimal 200 karakter.'
  }

  return errors
}

function focusField(field) {
  if (field === 'pickup') {
    document.querySelector('input[name="pickup"]')?.focus()
    return
  }
  const ids = { name: 'order-name', phone: 'order-phone', notes: 'order-notes' }
  document.getElementById(ids[field])?.focus()
}

export default function CartDrawer() {
  const { isOpen } = useCart()
  return isOpen ? <CartDrawerPanel /> : null
}

function CartDrawerPanel() {
  const {
    items,
    count,
    subtotal,
    addItem,
    increment,
    decrement,
    removeItem,
    placeOrder,
    closeCart,
  } = useCart()

  // Panel hanya di-mount saat keranjang terbuka, jadi state lokal otomatis
  // kembali bersih setiap kali ditutup.
  const [step, setStep] = useState('cart')
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [placedOrder, setPlacedOrder] = useState(null)

  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const successTitleRef = useRef(null)

  /* Kunci scroll halaman, fokus awal, focus trap, Esc, dan pemulihan fokus. */
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeCart()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll(FOCUSABLE)
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus()
      }
    }
  }, [closeCart])

  /* Pindahkan fokus sesuai langkah agar pengguna keyboard tidak kehilangan posisi. */
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (step === 'checkout') {
        document.getElementById('order-name')?.focus()
      } else if (step === 'success') {
        successTitleRef.current?.focus()
      } else if (!dialogRef.current?.contains(document.activeElement)) {
        closeRef.current?.focus()
      }
    }, 70)
    return () => window.clearTimeout(timer)
  }, [step])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: undefined }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstInvalid = ['name', 'phone', 'pickup', 'notes'].find(
      (field) => nextErrors[field],
    )
    if (firstInvalid) {
      focusField(firstInvalid)
      return
    }

    const pickup = PICKUP_OPTIONS.find((option) => option.value === values.pickup)
    const order = placeOrder({
      name: values.name.trim().replace(/\s+/g, ' '),
      phone: values.phone.trim(),
      pickup: pickup.value,
      pickupLabel: pickup.receipt,
      notes: values.notes.trim(),
    })

    setPlacedOrder(order)
    setStep('success')
  }

  return (
    <div
      className="cart"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeCart()
      }}
    >
      <aside
        id="cart-panel"
        className="cart__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        ref={dialogRef}
      >
        <header className="cart__head">
          <p className="cart__eyebrow">Pesanan · Ambil di kedai</p>
          <h2 id="cart-title" className="cart__title">
            {TITLES[step]}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="cart__close"
            aria-label="Tutup keranjang"
            onClick={closeCart}
          >
            <X size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </header>

        {step === 'cart' &&
          (items.length === 0 ? (
            <div className="cart__body cart__empty">
              <span className="cart__empty-icon" aria-hidden="true">
                <ShoppingBag size={30} strokeWidth={1.5} />
              </span>
              <h3>Keranjang masih tenang.</h3>
              <p>
                Pilih kopi atau camilan favoritmu dari menu, lalu selesaikan
                pesanan untuk diambil di kedai.
              </p>
              <a className="btn btn--dark" href="#kopi" onClick={closeCart}>
                Lihat menu
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              <div className="cart__body">
                <ul className="cart-list" aria-label="Isi keranjang">
                  {items.map((item, index) => (
                    <li className="cart-item" key={item.id}>
                      <span className="cart-item__no" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="cart-item__info">
                        <div className="cart-item__top">
                          <h3>{item.name}</h3>
                          <button
                            type="button"
                            className="cart-item__remove"
                            aria-label={`Hapus ${item.name} dari keranjang`}
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />
                          </button>
                        </div>
                        <p className="cart-item__unit">
                          {formatRupiah(item.price)} / porsi
                        </p>
                        <div className="cart-item__bottom">
                          <div
                            className="qty"
                            role="group"
                            aria-label={`Jumlah ${item.name}`}
                          >
                            <button
                              type="button"
                              className="qty__btn"
                              aria-label={`Kurangi ${item.name}`}
                              aria-disabled={item.qty <= 1}
                              onClick={() => {
                                if (item.qty > 1) decrement(item.id)
                              }}
                            >
                              <Minus size={14} strokeWidth={2.2} aria-hidden="true" />
                            </button>
                            <span className="qty__value" aria-live="polite">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              className="qty__btn"
                              aria-label={`Tambah ${item.name}`}
                              aria-disabled={item.qty >= MAX_QTY}
                              onClick={() => {
                                if (item.qty < MAX_QTY) addItem(item)
                              }}
                            >
                              <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
                            </button>
                          </div>
                          <strong className="cart-item__subtotal">
                            {formatRupiah(item.price * item.qty)}
                          </strong>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="cart__hint">
                  <Clock size={14} strokeWidth={1.9} aria-hidden="true" />
                  <span>
                    Pesanan disiapkan untuk diambil di kedai, mulai hari
                    pembukaan.
                  </span>
                </p>
              </div>

              <div className="cart__foot">
                <div className="cart__total">
                  <span>
                    Subtotal <small>{count} item</small>
                  </span>
                  <strong aria-live="polite">{formatRupiah(subtotal)}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn--primary cart__primary"
                  onClick={() => setStep('checkout')}
                >
                  Lanjut isi data
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                </button>
                <p className="cart__paynote">
                  <Wallet size={14} strokeWidth={1.9} aria-hidden="true" />
                  Pembayaran dilakukan saat pengambilan.
                </p>
              </div>
            </>
          ))}

        {step === 'checkout' && (
          <form className="cart__form" onSubmit={handleSubmit} noValidate>
            <div className="cart__body">
              <button
                type="button"
                className="cart__back"
                onClick={() => setStep('cart')}
              >
                <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                Kembali ke keranjang
              </button>

              <div className="cart-recap">
                <ul className="cart-recap__list" aria-label="Ringkasan pesanan">
                  {items.map((item) => (
                    <li key={item.id}>
                      <span>
                        <b>
                          {item.qty}×
                        </b>{' '}
                        {item.name}
                      </span>
                      <span>{formatRupiah(item.price * item.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="cart-recap__total">
                  <span>Subtotal</span>
                  <strong>{formatRupiah(subtotal)}</strong>
                </div>
              </div>

              <div className="cart-fields">
                <div className="field">
                  <label htmlFor="order-name">Nama lengkap</label>
                  <input
                    id="order-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Nama untuk pesanan"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'order-name-error' : undefined}
                  />
                  {errors.name && (
                    <span className="field__error" id="order-name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="order-phone">Nomor WhatsApp</label>
                  <input
                    id="order-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="0812 3456 7890"
                    value={values.phone}
                    onChange={handleChange}
                    aria-invalid={errors.phone ? 'true' : undefined}
                    aria-describedby={errors.phone ? 'order-phone-error' : undefined}
                  />
                  {errors.phone && (
                    <span className="field__error" id="order-phone-error">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <fieldset
                  className="pickup"
                  aria-describedby={errors.pickup ? 'order-pickup-error' : undefined}
                >
                  <legend>Rencana pengambilan</legend>
                  <div className="pickup__options">
                    {PICKUP_OPTIONS.map((option, index) => {
                      const selected = values.pickup === option.value
                      return (
                        <label
                          key={option.value}
                          className={`pickup__option ${selected ? 'is-selected' : ''}`}
                        >
                          <input
                            id={index === 0 ? 'order-pickup-first' : undefined}
                            type="radio"
                            name="pickup"
                            value={option.value}
                            checked={selected}
                            onChange={handleChange}
                            aria-invalid={errors.pickup ? 'true' : undefined}
                            aria-describedby={
                              errors.pickup ? 'order-pickup-error' : undefined
                            }
                          />
                          <span className="pickup__dot" aria-hidden="true" />
                          <span className="pickup__text">
                            <strong>{option.title}</strong>
                            <small>{option.detail}</small>
                          </span>
                        </label>
                      )
                    })}
                  </div>
                  {errors.pickup && (
                    <span className="field__error" id="order-pickup-error">
                      {errors.pickup}
                    </span>
                  )}
                </fieldset>

                <div className="field">
                  <label htmlFor="order-notes">
                    Catatan <span className="field__optional">(opsional)</span>
                  </label>
                  <textarea
                    id="order-notes"
                    name="notes"
                    rows="3"
                    maxLength={200}
                    placeholder="Contoh: Senja Latte hangat, tanpa gula."
                    value={values.notes}
                    onChange={handleChange}
                    aria-invalid={errors.notes ? 'true' : undefined}
                    aria-describedby={errors.notes ? 'order-notes-error' : undefined}
                  />
                  <div className="field__meta">
                    {errors.notes ? (
                      <span className="field__error" id="order-notes-error">
                        {errors.notes}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="field__count">{values.notes.length}/200</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="cart__foot">
              <div className="cart__total">
                <span>
                  Total <small>{count} item</small>
                </span>
                <strong>{formatRupiah(subtotal)}</strong>
              </div>
              <button type="submit" className="btn btn--dark cart__primary">
                Buat pesanan
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </button>
              <p className="cart__paynote">
                <Wallet size={14} strokeWidth={1.9} aria-hidden="true" />
                Bayar di kedai saat mengambil pesanan.
              </p>
            </div>
          </form>
        )}

        {step === 'success' && placedOrder && (
          <>
            <div className="cart__body">
              <div className="cart-success">
                <span className="cart-success__badge">
                  <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                  Pesanan diterima
                </span>
                <h3
                  ref={successTitleRef}
                  id="cart-success-title"
                  className="cart-success__title"
                  tabIndex={-1}
                >
                  Terima kasih, <em>{placedOrder.name}</em>.
                </h3>
                <p className="cart-success__desc">
                  Pesananmu sudah kami catat. Tunjukkan nomor pesanan ini saat
                  mengambil di kedai, ya.
                </p>

                <div className="cart-receipt">
                  <div className="cart-receipt__head">
                    <span>Nomor pesanan</span>
                    <strong>{placedOrder.code}</strong>
                  </div>
                  <ul className="cart-receipt__items" aria-label="Rincian pesanan">
                    {placedOrder.items.map((item) => (
                      <li key={item.id}>
                        <span>
                          <b>{item.qty}×</b> {item.name}
                        </span>
                        <span>{formatRupiah(item.price * item.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="cart-receipt__row">
                    <span>Rencana ambil</span>
                    <strong>{placedOrder.pickupLabel}</strong>
                  </div>
                  {placedOrder.notes && (
                    <div className="cart-receipt__row">
                      <span>Catatan</span>
                      <strong>{placedOrder.notes}</strong>
                    </div>
                  )}
                  <div className="cart-receipt__total">
                    <span>Total dibayar di kedai</span>
                    <strong>{formatRupiah(placedOrder.total)}</strong>
                  </div>
                </div>

                <p className="cart-success__meta">
                  <MapPin size={15} strokeWidth={1.9} aria-hidden="true" />
                  <span>{SITE.address}</span>
                </p>
              </div>
            </div>

            <div className="cart__foot">
              <button
                type="button"
                className="btn btn--dark cart__primary"
                onClick={closeCart}
              >
                Selesai
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
