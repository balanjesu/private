interface AboutProps {
  language: string
}

export default function About({ language }: AboutProps) {
  const t = {
    fr: {
      title: 'À Propos de New Buddha',
      para1: 'New Buddha est un centre de bien-être dédié à votre relaxation et à votre santé. Nos thérapeutes certifiés combinent des techniques ancestrales et modernes pour vous offrir une expérience de massage unique et personnalisée.',
      para2: 'Dans un environnement apaisant et harmonieux, laissez-vous transporter vers un état de sérénité profonde. Chaque séance est conçue pour répondre à vos besoins spécifiques et vous aider à retrouver l\'équilibre corps-esprit.'
    },
    en: {
      title: 'About New Buddha',
      para1: 'New Buddha is a wellness center dedicated to your relaxation and health. Our certified therapists combine ancient and modern techniques to offer you a unique and personalized massage experience.',
      para2: 'In a soothing and harmonious environment, let yourself be transported to a state of deep serenity. Each session is designed to meet your specific needs and help you regain mind-body balance.'
    }
  }

  const labels = t[language as keyof typeof t]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800)' }}></div>
          <div className="about-text">
            <h2>{labels.title}</h2>
            <p>{labels.para1}</p>
            <p>{labels.para2}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
