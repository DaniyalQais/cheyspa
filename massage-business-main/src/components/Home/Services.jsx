import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate, stagger } from 'animejs'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import './Services.premium.scss'

const ServicesAmbient3D = lazy(() => import('./ServicesAmbient3D'))

const serviceData = [
    {
        title: 'Swedish massage',
        img: '/img/massage-swedish.png',
        desc: 'Classic relaxation massage with long, flowing strokes and light-to-medium pressure — perfect for stress relief, circulation, and overall calm.',
    },
    {
        title: 'Deep tissue massage',
        img: '/img/massage-deep-tissue.png',
        desc: 'Firm, focused pressure on deeper muscle layers and fascia — excellent for chronic tightness, desk posture, and stubborn knots.',
    },
    {
        title: 'FT massage (foot massage)',
        img: '/img/massage-foot.png',
        desc: 'Dedicated foot and lower-leg work to ease standing, walking, running, and everyday fatigue. Great on its own or after a full-body session.',
    },
    {
        title: 'Sports massage',
        img: '/img/massage-sports.png',
        desc: 'Pre- or post-activity work to support performance, recovery, and mobility.',
    },
    {
        title: 'Hot stone massage',
        img: '/img/massage-hot-stone.png',
        desc: 'Warm stones combined with massage to relax muscles and improve circulation.',
    },
    {
        title: 'Oil massage',
        img: '/img/massage-oil.png',
        desc: 'Smooth, gliding strokes with quality oils to hydrate the skin, ease tension, and help you fully relax from head to toe.',
    },
]

const TITLE_WORDS = ['Massage', 'therapy', '—', 'all', 'modalities']

const headerEase = [0.22, 1, 0.36, 1]

const containerVariants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.08, delayChildren: 0.06 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: headerEase },
    },
}

function ServiceCard({ service }) {
    const rootRef = useRef(null)
    const [spot, setSpot] = useState({ x: 50, y: 50 })
    const cardReduceMotion = useReducedMotion()

    const onPointerMove = useCallback((e) => {
        const el = rootRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        setSpot({
            x: ((e.clientX - r.left) / r.width) * 100,
            y: ((e.clientY - r.top) / r.height) * 100,
        })
    }, [])

    const onPointerLeave = useCallback(() => {
        setSpot({ x: 50, y: 50 })
    }, [])

    return (
        <motion.div
            ref={rootRef}
            className="col-12 col-lg-6"
            variants={cardVariants}
            style={{ '--sx': `${spot.x}%`, '--sy': `${spot.y}%` }}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
        >
            <motion.article
                className="services-premium__card h-100"
                whileHover={
                    cardReduceMotion
                        ? {}
                        : { y: -6, transition: { type: 'spring', stiffness: 320, damping: 22 } }
                }
                whileTap={{ scale: 0.992 }}
            >
                <div className="row align-items-center g-3 g-lg-2">
                    <div className="col-12 col-sm-4">
                        <div className="services-premium__img-shell d-flex align-items-center justify-content-center">
                            <img
                                src={service.img}
                                className="img-fluid rounded w-100"
                                style={{ height: '200px', objectFit: 'cover' }}
                                alt={service.title}
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                    <div className="col-12 col-sm-8">
                        <div className="services-content text-start">
                            <h3 className="h4 mb-2">{service.title}</h3>
                            <p className="text-muted mb-0 small">{service.desc}</p>
                            <Link
                                to={{ pathname: '/', hash: 'appointment' }}
                                className="btn btn-primary btn-primary-outline-0 rounded-pill py-2 px-4 mt-3"
                            >
                                Book this massage
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.article>
        </motion.div>
    )
}

const Services = () => {
    const reduceMotion = useReducedMotion()
    const headerRef = useRef(null)
    const accentRef = useRef(null)
    const ledeRef = useRef(null)
    const headerInView = useInView(headerRef, { once: true, margin: '-12% 0px' })
    const [introPlayed, setIntroPlayed] = useState(false)

    useEffect(() => {
        if (!headerInView || introPlayed || reduceMotion) {
            if (reduceMotion && headerInView) setIntroPlayed(true)
            return undefined
        }

        const bar = accentRef.current
        const words = headerRef.current?.querySelectorAll('.services-premium__word')
        const lede = ledeRef.current

        if (bar) {
            animate(bar, {
                width: ['0px', '120px'],
                duration: 950,
                ease: 'outQuart',
            })
        }

        if (words?.length) {
            animate(words, {
                opacity: [0, 1],
                y: [18, 0],
                duration: 720,
                delay: stagger(70, { start: 120 }),
                ease: 'outCubic',
            })
        }

        if (lede) {
            animate(lede, {
                opacity: [0, 1],
                y: [14, 0],
                duration: 780,
                delay: 420,
                ease: 'outQuart',
            })
        }

        setIntroPlayed(true)
        return undefined
    }, [headerInView, introPlayed, reduceMotion])

    return (
        <div className="container-fluid services py-5 services-premium">
            <div className="services-premium__bg" aria-hidden="true">
                {!reduceMotion && (
                    <Suspense fallback={null}>
                        <ServicesAmbient3D />
                    </Suspense>
                )}
                <div className="services-premium__veil" />
            </div>

            <div className="container py-5 services-premium__inner">
                <div
                    ref={headerRef}
                    className="mx-auto text-center mb-5"
                    style={{ maxWidth: '820px' }}
                >
                    <motion.p
                        className="fs-6 text-uppercase text-center services-premium__kicker text-secondary mb-0"
                        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-10% 0px' }}
                        transition={{ duration: 0.5, ease: headerEase }}
                    >
                        Our services
                    </motion.p>
                    <div className="services-premium__accent-wrap">
                        <div
                            ref={accentRef}
                            className={`services-premium__accent-bar${reduceMotion ? ' services-premium__accent-bar--full' : ''}`}
                        />
                    </div>
                    <h1
                        className={`display-3 services-premium__title${reduceMotion ? ' services-premium__title--static' : ''}`}
                    >
                        {TITLE_WORDS.map((word, i) => (
                            <span key={`${word}-${i}`} className="services-premium__word">
                                {word}
                                {i < TITLE_WORDS.length - 1 ? '\u00A0' : ''}
                            </span>
                        ))}
                    </h1>
                    <p
                        ref={ledeRef}
                        className={`fs-5 text-muted mt-3 mb-0 services-premium__lede${reduceMotion ? ' services-premium__lede--visible' : ''}`}
                    >
                        Specialized in all kinds of massage. Book the style you need or ask us to blend techniques in one session.
                    </p>
                </div>

                <motion.div
                    className="row g-4"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-8% 0px' }}
                >
                    {serviceData.map((service) => (
                        <ServiceCard key={service.title} service={service} />
                    ))}
                    <motion.div className="col-12 services-premium__cta-wrap text-center" variants={cardVariants}>
                        <motion.div
                            whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                        >
                            <Link
                                to={{ pathname: '/', hash: 'appointment' }}
                                className="btn btn-primary btn-primary-outline-0 rounded-pill py-3 px-5"
                            >
                                Schedule a session
                            </Link>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default Services
