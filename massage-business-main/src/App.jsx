import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'
import ScrollToHash from './components/ScrollToHash'
import Home from './pages/Home'

const NotFound = () => (
    <div className="container-fluid py-5">
        <div className="container py-5 text-center">
            <h1 className="display-1">404</h1>
            <h2 className="mb-4">Page Not Found</h2>
            <p className="mb-4">We’re sorry, the page you have looked for does not exist in our website! Maybe go to our home page or try to use a search?</p>
            <a className="btn btn-primary rounded-pill py-3 px-5" href="/">Go Back To Home</a>
        </div>
    </div>
)

const HashRedirect = ({ section }) => (
    <Navigate to={{ pathname: '/', hash: section }} replace />
)

function AppRoutes() {
    return (
        <>
            <ScrollToHash />
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<HashRedirect section="about" />} />
                <Route path="/service" element={<HashRedirect section="services" />} />
                <Route path="/team" element={<HashRedirect section="team" />} />
                <Route path="/testimonial" element={<HashRedirect section="testimonial" />} />
                <Route path="/gallery" element={<HashRedirect section="gallery" />} />
                <Route path="/appointment" element={<HashRedirect section="appointment" />} />
                <Route path="/contact" element={<HashRedirect section="contact" />} />
                <Route path="/price" element={<Navigate to="/" replace />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
        </>
    )
}

function App() {
    return (
        <Router>
            <AppRoutes />
        </Router>
    )
}

export default App
