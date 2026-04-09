/** International digits only, no + (used in https://wa.me/<number>). Form submits only — 03424834128 → 92 342 4834128 */
export const WHATSAPP_PHONE_E164 = '923424834128'

export function openWhatsAppWithText(text) {
    const url = `https://wa.me/${WHATSAPP_PHONE_E164}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
}
