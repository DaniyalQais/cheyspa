/** International digits only, no + (used in https://wa.me/<number>). Form submits only — +1 (585) 967-1964 → 15859671964 */
export const WHATSAPP_PHONE_E164 = '15859671964'

export function openWhatsAppWithText(text) {
    const url = `https://wa.me/${WHATSAPP_PHONE_E164}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
}
