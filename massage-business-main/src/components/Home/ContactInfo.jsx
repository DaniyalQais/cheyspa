import React from 'react'

const ContactInfo = () => {
    return (
        <div className="container-fluid pb-5">
            <div className="container py-5">
                <div className="row g-4 align-items-center">
                    <div className="col-12">
                        <div className="row g-4">
                            <div className="col-lg-6">
                                <div className="d-inline-flex bg-light w-100 border border-primary p-4 rounded">
                                    <i className="fas fa-map-marker-alt fa-2x text-primary me-4"></i>
                                    <div>
                                        <h4>Address</h4>
                                        <p className="mb-0">300 Harrison Ave, Boston, MA 02118</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="d-inline-flex bg-light w-100 border border-primary p-4 rounded">
                                    <i className="fa fa-phone-alt fa-2x text-primary me-4"></i>
                                    <div>
                                        <h4>Telephone</h4>
                                        <p className="mb-0"><a href="tel:+15859671964" className="text-body text-decoration-none">+1 (585) 967-1964</a></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12">
                        <div className="rounded overflow-hidden">
                            <iframe
                                className="w-100"
                                style={{ height: '450px', marginBottom: '-6px' }}
                                src="https://www.google.com/maps?q=300+Harrison+Ave,+Boston,+MA+02118&output=embed&z=16"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Map"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactInfo
