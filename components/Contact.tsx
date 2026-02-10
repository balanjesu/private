interface ContactProps {
  language: string
}

export default function Contact({ language }: ContactProps) {
  const t = {
    fr: {
      title: 'Réservez Votre Séance',
      name: 'Nom',
      email: 'Email',
      phone: 'Téléphone',
      service: 'Choisir un service',
      date: 'Date',
      address: 'Adresse (pour les massages à domicile)',
      message: 'Message (optionnel)',
      button: 'Réserver'
    },
    en: {
      title: 'Book Your Session',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      service: 'Choose a service',
      date: 'Date',
      address: 'Address (for home massages)',
      message: 'Message (optional)',
      button: 'Book'
    }
  }

  const services = {
    fr: [
      { value: 'swedish', label: 'Massage Suédois - 60€' },
      { value: 'thai', label: 'Massage Thaïlandais - 70€' },
      { value: 'hotstone', label: 'Massage aux Pierres Chaudes - 80€' },
      { value: 'aroma', label: 'Massage Aromathérapie - 75€' },
      { value: 'deep', label: 'Massage des Tissus Profonds - 75€' },
      { value: 'reflex', label: 'Massage Réflexologie - 65€' },
      { value: 'launch', label: '🎉 Offre de Lancement - 49€' },
      { value: 'home-swedish', label: '🏠 Massage Suédois à Domicile - 75€' },
      { value: 'home-thai', label: '🏠 Massage Thaïlandais à Domicile - 85€' },
      { value: 'home-hotstone', label: '🏠 Massage aux Pierres Chaudes à Domicile - 95€' },
      { value: 'home-aroma', label: '🏠 Massage Aromathérapie à Domicile - 90€' },
      { value: 'home-deep', label: '🏠 Massage des Tissus Profonds à Domicile - 90€' },
      { value: 'home-reflex', label: '🏠 Massage Réflexologie à Domicile - 80€' }
    ],
    en: [
      { value: 'swedish', label: 'Swedish Massage - 60€' },
      { value: 'thai', label: 'Thai Massage - 70€' },
      { value: 'hotstone', label: 'Hot Stone Massage - 80€' },
      { value: 'aroma', label: 'Aromatherapy Massage - 75€' },
      { value: 'deep', label: 'Deep Tissue Massage - 75€' },
      { value: 'reflex', label: 'Reflexology Massage - 65€' },
      { value: 'launch', label: '🎉 Launch Offer - 49€' },
      { value: 'home-swedish', label: '🏠 Swedish Massage at Home - 75€' },
      { value: 'home-thai', label: '🏠 Thai Massage at Home - 85€' },
      { value: 'home-hotstone', label: '🏠 Hot Stone Massage at Home - 95€' },
      { value: 'home-aroma', label: '🏠 Aromatherapy Massage at Home - 90€' },
      { value: 'home-deep', label: '🏠 Deep Tissue Massage at Home - 90€' },
      { value: 'home-reflex', label: '🏠 Reflexology Massage at Home - 80€' }
    ]
  }

  const labels = t[language as keyof typeof t]
  const serviceList = services[language as keyof typeof services]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">{labels.title}</h2>
        <div className="contact-content">
          <form 
            className="contact-form" 
            action="https://formspree.io/f/mojnjjko" 
            method="POST"
          >
            <input 
              type="text" 
              name="name" 
              placeholder={labels.name} 
              required 
            />
            <input 
              type="email" 
              name="email" 
              placeholder={labels.email} 
              required 
            />
            <input 
              type="tel" 
              name="phone" 
              placeholder={labels.phone} 
              required 
            />
            <select name="service" required>
              <option value="">{labels.service}</option>
              {serviceList.map((svc, idx) => (
                <option key={idx} value={svc.value}>{svc.label}</option>
              ))}
            </select>
            <input 
              type="date" 
              name="date" 
              required 
            />
            <input 
              type="text" 
              name="address" 
              placeholder={labels.address}
            />
            <textarea 
              name="message" 
              placeholder={labels.message} 
              rows={4}
            ></textarea>
            <button type="submit" className="cta-button">
              {labels.button}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
