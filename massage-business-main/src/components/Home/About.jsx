import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
    return (
        <div className="container-fluid about py-5">
            <div className="container py-5">
                <div className="row g-5 align-items-center">
                    <div className="col-12 col-lg-5">
                        <figure className="about-hero-figure mb-0">
                            <img
                                src="/img/about-main.png"
                                className="img-fluid rounded shadow about-hero-img"
                                alt="Therapist performing therapeutic massage in a bright spa studio"
                            />
                        </figure>
                    </div>
                    <div className="col-12 col-lg-7">
                        <p className="fs-4 text-uppercase text-primary">About us</p>
                        <h1 className="display-4 mb-4">Specialized in all kinds of massage</h1>
                        <p className="mb-4">We are a massage-only practice. From gentle relaxation and Swedish work to deep tissue, sports recovery, and hot stone therapy, every session is built around your goals — pain relief, stress reduction, mobility, or athletic recovery.</p>
                        <div className="row g-4">
                            <div className="col-12 col-md-6">
                                <div className="d-flex align-items-center">
                                    <i className="fas fa-user-md fa-3x text-primary"></i>
                                    <div className="ms-4">
                                        <h5 className="mb-2">Licensed therapists</h5>
                                        <p className="mb-0">Experienced in multiple modalities so we can match the right technique to your body.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="d-flex align-items-center">
                                    <i className="fas fa-spa fa-3x text-primary"></i>
                                    <div className="ms-4">
                                        <h5 className="mb-2">Custom sessions</h5>
                                        <p className="mb-0">Pressure, focus areas, and duration tailored to you — not a one-size-fits-all menu.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Link to={{ pathname: '/', hash: 'services' }} className="btn btn-primary btn-primary-outline-0 rounded-pill py-3 px-5 mt-4 d-inline-block">View massage services</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
