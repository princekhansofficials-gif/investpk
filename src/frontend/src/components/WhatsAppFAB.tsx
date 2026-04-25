import { WHATSAPP_URL } from "@/data/plans";
import { MessageCircle } from "lucide-react";

export function WhatsAppFAB() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="whatsapp.fab_button"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[oklch(0.55_0.18_155)] shadow-elevated flex items-center justify-center hover:scale-110 transition-smooth group"
    >
      <MessageCircle className="w-7 h-7 text-white" />
      <span className="absolute right-full mr-3 whitespace-nowrap bg-foreground text-background text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none">
        Need Help? Chat with Us
      </span>
    </a>
  );
}
