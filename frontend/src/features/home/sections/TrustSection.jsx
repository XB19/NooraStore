import Icon from '@/shared/components/Icon'

export default function TrustSection() {
  return (
    <section className="trust">
      <div className="wrap">
        <div className="trust-item">
          <span className="trust-ic"><Icon name="truck" /></span>
          <div className="trust-txt"><b>Livraison sous 24h</b><span>à Lomé et environs</span></div>
        </div>
        <div className="trust-item">
          <span className="trust-ic"><Icon name="shield" /></span>
          <div className="trust-txt"><b>Paiement sécurisé</b><span>Flooz, T-Money, carte virtuelle</span></div>
        </div>
        <div className="trust-item">
          <span className="trust-ic trust-ic-gold"><Icon name="star" filled /></span>
          <div className="trust-txt"><b>4,8/5</b><span>sur nos dernières commandes</span></div>
        </div>
      </div>
    </section>
  )
}
