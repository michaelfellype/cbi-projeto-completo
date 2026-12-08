import { MessageCircle } from "lucide-react";
import { whatsapp } from "../data/content";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Converse com o CBI pelo WhatsApp"
    >
      <span className="whatsapp-tooltip">Vamos conversar?</span>
      <MessageCircle size={27} aria-hidden="true" />
    </a>
  );
}
