import React from 'react'

/** Massage-related imagery only — service photos, hero shots, studio session, therapeutic stock */
const galleryImages = [
    { src: '/img/massage-swedish.png', alt: 'Swedish relaxation massage in a bright spa setting' },
    { src: '/img/massage-deep-tissue.png', alt: 'Deep tissue work on shoulder and upper back' },
    { src: '/img/massage-foot.png', alt: 'Therapeutic foot and lower-leg massage' },
    { src: '/img/massage-sports.png', alt: 'Sports massage and mobility-focused bodywork' },
    { src: '/img/massage-hot-stone.png', alt: 'Hot stone placement along the spine' },
    { src: '/img/massage-oil.png', alt: 'Massage oil poured for a smooth oil massage session' },
    { src: '/img/hero-side-massage.png', alt: 'Massage therapist working neck and shoulders at the table' },
    { src: '/img/hero-neck-massage.png', alt: 'Gentle neck and head massage' },
    { src: '/img/hero-wooden-tool-massage.png', alt: 'Therapeutic bodywork with wooden tools' },
    { src: '/img/about-main.png', alt: 'Therapist performing massage in a calm treatment room' },
]

const HIDE_LAST_ON_LG_FROM_INDEX = galleryImages.length - 2

const Gallery = () => {
    return (
        <div className="container-fluid gallery py-5">
            <div className="container py-5">
                <div className="text-center mx-auto mb-5" style={{ maxWidth: '800px' }}>
                    <p className="fs-4 text-uppercase text-primary">Gallery</p>
                    <h1 className="display-4 mb-4">Inside Chey Massage &amp; Spa</h1>
                </div>
                <div className="tab-class">
                    <div className="tab-content">
                        <div className="tab-pane fade show p-0 active">
                            <div className="row g-4">
                                {galleryImages.map((item, index) => (
                                    <div
                                        key={`${item.src}-${index}`}
                                        className={`col-6 col-md-4 col-lg-3${index >= HIDE_LAST_ON_LG_FROM_INDEX ? ' d-lg-none' : ''}`}
                                    >
                                        <div className="gallery-img">
                                            <img
                                                className="img-fluid rounded w-100"
                                                src={item.src}
                                                alt={item.alt}
                                                loading="lazy"
                                                decoding="async"
                                                style={{ width: '100%', height: '220px', objectFit: 'cover' }}
                                            />
                                            <div className="gallery-overlay p-4">
                                                <h4 className="text-secondary">Chey Massage &amp; Spa</h4>
                                            </div>
                                            <div className="search-icon">
                                                <a href={item.src} data-lightbox="gallery" className="my-auto">
                                                    <i className="fas fa-search-plus btn-primary btn-primary-outline-0 rounded-circle p-3"></i>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Gallery
