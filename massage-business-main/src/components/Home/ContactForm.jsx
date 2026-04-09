import React from 'react'
import { openWhatsAppWithText } from '../../utils/whatsapp'
import { MASSAGE_TYPE_OPTIONS } from '../../constants/massageTypes'

const ContactForm = () => {
    const handleSubmit = (e) => {
        e.preventDefault()
        const form = e.currentTarget
        const firstName = form.firstName.value.trim()
        const lastName = form.lastName.value.trim()
        const massageSelect = form.elements.massageType
        const massageLabel =
            massageSelect?.options[massageSelect.selectedIndex]?.text?.trim() || '—'
        const message = form.message.value.trim()

        const lines = [
            `Hello Chey Massage & Spa,`,
            ``,
            `Contact form message`,
            ``,
            `First name: ${firstName || '—'}`,
            `Last name: ${lastName || '—'}`,
            `Massage type: ${massageLabel}`,
            ``,
            message || '(No message text)',
        ]

        openWhatsAppWithText(lines.join('\n'))
    }

    return (
        <div className="container-fluid contact py-5">
            <div className="container py-5">
                <div className="row g-4 align-items-center">
                    <div className="col-lg-6">
                        <div className="contact-form p-5 bg-light rounded">
                            <p className="fs-4 text-uppercase text-primary">Get In Touch</p>
                            <h1 className="display-4 mb-4">Contact us about massage</h1>
                            <form onSubmit={handleSubmit} noValidate>
                                <div className="row g-3">
                                    <div className="col-lg-6">
                                        <label htmlFor="contact-first-name" className="form-label fw-semibold">
                                            First name
                                        </label>
                                        <input
                                            id="contact-first-name"
                                            name="firstName"
                                            type="text"
                                            className="form-control py-3 border-0"
                                            placeholder="First Name"
                                            required
                                            autoComplete="given-name"
                                        />
                                    </div>
                                    <div className="col-lg-6">
                                        <label htmlFor="contact-last-name" className="form-label fw-semibold">
                                            Last name
                                        </label>
                                        <input
                                            id="contact-last-name"
                                            name="lastName"
                                            type="text"
                                            className="form-control py-3 border-0"
                                            placeholder="Last Name"
                                            required
                                            autoComplete="family-name"
                                        />
                                    </div>
                                    <div className="col-lg-12">
                                        <label htmlFor="contact-massage-type" className="form-label fw-semibold">
                                            Massage type
                                        </label>
                                        <select
                                            id="contact-massage-type"
                                            name="massageType"
                                            className="form-select py-3 border-0"
                                            defaultValue=""
                                            required
                                            aria-label="Massage type"
                                        >
                                            <option value="" disabled>
                                                Select massage type
                                            </option>
                                            {MASSAGE_TYPE_OPTIONS.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-lg-12">
                                        <label htmlFor="contact-message" className="form-label fw-semibold">
                                            Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            className="form-control border-0 py-3"
                                            rows="6"
                                            placeholder="Your message"
                                            required
                                        />
                                    </div>
                                    <div className="col-lg-12">
                                        <button className="btn btn-primary btn-primary-outline-0 w-100 py-3" type="submit">
                                            Send Message
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="contact-img rounded">
                            <img src="/img/contact.jpg" className="img-fluid w-100 rounded" alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactForm
