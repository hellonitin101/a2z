import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://a2z-tour.vercel.app'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`

const pageSEO = {
  '/': {
    title: 'A2Z Tour and Travels Jaipur | Jaipur Taxi & Car Rental',
    description: 'Looking for tour and travels in Jaipur? A2Z Tour and Travels offers car rental, local taxi services, Jaipur sightseeing and outstation trips across Rajasthan. Explore our vehicles and plan your journey.',
    keywords: 'A2Z Tour and Travels Jaipur, A2Z Travels Jaipur, tour and travels in Jaipur, Jaipur taxi service, car rental in Jaipur, Jaipur sightseeing taxi, Rajasthan tour and travels'
  },
  '/about': {
    title: 'About A2Z Tour and Travels Jaipur | Rajasthan Travel',
    description: 'Learn about A2Z Tour and Travels and our car rental, Jaipur sightseeing, local taxi and outstation travel options across Rajasthan.',
    keywords: 'about A2Z Tour and Travels, A2Z Travels Jaipur, Jaipur travel company'
  },
  '/itinerary': {
    title: 'Jaipur Tour Itinerary & Outstation Routes | A2Z Travels',
    description: 'Explore Jaipur to Delhi, Jaipur to Ajmer and Golden Triangle travel routes with A2Z Tour and Travels. Plan your journey and enquire about vehicle options.',
    keywords: 'Jaipur tour itinerary, Jaipur to Delhi cab, Jaipur to Ajmer taxi, Golden Triangle tour from Jaipur'
  },
  '/contact': {
    title: 'Contact A2Z Tour and Travels Jaipur | Phone & WhatsApp',
    description: 'Contact A2Z Tour and Travels for Jaipur taxi booking, car rental, sightseeing and outstation trip enquiries. Call or WhatsApp to discuss your journey.',
    keywords: 'contact A2Z Tour and Travels, A2Z Travels phone number, Jaipur taxi booking contact'
  },
  '/book': {
    title: 'Book a Taxi in Jaipur | A2Z Tour and Travels',
    description: 'Send a trip enquiry to A2Z Tour and Travels. Share your pickup, destination, travel date and vehicle preference for Jaipur and outstation journeys.',
    keywords: 'book taxi Jaipur, Jaipur cab booking, A2Z Tour and Travels booking'
  },
  '/services': {
    title: 'Car Rental & Taxi Services in Jaipur | A2Z Tour and Travels',
    description: 'Explore Swift Dzire, Maruti Ertiga, Innova Crysta, Toyota Etios and Tuk Tuk travel options with A2Z Tour and Travels in Jaipur.',
    keywords: 'car rental Jaipur, taxi service Jaipur, Swift Dzire rental Jaipur, Ertiga rental Jaipur, Innova Crysta rental Jaipur'
  },
  '/sedan': {
    title: 'Swift Dzire Taxi in Jaipur | Sedan Rental - A2Z Travels',
    description: 'Explore Swift Dzire sedan travel for local rides, Jaipur sightseeing and outstation journeys with A2Z Tour and Travels.',
    keywords: 'Swift Dzire taxi Jaipur, sedan rental Jaipur, Dzire car hire Jaipur'
  },
  '/ertiga': {
    title: 'Maruti Ertiga Rental in Jaipur | A2Z Tour and Travels',
    description: 'Explore Maruti Ertiga travel for family journeys, Jaipur sightseeing and outstation trips with A2Z Tour and Travels.',
    keywords: 'Ertiga rental Jaipur, Ertiga taxi Jaipur, family car rental Jaipur'
  },
  '/crysta': {
    title: 'Innova Crysta Rental in Jaipur | A2Z Tour and Travels',
    description: 'Explore Innova Crysta travel for family trips, Jaipur sightseeing and outstation journeys with A2Z Tour and Travels.',
    keywords: 'Innova Crysta rental Jaipur, Crysta taxi Jaipur, premium cab Jaipur'
  },
  '/etios': {
    title: 'Toyota Etios Taxi in Jaipur | A2Z Tour and Travels',
    description: 'Explore Toyota Etios travel for local and outstation journeys with A2Z Tour and Travels in Jaipur.',
    keywords: 'Toyota Etios taxi Jaipur, Etios rental Jaipur, budget taxi Jaipur'
  },
  '/tuktuk': {
    title: 'Tuk Tuk & Auto Rickshaw in Jaipur | A2Z Travels',
    description: 'Explore local Jaipur streets and nearby places with Tuk Tuk and auto rickshaw travel options from A2Z Tour and Travels.',
    keywords: 'Tuk Tuk Jaipur, auto rickshaw Jaipur, local Jaipur rides'
  }
}

const SEO = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const page = pageSEO[normalizedPath] || pageSEO['/']
    const canonicalURL = `${SITE_URL}${normalizedPath}`

    document.title = page.title

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    setMeta('name', 'description', page.description)
    setMeta('name', 'keywords', page.keywords)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'A2Z Tour and Travels')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', canonicalURL)
    setMeta('property', 'og:image', DEFAULT_IMAGE)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', DEFAULT_IMAGE)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalURL

    let structuredData = document.getElementById('a2z-local-business-schema')
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = 'a2z-local-business-schema'
      structuredData.type = 'application/ld+json'
      document.head.appendChild(structuredData)
    }

    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      '@id': `${SITE_URL}/#travelagency`,
      name: 'A2Z Tour and Travels',
      alternateName: ['A2Z Tours & Travels', 'A2Z Travels'],
      url: `${SITE_URL}/`,
      image: DEFAULT_IMAGE,
      telephone: '+918955229556',
      email: 'rajputnidhu118@gmail.com',
      description: 'A2Z Tour and Travels offers car rental, local taxi services, Jaipur sightseeing and outstation travel enquiries.',
      areaServed: [
        { '@type': 'City', name: 'Jaipur' },
        { '@type': 'AdministrativeArea', name: 'Rajasthan' }
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Jaipur',
        addressRegion: 'Rajasthan',
        addressCountry: 'IN'
      },
      serviceType: [
        'Car rental',
        'Local taxi service',
        'Jaipur sightseeing',
        'Outstation travel'
      ]
    })
  }, [pathname])

  return null
}

export default SEO
