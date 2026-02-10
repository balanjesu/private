interface HeroProps {
  language: string
  onOfferClick: () => void
}

export default function Hero({ language, onOfferClick }: HeroProps) {
  const t = {
    fr: { 
      title: 'Bienvenue chez New Buddha',
      subtitle: 'Votre sanctuaire de bien-être et de relaxation',
      button: 'Voir l\'Offre Spéciale'
    },
    en: { 
      title: 'Welcome to New Buddha',
      subtitle: 'Your sanctuary of wellness and relaxation',
      button: 'View Special Offer'
    }
  }

  const labels = t[language as keyof typeof t]

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>{labels.title}</h1>
        <p>{labels.subtitle}</p>
        <button className="cta-button" onClick={onOfferClick}>
          {labels.button}
        </button>
      </div>
    </section>
  )
}
