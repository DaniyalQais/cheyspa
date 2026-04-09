import React from 'react'
import Hero from '../components/Home/Hero'
import Services from '../components/Home/Services'
import About from '../components/Home/About'
import Appointment from '../components/Home/Appointment'
import Gallery from '../components/Home/Gallery'
import Team from '../components/Home/Team'
import Testimonial from '../components/Home/Testimonial'
import ContactInfo from '../components/Home/ContactInfo'

const Home = () => {
    return (
        <main>
            <section id="home" aria-label="Home">
                <Hero />
            </section>
            <section id="services" aria-label="Services">
                <Services />
            </section>
            <section id="about" aria-label="About">
                <About />
            </section>
            <section id="appointment" aria-label="Book appointment">
                <Appointment />
            </section>
            <section id="gallery" aria-label="Gallery">
                <Gallery />
            </section>
            <section id="team" aria-label="Team">
                <Team />
            </section>
            <section id="testimonial" aria-label="Testimonials">
                <Testimonial />
            </section>
            <section id="contact" aria-label="Contact">
                <ContactInfo />
            </section>
        </main>
    )
}

export default Home
