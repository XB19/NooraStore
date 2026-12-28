import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { useCart } from '@/features/cart/CartContext'
import { SelectField, TextField } from '@/shared/components/FormFields'
import PageHeader from '@/shared/components/PageHeader'
import PageStatus from '@/shared/components/PageStatus'
import { useFlash } from '@/shared/context/FlashContext'
import { useForm } from '@/shared/hooks/useForm'
import OrderSummary from '../OrderSummary'
import { ordersApi } from '../ordersApi'
import { PAYMENT_METHODS } from '../paymentMethods'

export default function CheckoutPage() {
  const { user } = useAuth()
  const { cart, loaded, error, refresh } = useCart()
  const { addFlash } = useFlash()
  const navigate = useNavigate()
  const form = useForm({ fullName: '', phone: user.phone ?? '', address: '', paymentMethod: 'FLOOZ' })

  async function submit(delivery) {
    const order = await ordersApi.checkout(delivery)
    navigate(`/commande/${order.id}/confirmation`, { replace: true })
    refresh()
  }

  if (!loaded) return <PageStatus error={error} />
  if (cart.items.length === 0) return <Navigate to="/panier" replace />

  return (
    <>
      <PageHeader title="Passer la commande" breadcrumb={[{ label: 'Mon panier', to: '/panier' }, { label: 'Commander' }]} />
      <section className="checkoutpage">
        <div className="wrap checkout-grid">
          <form className="authcard" onSubmit={form.handleSubmit(submit, (e) => addFlash(e.message, 'error'))}>
            <TextField label="Nom complet" autoComplete="name" required {...form.field('fullName')} />
            <TextField label="Téléphone" type="tel" autoComplete="tel" placeholder="+228 90 00 00 00" required {...form.field('phone')} />
            <TextField label="Adresse de livraison" autoComplete="street-address" placeholder="Quartier, rue, ville" required {...form.field('address')} />
            <SelectField label="Mode de paiement" options={PAYMENT_METHODS} {...form.field('paymentMethod')} />
            <p style={{ fontSize: 12.5, color: 'var(--ink-soft)', marginBottom: 18 }}>
              Aucun paiement n'est prélevé en ligne. Nous vous contactons par téléphone ou WhatsApp pour confirmer le règlement Flooz, T-Money ou carte virtuelle.
            </p>
            <button type="submit" className="btn btn-dark" style={{ width: '100%' }} disabled={form.submitting}>Valider ma commande</button>
          </form>
          <OrderSummary title="Récapitulatif" lines={cart.items} total={cart.total} />
        </div>
      </section>
    </>
  )
}
