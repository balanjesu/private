interface FooterProps {
  language: string
}

export default function Footer({ language }: FooterProps) {
  const t = {
    fr: { text: 'Tous droits réservés.' },
    en: { text: 'All rights reserved.' }
  }

  const labels = t[language as keyof typeof t]

  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; 2026 New Buddha. {labels.text}</p>
      </div>
    </footer>
  )
}
