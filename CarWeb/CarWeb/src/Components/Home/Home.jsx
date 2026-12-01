import React from 'react'
import Hero from '../Hero/Hero'
import Charges from '../Charges/Charges'
import Advisor from '../Trip Advisor/Advisor'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div>
            <Hero />
            <section className="bg-[#F5EBDD] px-5 md:px-10 py-12 md:py-16">
                <div className="max-w-5xl mx-auto text-center">
                    <p className="text-[#70462E] text-xs md:text-sm tracking-[3px] uppercase font-semibold mb-3">
                        A2Z Tour and Travels · Jaipur, Rajasthan
                    </p>
                    <h2 className="text-2xl md:text-4xl font-serif font-semibold text-[#101F23]">
                        Your Travel Partner for Jaipur and Rajasthan
                    </h2>
                    <p className="text-[#70462E]/90 text-sm md:text-base leading-7 mt-5">
                        A2Z Tour and Travels helps you plan comfortable journeys with car rental,
                        local taxi services, Jaipur sightseeing and outstation travel options.
                        Choose from Swift Dzire, Maruti Ertiga, Innova Crysta, Toyota Etios and
                        Tuk Tuk for city rides, family trips and travel across Rajasthan.
                        Get in touch with our team to discuss your route and travel requirements.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 mt-7">
                        <Link to="/services" className="rounded-full bg-[#101F23] text-[#F5EBDD] px-6 py-3 text-sm font-semibold hover:bg-[#70462E] transition">
                            Explore Our Vehicles
                        </Link>
                        <Link to="/contact" className="rounded-full border border-[#70462E] text-[#101F23] px-6 py-3 text-sm font-semibold hover:bg-[#D9AF6C] transition">
                            Contact A2Z Travels
                        </Link>
                    </div>
                </div>
            </section>
            <section className="bg-[#F5EBDD] px-5 md:px-10 pb-14">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#101F23] text-center">
                        Tour and Travels in Jaipur for Local & Outstation Trips
                    </h2>
                    <p className="text-[#70462E]/90 text-sm md:text-base leading-7 mt-5">
                        Planning a trip around the Pink City? A2Z Tour and Travels provides travel enquiry
                        and vehicle options for Jaipur local travel, sightseeing and journeys to destinations
                        across Rajasthan and nearby cities. Choose a Swift Dzire, Ertiga, Innova Crysta,
                        Toyota Etios or Tuk Tuk according to your group and travel needs.
                    </p>
                    <h3 className="text-xl md:text-2xl font-serif font-semibold text-[#101F23] mt-8">
                        Car Rental and Taxi Options
                    </h3>
                    <p className="text-[#70462E]/90 text-sm md:text-base leading-7 mt-3">
                        Whether you need a sedan for a city ride or a spacious vehicle for a family journey,
                        explore our <Link to="/services" className="underline font-semibold">Jaipur car rental and taxi services</Link>.
                        You can also view individual <Link to="/sedan" className="underline font-semibold">Swift Dzire</Link>,
                        <Link to="/ertiga" className="underline font-semibold"> Ertiga</Link> and
                        <Link to="/crysta" className="underline font-semibold"> Innova Crysta</Link> options before sending a trip enquiry.
                    </p>
                    <h3 className="text-xl md:text-2xl font-serif font-semibold text-[#101F23] mt-8">
                        Frequently Asked Questions
                    </h3>
                    <div className="mt-4 space-y-5">
                        <div>
                            <h4 className="font-semibold text-[#101F23]">Does A2Z Tour and Travels offer Jaipur sightseeing?</h4>
                            <p className="text-[#70462E]/90 text-sm leading-7 mt-1">Jaipur sightseeing and local travel are among the travel options described on our website. Contact us to discuss your route and requirements.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-[#101F23]">Which vehicles can I enquire about?</h4>
                            <p className="text-[#70462E]/90 text-sm leading-7 mt-1">You can explore Swift Dzire, Maruti Ertiga, Innova Crysta, Toyota Etios and Tuk Tuk options on our services page.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-[#101F23]">How can I enquire about a trip?</h4>
                            <p className="text-[#70462E]/90 text-sm leading-7 mt-1">Visit our <Link to="/book" className="underline font-semibold">booking enquiry page</Link> or <Link to="/contact" className="underline font-semibold">contact A2Z Tour and Travels</Link> by phone or WhatsApp.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Charges />
            <Advisor />
        </div>
    )
}

export default Home
