import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const questions = [
  {
    question: "Preciso ter um domínio?",
    answer:
      "Não. Você pode começar com o endereço fornecido pela hospedagem, que termina em .netlify.app. Se preferir um endereço próprio, como seunegocio.com.br, você registra o domínio e a Effigies Digital conecta tudo para você.",
  },
  {
    question: "Quanto tempo leva para o site ficar pronto?",
    answer:
      "Depende do tamanho do projeto e do tempo de retorno do conteúdo. Antes de começar, entendemos o que você precisa e combinamos o prazo na proposta, com transparência.",
  },
  {
    question: "Existe mensalidade?",
    answer:
      "Não de hospedagem. Você paga um preço fixo pela criação do site. Só haverá uma cobrança depois se você contratar algo adicional, sempre combinado antes.",
  },
  {
    question: "Posso pedir alterações depois?",
    answer:
      "Sim. Depois que o site estiver pronto e aprovado, ajustes e inclusões podem ser feitos mediante cobrança adicional. O escopo e o valor são combinados antes de qualquer trabalho começar.",
  },
  {
    question: "O site funciona bem no celular?",
    answer:
      "Sim. Todos os sites são pensados primeiro para o celular e adaptados para telas maiores, com navegação simples, leitura confortável e carregamento rápido.",
  },
];

export function FaqSection() {
  return (
    <section id="duvidas" className="py-20 sm:py-24 lg:py-28" aria-labelledby="duvidas-titulo">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <SectionHeading
          eyebrow="Dúvidas frequentes"
          title={
            <span id="duvidas-titulo">
              Antes de começar, <em className="font-normal text-blue">vale saber.</em>
            </span>
          }
          description="Respostas diretas para as perguntas que costumam aparecer antes de criar um site."
        />

        <Reveal delay={100}>
          <Accordion
            type="single"
            collapsible
            className="rounded-3xl border border-navy/10 bg-card px-6 shadow-soft sm:px-8"
          >
            {questions.map((item, index) => (
              <AccordionItem
                key={item.question}
                value={`item-${index}`}
                className="border-navy/10 last:border-b-0"
              >
                <AccordionTrigger className="gap-5 py-6 font-display text-lg leading-6 font-medium text-navy hover:text-blue hover:no-underline sm:text-xl">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-xl pr-5 pb-6 text-sm leading-6 text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
