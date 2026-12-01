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
            <Charges />
            <Advisor />
        </div>
    )
}

export default Home
