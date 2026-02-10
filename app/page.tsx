'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Gallery from '@/components/Gallery'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import OfferModal from '@/components/OfferModal'

export default function Home() {
  const [language, setLanguage] = useState('fr')
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModal(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main>
      <OfferModal isOpen={showModal} onClose={() => setShowModal(false)} language={language} />
      <Navbar language={language} setLanguage={setLanguage} />
      <Hero language={language} onOfferClick={() => setShowModal(true)} />
      <Services language={language} />
      <Gallery language={language} />
      <About language={language} />
      <Contact language={language} />
      <Footer language={language} />
    </main>
  )
}
