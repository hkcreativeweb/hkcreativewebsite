import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { phone } from '@/data/contact'

/** Phones only: stays in the corner so visitors can message from any page. */
export function WhatsAppButton() {
  return (
    <a href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Message me on WhatsApp (opens in a new tab)" className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 sm:hidden">
      <WhatsAppIcon size={30} />
    </a>
  )
}
