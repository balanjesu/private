interface NavbarProps {
  language: string
  setLanguage: (lang: string) => void
}

export default function Navbar({ language, setLanguage }: NavbarProps) {
  const t = {
    fr: { home: 'Accueil', services: 'Services', gallery: 'Galerie', about: 'À Propos', contact: 'Contact' },
    en: { home: 'Home', services: 'Services', gallery: 'Gallery', about: 'About', contact: 'Contact' }
  }

  const labels = t[language as keyof typeof t]

  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">New Buddha</div>
        <ul className="nav-menu">
          <li><a href="#home">{labels.home}</a></li>
          <li><a href="#services">{labels.services}</a></li>
          <li><a href="#gallery">{labels.gallery}</a></li>
          <li><a href="#about">{labels.about}</a></li>
          <li><a href="#contact">{labels.contact}</a></li>
        </ul>
        <div className="language-switcher">
          <button 
            className={`lang-btn ${language === 'fr' ? 'active' : ''}`}
            onClick={() => setLanguage('fr')}
          >
            FR
          </button>
          <button 
            className={`lang-btn ${language === 'en' ? 'active' : ''}`}
            onClick={() => setLanguage('en')}
          >
            EN
          </button>
        </div>
      </div>
    </nav>
  )
}
