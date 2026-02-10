interface OfferModalProps {
  isOpen: boolean
  onClose: () => void
  language: string
}

export default function OfferModal({ isOpen, onClose, language }: OfferModalProps) {
  const t = {
    fr: {
      title: '🎉 Offre de Lancement Exclusive!',
      description: 'Séance de massage d\'1 heure',
      details: 'Profitez de notre offre spéciale de lancement et découvrez l\'art du massage thérapeutique à un prix exceptionnel.',
      button: 'Réserver Maintenant'
    },
    en: {
      title: '🎉 Exclusive Launch Offer!',
      description: '1 Hour Massage Session',
      details: 'Take advantage of our special launch offer and discover the art of therapeutic massage at an exceptional price.',
      button: 'Book Now'
    }
  }

  const labels = t[language as keyof typeof t]

  const scrollToBooking = () => {
    onClose()
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal active">
      <div className="modal-content">
        <button className="close" onClick={onClose}>&times;</button>
        <div className="modal-body">
          <h2>{labels.title}</h2>
          <div className="offer-price">49€</div>
          <p>{labels.description}</p>
          <p className="offer-details">{labels.details}</p>
          <button className="cta-button" onClick={scrollToBooking}>
            {labels.button}
          </button>
        </div>
      </div>
    </div>
  )
}
