import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const tagline = 'Specialized in all kinds of massage — therapeutic, relaxation, and sports-focused bodywork tailored to you.'

const slides = [
    {
        src: '/img/hero-side-massage.png',
        alt: 'Therapist performing neck and shoulder massage in a bright spa setting',
    },
    {
        src: '/img/hero-neck-massage.png',
        alt: 'Client receiving a gentle neck and head massage',
    },
    {
        src: '/img/hero-wooden-tool-massage.png',
        alt: 'Therapeutic bodywork with traditional wooden massage tools',
    },
]

const CAROUSEL_INTERVAL = 5500

const Hero = () => {
    const carouselRef = useRef(null)

    useEffect(() => {
        const el = carouselRef.current
        const Bootstrap = typeof window !== 'undefined' ? window.bootstrap : null
        if (!el || !Bootstrap?.Carousel) return undefined

        const CarouselCtor = Bootstrap.Carousel
        let instance = CarouselCtor.getInstance?.(el)
        if (!instance) {
            instance = new CarouselCtor(el, {
                interval: CAROUSEL_INTERVAL,
                keyboard: true,
                pause: 'hover',
                wrap: true,
                touch: true,
            })
        }

        instance.cycle()

        return () => {
            CarouselCtor.getInstance?.(el)?.dispose()
        }
    }, [])

    return (
        <div className="container-fluid carousel-header px-0">
            <div
                ref={carouselRef}
                id="carouselId"
                className="carousel slide carousel-fade"
            >
                <div className="carousel-indicators">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            data-bs-target="#carouselId"
                            data-bs-slide-to={i}
                            className={i === 0 ? 'active' : ''}
                            aria-current={i === 0 ? 'true' : undefined}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>
                <div className="carousel-inner" role="listbox">
                    {slides.map((slide, i) => (
                        <div key={slide.src} className={`carousel-item${i === 0 ? ' active' : ''}`}>
                            <img
                                src={slide.src}
                                className="img-fluid hero-carousel-img"
                                alt={slide.alt}
                                decoding="async"
                                fetchPriority={i === 0 ? 'high' : 'low'}
                            />
                            <div className="carousel-caption hero-carousel-caption">
                                <div className="p-3 hero-caption-inner" style={{ maxWidth: '920px' }}>
                                    <p className="hero-welcome-eyebrow mb-0">Welcome to</p>
                                    <h1 className="hero-welcome-title mb-0">
                                        Chey Massage <span className="hero-welcome-accent">&amp;</span> Spa
                                    </h1>
                                    <p className="hero-tagline mx-md-5 fs-5 px-md-4 mb-5 mt-4">{tagline}</p>
                                    <div className="d-flex align-items-center justify-content-center flex-wrap gap-2">
                                        <Link
                                            className="btn btn-light btn-light-outline-0 rounded-pill py-3 px-5 me-md-2 shadow-sm"
                                            to={{ pathname: '/', hash: 'services' }}
                                        >
                                            Our services
                                        </Link>
                                        <Link
                                            className="btn btn-primary btn-primary-outline-0 rounded-pill py-3 px-5 shadow-sm"
                                            to={{ pathname: '/', hash: 'appointment' }}
                                        >
                                            Book a session
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#carouselId"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon" aria-hidden="true" />
                    <span className="visually-hidden">Previous</span>
                </button>
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#carouselId"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon" aria-hidden="true" />
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    )
}

export default Hero
