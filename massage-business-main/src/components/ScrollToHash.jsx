import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * When URL is /#section, smooth-scroll to matching <section id="..."> on the home page.
 */
const ScrollToHash = () => {
    const { pathname, hash, key } = useLocation()

    useEffect(() => {
        if (pathname !== '/' || !hash) return
        const id = hash.replace('#', '')
        if (!id) return

        const run = () => {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }

        const t = window.setTimeout(run, 80)
        return () => window.clearTimeout(t)
    }, [pathname, hash, key])

    return null
}

export default ScrollToHash
