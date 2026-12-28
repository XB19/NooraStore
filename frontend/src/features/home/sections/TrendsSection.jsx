import { Link } from 'react-router-dom'
import Icon from '@/shared/components/Icon'

function TrendCard({ to, image, alt, title, text }) {
  return (
    <Link className="trend-card" to={to}>
      <img src={image} alt={alt} />
      <div className="shade"></div>
      <div className="content"><h4>{title}</h4><p>{text}</p></div>
    </Link>
  )
}

export default function TrendsSection() {
  return (
    <section className="trend" id="promos">
      <div className="wrap">
        <div className="shead">
          <div><span className="kicker">En ce moment</span><h2>Tendances &amp; promotions</h2></div>
          <Link to="/catalogue" className="more">Tout voir <Icon name="arrowRight" size={14} /></Link>
        </div>
        <div className="trend-row">
          <TrendCard to="/tissus" image="/img/wax-premium.jpg" alt="Tissu wax en promotion" title="-20% Wax hollandais" text="Offre en cours" />
          <TrendCard to="/vetements-homme" image="/img/homme-imprime.jpg" alt="Nouveautés mode homme" title="Nouveautés homme" text="Arrivage de la semaine" />
          <TrendCard to="/vetements-femme" image="/img/femmes-ceremonie.jpg" alt="Tenues femme cérémonie" title="Femme & cérémonie" text="Pièces tissées à la main" />
          <Link className="feature-card" to="/#contact">
            <div className="fc-top"><Icon name="scissors" /></div>
            <div><h4>Sur-mesure atelier</h4><p>Confiez-nous vos mesures, on s'occupe du reste.</p></div>
          </Link>
          <TrendCard to="/accessoires" image="/img/sac-kente.jpg" alt="Accessoires et bijoux" title="Accessoires" text="Sacs, bijoux, foulards" />
        </div>
      </div>
    </section>
  )
}
