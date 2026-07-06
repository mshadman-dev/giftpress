import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/site";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-whatsapp text-white shadow-lift px-5 py-3.5 hover:scale-[1.02] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline text-sm font-medium">Chat to order</span>
    </a>
  );
}
