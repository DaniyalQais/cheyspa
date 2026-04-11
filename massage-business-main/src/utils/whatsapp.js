/** International digits only, no + (used in https://wa.me/<number>). Form submits only — +1 (555) 123-4567 → 15551234567 */
export const WHATSAPP_PHONE_E164 = '15551234567'

export function openWhatsAppWithText(text) {
    const url = `https://wa.me/${WHATSAPP_PHONE_E164}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
}
