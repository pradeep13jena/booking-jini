import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "919078573181"; // +91 90785 73181, digits only for wa.me
const WHATSAPP_MESSAGE = "Hi, I would like to know more about your services.";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// Floating chat button on every page, bottom-left (Back to Top sits bottom-right). z-40 keeps it under the sticky navbar (z-50),
// so the mobile menu covers it when open; bottom offset respects the iPhone home bar.
export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed left-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] transition-transform duration-300 hover:scale-110 focus-visible:ring-4 focus-visible:ring-[#25D366]/40 focus-visible:outline-none md:left-6 md:bottom-6 md:size-14"
    >
      <FaWhatsapp aria-hidden className="size-7 md:size-8" />
    </a>
  );
}
