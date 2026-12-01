import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://a2z-tour.vercel.app'

const pageSEO = {
  '/': {
    title: 'A2Z Tour and Travels Jaipur | Taxi, Cab Rental & Rajasthan Tours',
    description: 'Book comfortable taxi and car rental services in Jaipur with A2Z Tour and Travels. Explore Jaipur sightseeing, Rajasthan tours and outstation trips with Swift Dzire, Ertiga, Innova Crysta and more.',
    keywords: 'A2Z Tour and Travels, A2Z Travels, A2Z Tour & Travels Jaipur, tour and travels in Jaipur, taxi service Jaipur, car rental Jaipur, Jaipur sightseeing, Rajasthan tour packages'
  },
  '/about': {
    title: 'About A2Z Tour and Travels | Jaipur Travel Company',
    description: 'Know more about A2Z Tour and Travels, your travel partner for Jaipur sightseeing, Rajasthan trips, car rentals and comfortable outstation journeys.',
    keywords: 'about A2Z Tour and Travels, A2Z Travels Jaipur, Jaipur travel company'
  },
  '/itinerary': {
    title: 'Tour Itineraries & Travel Routes | A2Z Tour and Travels Jaipur',
    description: 'Explore travel itineraries and trip routes with A2Z Tour and Travels. Plan Jaipur, Rajasthan and outstation journeys with convenient car options.',
    keywords: 'Jaipur tour itinerary, Rajasthan travel itinerary, A2Z Tours itinerary, Jaipur to Delhi cab'
  },
  '/contact': {
    title: 'Contact A2Z Tour and Travels Jaipur | Call & WhatsApp',
    description: 'Contact A2Z Tour and Travels for Jaipur taxi booking, sightseeing, car rentals and outstation trip enquiries. Call or WhatsApp our team.',
    keywords: 'contact A2Z Tour and Travels, A2Z Travels phone number, Jaipur taxi booking contact'
  },
  '/book': {
    title: 'Book a Taxi or Tour | A2Z Tour and Travels Jaipur',
    description: 'Request a trip booking with A2Z Tour and Travels. Share your pickup, destination, travel date and vehicle preference for Jaipur and outstation travel.',
    keywords: 'book taxi Jaipur, book tour Jaipur, A2Z Tour and Travels booking, Jaipur cab booking'
  },
  '/services': {
    title: 'Taxi & Car Rental Services in Jaipur | A2Z Tour and Travels',
    description: 'Explore Swift Dzire, Maruti Ertiga, Innova Crysta, Toyota Etios and Tuk Tuk rental options with A2Z Tour and Travels in Jaipur.',
    keywords: 'car rental Jaipur, taxi service Jaipur, Swift Dzire rental Jaipur, Ertiga rental Jaipur, Innova Crysta Jaipur'
  },
  '/sedan': {
    title: 'Swift Dzire Taxi & Rental | A2Z Tour and Travels Jaipur',
    description: 'Explore Swift Dzire sedan travel for comfortable local rides, Jaipur sightseeing and outstation journeys with A2Z Tour and Travels.',
    keywords: 'Swift Dzire taxi Jaipur, sedan rental Jaipur, A2Z Tour and Travels'
  },
  '/ertiga': {
    title: 'Maruti Ertiga Rental | A2Z Tour and Travels Jaipur',
    description: 'Choose a spacious Maruti Ertiga for family travel, Jaipur sightseeing and outstation trips with A2Z Tour and Travels.',
    keywords: 'Ertiga rental Jaipur, Ertiga taxi Jaipur, family car rental Jaipur'
  },
  '/crysta': {
    title: 'Innova Crysta Rental | A2Z Tour and Travels Jaipur',
    description: 'Travel in comfort with an Innova Crysta for Jaipur sightseeing, family trips and outstation journeys with A2Z Tour and Travels.',
    keywords: 'Innova Crysta rental Jaipur, Crysta taxi Jaipur, premium cab Jaipur'
  },
  '/etios': {
    title: 'Toyota Etios Taxi & Rental | A2Z Tour and Travels Jaipur',
    description: 'Book Toyota Etios travel for comfortable and budget-friendly local and outstation journeys with A2Z Tour and Travels.',
    keywords: 'Toyota Etios taxi Jaipur, Etios rental Jaipur, budget taxi Jaipur'
  },
  '/tuktuk': {
    title: 'Tuk Tuk & Auto Rickshaw Rides | A2Z Tour and Travels Jaipur',
    description: 'Explore local Jaipur streets and nearby places with Tuk Tuk and auto rickshaw travel options from A2Z Tour and Travels.',
    keywords: 'Tuk Tuk Jaipur, auto rickshaw Jaipur, local Jaipur rides'
  }
}

const SEO = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pageSEO[pathname] || pageSEO['/']
    const canonicalURL = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`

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
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', canonicalURL)
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)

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
      image: `${SITE_URL}/og-image.jpg`,
      telephone: '+918955229556',
      email: 'rajputnidhu118@gmail.com',
      areaServed: {
        '@type': 'City',
        name: 'Jaipur',
        containedInPlace: { '@type': 'State', name: 'Rajasthan' }
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Jaipur',
        addressRegion: 'Rajasthan',
        addressCountry: 'IN'
      },
      description: 'Taxi, car rental, Jaipur sightseeing and outstation travel services.'
    })
  }, [pathname])

  return null
}

export default SEO
