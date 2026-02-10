interface ServicesProps {
  language: string
}

export default function Services({ language }: ServicesProps) {
  const t = {
    fr: { title: 'Nos Services' },
    en: { title: 'Our Services' }
  }

  const services = {
    fr: [
      { name: 'Massage Suédois', desc: 'Technique classique pour détendre les muscles et améliorer la circulation.', price: '60€ / 1h', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800' },
      { name: 'Massage Thaïlandais', desc: 'Étirements et pressions pour libérer les tensions profondes.', price: '70€ / 1h', img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800' },
      { name: 'Massage aux Pierres Chaudes', desc: 'Relaxation profonde avec des pierres volcaniques chauffées.', price: '80€ / 1h', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800' },
      { name: 'Massage Aromathérapie', desc: 'Massage doux avec des huiles essentielles thérapeutiques.', price: '75€ / 1h', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800' },
      { name: 'Massage des Tissus Profonds', desc: 'Pression intense pour soulager les douleurs chroniques.', price: '75€ / 1h', img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800' },
      { name: 'Massage Réflexologie', desc: 'Stimulation des points de pression des pieds et des mains.', price: '65€ / 1h', img: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800' },
      { name: '🏠 Massage à Domicile', desc: 'Tous nos services disponibles chez vous. Nous venons à votre domicile pour votre confort.', price: '+15€ (frais de déplacement)', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800' }
    ],
    en: [
      { name: 'Swedish Massage', desc: 'Classic technique to relax muscles and improve circulation.', price: '60€ / 1h', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800' },
      { name: 'Thai Massage', desc: 'Stretching and pressure to release deep tensions.', price: '70€ / 1h', img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800' },
      { name: 'Hot Stone Massage', desc: 'Deep relaxation with heated volcanic stones.', price: '80€ / 1h', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800' },
      { name: 'Aromatherapy Massage', desc: 'Gentle massage with therapeutic essential oils.', price: '75€ / 1h', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800' },
      { name: 'Deep Tissue Massage', desc: 'Intense pressure to relieve chronic pain.', price: '75€ / 1h', img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800' },
      { name: 'Reflexology Massage', desc: 'Stimulation of pressure points on feet and hands.', price: '65€ / 1h', img: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800' },
      { name: '🏠 Home Massage', desc: 'All our services available at your home. We come to you for your comfort.', price: '+15€ (travel fee)', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800' }
    ]
  }

  const labels = t[language as keyof typeof t]
  const serviceList = services[language as keyof typeof services]

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">{labels.title}</h2>
        <div className="services-grid">
          {serviceList.map((service, idx) => (
            <div key={idx} className="service-card">
              <div className="service-image" style={{ backgroundImage: `url(${service.img})` }}></div>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
              <span className="price">{service.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
