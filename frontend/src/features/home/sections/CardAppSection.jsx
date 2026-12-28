import Icon from '@/shared/components/Icon'

export default function CardAppSection() {
  return (
    <section className="cardapp" id="cardapp">
      <div className="wrap ca-grid">
        <div className="vcard">
          <div className="row1"><div className="chip"></div><span className="mono" style={{ fontSize: 11, opacity: 0.85 }}>VIRTUELLE</span></div>
          <div className="num">•••• •••• •••• 4821</div>
          <div className="row2"><div><div className="holder">A. KOFFI</div><div className="holder">EXP 09/29</div></div><div className="brand2">Noora</div></div>
        </div>
        <div className="app-copy">
          <span className="kicker mono" style={{ textTransform: 'uppercase', letterSpacing: '.09em', fontSize: 11, color: 'var(--rust-2)' }}>Carte &amp; application</span>
          <h2>Une carte virtuelle, une app, un seul compte Noora.</h2>
          <p>Rechargez votre carte virtuelle via Flooz ou T-Money et payez en ligne en toute sécurité. Gérez commandes et stock depuis l'app mobile.</p>
          <div className="store-row">
            <div className="store-badge"><Icon name="smartphone" /> <span><small>Télécharger sur</small><b>App Store</b></span></div>
            <div className="store-badge"><Icon name="play" /> <span><small>Disponible sur</small><b>Google Play</b></span></div>
          </div>
          <div className="qr-row"><div className="qr"></div><span style={{ fontSize: 12, color: 'var(--ink-soft)' }}>Scannez pour télécharger l'app</span></div>
        </div>
      </div>
    </section>
  )
}
