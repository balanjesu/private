interface GalleryProps {
  language: string
}

export default function Gallery({ language }: GalleryProps) {
  const t = {
    fr: { title: 'Notre Espace' },
    en: { title: 'Our Space' }
  }

  const images = [
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800',
    'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800',
    'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
    'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800',
    'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800',
    'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800'
  ]

  const labels = t[language as keyof typeof t]

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <h2 className="section-title">{labels.title}</h2>
        <div className="gallery-grid">
          {images.map((img, idx) => (
            <div key={idx} className="gallery-item" style={{ backgroundImage: `url(${img})` }}></div>
          ))}
        </div>
      </div>
    </section>
  )
}
