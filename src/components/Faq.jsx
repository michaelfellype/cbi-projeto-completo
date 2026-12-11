import { ChevronDown } from "lucide-react";
import { Button, SectionTitle } from "./Shared";
import { faqItems } from "../data/faq";
import { whatsapp } from "../data/content";

export default function Faq() {
  return (
    <section id="duvidas" className="section faq-section" tabIndex="-1">
      <div className="container faq-layout">
        <div className="faq-intro" data-reveal>
          <SectionTitle
            eyebrow="Dúvidas frequentes"
            description="Respostas rápidas sobre turmas, horários e matrículas para ajudar sua família a decidir com tranquilidade."
          >
            Tudo o que os pais
            <br />
            <em>costumam perguntar.</em>
          </SectionTitle>
          <Button
            href={whatsapp(
              "Olá! Vi as dúvidas frequentes no site e gostaria de mais informações.",
            )}
            variant="outline"
          >
            Tirar outra dúvida no WhatsApp
          </Button>
        </div>

        <div className="faq-list" data-reveal>
          {faqItems.map((item, index) => (
            <details
              className="faq-item"
              key={item.id}
              open={index === 0}
            >
              <summary>
                <span>{item.question}</span>
                <ChevronDown size={20} className="faq-chevron" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
