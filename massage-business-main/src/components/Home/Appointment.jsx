import React from 'react'
import { openWhatsAppWithText } from '../../utils/whatsapp'
import { MASSAGE_TYPE_OPTIONS } from '../../constants/massageTypes'

const Appointment = () => {
    const handleSubmit = (e) => {
        e.preventDefault()
        const form = e.currentTarget
        const firstName = form.firstName.value.trim()
        const lastName = form.lastName.value.trim()
        const dateRaw = form.preferredDate.value
        const comments = form.comments.value.trim()
        const massageSelect = form.elements.massageType
        const massageLabel =
            massageSelect?.options[massageSelect.selectedIndex]?.text?.trim() || '—'

        const lines = [
            `Hello Chey Massage & Spa,`,
            ``,
            `I'd like to book an appointment.`,
            ``,
            `First name: ${firstName || '—'}`,
            `Last name: ${lastName || '—'}`,
            `Massage type: ${massageLabel}`,
            `Preferred date: ${dateRaw || 'Flexible / to discuss'}`,
            ``,
            comments ? `Comments:\n${comments}` : ``,
        ]

        openWhatsAppWithText(lines.filter(Boolean).join('\n'))
    }

    return (
        <div className="container-fluid appointment py-5" style={{
            background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/img/appointment-background.jpg)',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover'
        }}>
            <div className="container py-5">
                <div className="row g-5 justify-content-center">
                    <div className="col-12 col-lg-8 col-xl-7">
                        <div className="appointment-form p-5">
                            <p className="fs-4 text-uppercase text-primary">Book a massage</p>
                            <h1 className="display-4 mb-4 text-white">Schedule your session</h1>
                            <form onSubmit={handleSubmit} noValidate>
                                <div className="row gy-3 gx-4">
                                    <div className="col-lg-6">
                                        <label htmlFor="appointment-first-name" className="visually-hidden">First name</label>
                                        <input
                                            id="appointment-first-name"
                                            name="firstName"
                                            type="text"
                                            className="form-control py-3 border-white bg-transparent text-white"
                                            placeholder="First Name"
                                            required
                                            autoComplete="given-name"
                                        />
                                    </div>
                                    <div className="col-lg-6">
                                        <label htmlFor="appointment-last-name" className="visually-hidden">Last name</label>
                                        <input
                                            id="appointment-last-name"
                                            name="lastName"
                                            type="text"
                                            className="form-control py-3 border-white bg-transparent text-white"
                                            placeholder="Last Name"
                                            required
                                            autoComplete="family-name"
                                        />
                                    </div>
                                    <div className="col-lg-12">
                                        <label htmlFor="appointment-massage-type" className="form-field-label">
                                            Massage type <span className="text-primary">*</span>
                                        </label>
                                        <select
                                            id="appointment-massage-type"
                                            name="massageType"
                                            className="form-select form-select-massage py-3"
                                            defaultValue=""
                                            required
                                            aria-label="Massage type"
                                        >
                                            <option value="" disabled>
                                                Choose a massage type…
                                            </option>
                                            {MASSAGE_TYPE_OPTIONS.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-lg-12">
                                        <label htmlFor="appointment-date" className="form-field-label">
                                            Preferred date <span className="text-white-50 fw-normal">(optional)</span>
                                        </label>
                                        <input
                                            id="appointment-date"
                                            name="preferredDate"
                                            type="date"
                                            className="form-control py-3 border-white bg-transparent text-white"
                                        />
                                    </div>
                                    <div className="col-lg-12">
                                        <label htmlFor="appointment-comments" className="visually-hidden">Comments</label>
                                        <textarea
                                            id="appointment-comments"
                                            name="comments"
                                            className="form-control border-white bg-transparent text-white"
                                            cols="30"
                                            rows="5"
                                            placeholder="Write Comments"
                                        />
                                    </div>
                                    <div className="col-lg-12">
                                        <button type="submit" className="btn btn-primary btn-primary-outline-0 w-100 py-3 px-5">
                                            SUBMIT NOW
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Appointment
