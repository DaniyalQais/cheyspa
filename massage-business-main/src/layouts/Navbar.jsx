import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const sectionTo = (id) => ({ pathname: '/', hash: id })

const Navbar = () => {
    const location = useLocation()

    const hashActive = (id) =>
        location.pathname === '/' && location.hash === `#${id}` ? 'active' : ''

    const homeActive = () =>
        location.pathname === '/' && !location.hash ? 'active' : ''

    return (
        <header className="site-header sticky-top px-0">
            <div className="site-topbar d-none d-lg-block">
                <div className="container">
                    <div className="site-topbar-inner d-flex flex-wrap align-items-center justify-content-between gap-3 py-2">
                        <div className="d-flex flex-wrap gap-4">
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=300+Harrison+Ave,+Boston,+MA+02118"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="site-topbar-link"
                            >
                                <i className="fas fa-map-marker-alt site-topbar-icon me-2" aria-hidden="true" />
                                <span>300 Harrison Ave, Boston</span>
                            </a>
                            <a href="tel:+15859671964" className="site-topbar-link">
                                <i className="fas fa-phone-alt site-topbar-icon me-2" aria-hidden="true" />
                                <span>+1 (585) 967-1964</span>
                            </a>
                        </div>
                        <p className="site-topbar-tag mb-0 d-none d-xl-block">Therapeutic massage &amp; relaxation</p>
                    </div>
                </div>
            </div>

            <div className="site-navbar-shell">
                <div className="container">
                    <nav className="navbar navbar-light navbar-expand-xl site-navbar py-2 py-xl-3" aria-label="Main">
                        <Link to="/" className="navbar-brand site-brand me-0 me-xl-4">
                            <span className="site-brand-inner">
                                <span className="site-brand-highlight">Chey</span>
                                <span className="site-brand-rest">
                                    Massage{' '}
                                    <span className="site-brand-amp">&amp;</span>
                                    {' '}
                                    Spa
                                </span>
                            </span>
                        </Link>

                        <button
                            className="navbar-toggler site-nav-toggler border-0 shadow-none px-3"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarCollapse"
                            aria-controls="navbarCollapse"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon" />
                        </button>

                        <div className="collapse navbar-collapse site-navbar-collapse" id="navbarCollapse">
                            <div className="navbar-nav mx-auto site-nav-links border-0 gap-lg-2">
                                <Link to="/" className={`nav-link site-nav-link ${homeActive()}`}>
                                    Home
                                </Link>
                                <Link to={sectionTo('about')} className={`nav-link site-nav-link ${hashActive('about')}`}>
                                    About
                                </Link>
                                <Link to={sectionTo('services')} className={`nav-link site-nav-link ${hashActive('services')}`}>
                                    Services
                                </Link>
                                <Link to={sectionTo('gallery')} className={`nav-link site-nav-link ${hashActive('gallery')}`}>
                                    Gallery
                                </Link>
                                <Link to={sectionTo('contact')} className={`nav-link site-nav-link ${hashActive('contact')}`}>
                                    Contact
                                </Link>
                            </div>
                            <div className="d-flex align-items-stretch align-items-xl-center pt-3 pt-xl-0">
                                <Link to={sectionTo('appointment')} className="btn site-nav-cta w-100 w-xl-auto text-nowrap">
                                    Book appointment
                                </Link>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Navbar
