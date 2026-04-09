import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            <div className="container-fluid footer py-5">
                <div className="container py-5">
                    <div className="row g-5">
                        <div className="col-12 col-sm-6 col-md-6 col-lg-6 col-xl-3">
                            <div className="footer-item">
                                <h4 className="mb-4 text-white">Chey Massage &amp; Spa</h4>
                                <p className="text-white">Tips on recovery, stretching, and self-care between sessions. We focus on massage — specialized in all kinds of massage for your wellness.</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-6 col-xl-3">
                            <div className="footer-item d-flex flex-column">
                                <h4 className="mb-4 text-white">Massage services</h4>
                                <Link to={{ pathname: '/', hash: 'services' }}><i className="fas fa-angle-right me-2"></i> Swedish massage</Link>
                                <Link to={{ pathname: '/', hash: 'services' }}><i className="fas fa-angle-right me-2"></i> Deep tissue</Link>
                                <Link to={{ pathname: '/', hash: 'services' }}><i className="fas fa-angle-right me-2"></i> FT massage (foot)</Link>
                                <Link to={{ pathname: '/', hash: 'services' }}><i className="fas fa-angle-right me-2"></i> Sports massage</Link>
                                <Link to={{ pathname: '/', hash: 'services' }}><i className="fas fa-angle-right me-2"></i> Hot stone</Link>
                                <Link to={{ pathname: '/', hash: 'services' }}><i className="fas fa-angle-right me-2"></i> Oil massage</Link>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-6 col-xl-3">
                            <div className="footer-item d-flex flex-column">
                                <h4 className="mb-4 text-white">Address</h4>
                                <p className="mb-0"><i className="fas fa-map-marker-alt text-secondary me-2"></i>300 Harrison Ave, Boston, MA 02118</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-6 col-xl-3">
                            <div className="footer-item d-flex flex-column">
                                <h4 className="mb-4 text-white">Contact</h4>
                                <p className="mb-0"><i className="fas fa-phone text-secondary me-2"></i><a href="tel:+15859671964" className="text-white text-decoration-none">+1 (585) 967-1964</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid copyright py-4">
                <div className="container">
                    <div className="row g-4 align-items-center">
                        <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                            <span className="text-light"><Link to="/"><i className="fas fa-copyright text-light me-2"></i>Chey Massage &amp; Spa</Link>, All rights reserved.</span>
                        </div>
                        <div className="col-md-6 my-auto text-center text-md-end text-white">
                            Designed By <a className="border-bottom" href="https://thenexusdynamics.com" target="_blank" rel="noopener noreferrer">thenexusdynamics.com</a>
                        </div>
                    </div>
                </div>
            </div>

            <a href="#" className="btn btn-primary btn-primary-outline-0 btn-md-square rounded-circle back-to-top"><i className="fa fa-arrow-up"></i></a>
        </>
    )
}

export default Footer
