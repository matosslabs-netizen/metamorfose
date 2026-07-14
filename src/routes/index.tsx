import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  HeartHandshake,
  Star,
  Plus,
  Minus,
  Instagram,
  MessageCircle,
  Menu,
  X,
} from "lucide-react";
import heroImg from "@/assets/hero-clinic.jpg";
import aboutImg from "@/assets/about-clinic.jpg";
import logoM from "@/assets/logo-m.png";

declare const fbq:
  | ((...args: any[]) => void)
  | undefined;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Metamorfose Pós-Operatório | Recuperação Especializada em Brasília" },
      {
        name: "description",
        content:
          "Clínica especializada em recuperação pós-cirúrgica. Cuidado humanizado, técnica avançada e resultados que transformam.",
      },
      { property: "og:title", content: "Metamorfose Pós-Operatório" },
      {
        property: "og:description",
        content:
          "Cuidado especializado para sua recuperação pós-cirúrgica em Brasília.",
      },
    ],
  }),
  component: LandingPage,
});

const WHATSAPP_URL = "https://wa.me/5561991993613?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Metamorfose%20P%C3%B3s-Operat%C3%B3rio.%20Tenho%20interesse%20em%20conhecer%20melhor%20o%20protocolo%20de%20p%C3%B3s-operat%C3%B3rio%20e%20gostaria%20de%20tirar%20algumas%20d%C3%BAvidas.%20Pode%20me%20ajudar%3F";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function CtaButton({
  children,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.02] active:scale-95";

  const styles =
    variant === "primary"
      ? `
        bg-gradient-gold
        text-white
        border
        border-[#d8b25c]
        shadow-[0_10px_25px_rgba(160,107,16,0.25)]
        hover:shadow-[0_18px_45px_rgba(160,107,16,0.45)]
        hover:brightness-105
      `
      : `
        bg-white
        border
        border-[color:var(--gold)]
        text-[color:var(--gold-dark)]
        hover:bg-[color:var(--cream)]
      `;

  return (
    <a
      href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => {
      if (typeof fbq !== "undefined") {
        fbq("track", "Contact");
    }
  }}
  className={`${base} ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#tratamento", label: "Como Funciona?" },
    { href: "#porque", label: "Benefícios" },
    { href: "#avaliacoes", label: "Avaliações" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FCFAF6]/95 backdrop-blur-xl border-b border-[#E7D8B6] shadow-md"
          : "bg-[#FCFAF6]/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={logoM} alt="Metamorfose" className="h-13 w-13" width={54} height={54} />
          <div className="leading-tight">
            <div className="font-serif text-2xl font-semibold tracking-wide">
              Metamorfose
            </div>
            <div className="text-xs tracking-[0.20em] uppercase tracking-[0.20em] text-[color:var(--ink-soft)]">
              Pós-Operatório
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm font-medium text-[color:var(--ink)] transition-all duration-300 hover:text-[color:var(--gold-dark)] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[color:var(--gold)] after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CtaButton className="!px-3 !py-2 !text-[10px]">
            Agendar
          </CtaButton>
          <button
            aria-label="Abrir menu"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full border border-[color:var(--gold)]/40 p-2 text-[color:var(--gold-dark)] lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[color:var(--gold)]/20 bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base font-medium text-[color:var(--ink)]"
              >
                {l.label}
              </a>
            ))}
            <CtaButton className="mt-2 w-full">Agendar meu Pós-Operatório</CtaButton>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-28 md:pb-35">
      <div className="absolute inset-0 -z-10 bg-gradient-gold-soft" />
      <div
        className="absolute -top-32 -right-40 -z-10 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #e8b84b 0%, transparent 65%)" }}
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="reveal">
          <div className="
premium-badge
mb-6
inline-flex
items-center
gap-2
rounded-full
border
border-[#D8B15C]
bg-[#FFF9EF]
px-5
py-2
text-[10px]
font-medium
uppercase
tracking-[0.25em]
text-[color:var(--gold-dark)]
shadow-sm
">
            <Sparkles size={13} /> Clínica especializada em pós-operatório em Brasília
          </div>
          <h1 className="font-serif leading-none text-gradient-gold">

            <span className="block text-[2.8rem] md:text-5xl">
              Sua cirurgia foi um
            </span>

            <span className="mt-0 block text-[4rem] font-medium md:text-7xl">
              investimento.
            </span>

          </h1>

          <h2 className="mt-1 max-w-[520px] font-serif text-[2.3rem] leading-tight text-gradient-gold md:text-4xl">
            Proteja seu resultado.
          </h2>
{/*           <h1 className="max-w-[620px] font-serif text-[3.2rem] leading-[1.08] text-gradient-gold md:text-5xl lg:text-6xl">
{            Sua cirurgia foi um investimento.
            <br />
            Proteja esse resultado com um acompanhamento especializado.
          </h1>} */}
          <p className="mt-6 max-w-[580px] text-base leading-relaxed text-[color:var(--gold-dark)] md:text-lg">
            Reduzimos fibroses, controlamos o inchaço e acompanhamos sua recuperação para que você aproveite o melhor resultado da sua cirurgia.
          </p>
{/*           <p className="mt-5 max-w-xl text-base leading-relaxed text-[color:var(--ink-soft)] md:text-lg">
            Sua recuperação merece o mesmo cuidado que você dedicou à escolha da cirurgia. Nossa equipe acompanha cada etapa do pós-operatório para oferecer mais segurança, conforto e uma recuperação que valoriza o resultado conquistado.
          </p> */}

          <div className="mt-9 flex flex-wrap gap-4">
            <CtaButton>Quero falar com um especialista</CtaButton>
            <a
              href="#tratamento"
              className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-[color:var(--ink)] transition-colors hover:text-[color:var(--gold-dark)]"
            >
              Como funciona o tratamento →
            </a>
          </div>
        </div>

        <div className="reveal relative">
          <div className="relative overflow-hidden rounded-[2rem] shadow-gold">
            <img
              src={heroImg}
              alt="Espaço clínico Metamorfose"
              width={1280}
              height={1280}
              className="aspect-[4/5] w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(160deg, rgba(232,184,75,0.18) 0%, transparent 45%, rgba(160,107,16,0.25) 100%)",
              }}
            />
          </div>
          <div className="absolute bottom-4 left-4 w-[190px] rounded-2xl border border-[color:var(--gold)]/20 bg-white/95 p-4 shadow-soft backdrop-blur-md sm:w-[210px] md:-bottom-6 md:-left-6 md:w-auto md:p-6">

            <div className="font-serif text-2xl leading-tight text-gradient-gold md:text-3xl">
              Atendimento
              <br className="md:hidden" />
              <span className="md:ml-2">Humanizado</span>
            </div>

            <div className="mt-2 text-[11px] leading-relaxed uppercase tracking-[0.12em] text-[color:var(--ink-soft)] md:text-xs">
              HÁ 6 ANOS CUIDANDO
              <br />
              DE RECUPERAÇÕES
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function TreatmentFlow() {

  const steps = [

    {
      number: "01",
      title: "Primeiro contato",
      text: "Você conversa com nossa equipe pelo WhatsApp e entendemos seu momento de recuperação.",
    },

    {
      number: "02",
      title: "Avaliação personalizada",
      text: "Analisamos sua cirurgia e definimos o melhor protocolo para você.",
    },

    {
      number: "03",
      title: "Tratamento especializado",
      text: "Iniciamos um acompanhamento personalizado para reduzir fibroses e controlar o inchaço.",
    },

    {
      number: "04",
      title: "Recuperação acompanhada",
      text: "Monitoramos sua evolução para preservar o resultado da cirurgia.",
    },

  ];

  return (

<section
id="tratamento"
className="bg-[color:var(--cream)] py-24 md:py-32"
>

<div className="mx-auto max-w-7xl px-6">

<div className="mx-auto max-w-3xl text-center">

<div className="mb-3 text-xs uppercase tracking-[0.3em] text-[color:var(--gold-dark)]">

COMO FUNCIONA O TRATAMENTO?

</div>

<h2 className="font-serif text-4xl md:text-5xl text-gradient-gold">

Sua recuperação merece o mesmo cuidado que você dedicou à escolha da cirurgia.

</h2>

<p className="mt-6 text-lg leading-relaxed text-[color:var(--ink-soft)]">

Na Metamorfose Pós-Operatório, acompanhamos cada etapa do tratamento para reduzir fibroses, controlar o inchaço, aliviar desconfortos e preservar o resultado da cirurgia com protocolos personalizados e atendimento humanizado.

</p>

</div>


<div className="relative mt-20">

<div className="absolute left-5 top-0 h-full w-px bg-[color:var(--gold)]/30 md:hidden"></div>

<div className="hidden md:block absolute left-0 right-0 top-8 h-px bg-[color:var(--gold)]/30"></div>

<div className="grid gap-10 md:grid-cols-4">

{steps.map((step)=> (

<div
key={step.number}
className="relative pl-14 md:pl-0"
>

<div
className="
absolute
left-0
top-0
md:relative
md:mx-auto
grid
h-10
w-10
place-items-center
rounded-full
bg-gradient-gold
text-white
font-semibold
"
>



{step.number}

</div>



<div className="mt-2 md:mt-6">

<h3 className="font-serif text-2xl">

{step.title}

</h3>

<p className="mt-3 leading-relaxed text-[color:var(--ink-soft)]">

{step.text}

</p>


</div>

</div>

))}

</div>

</div>

</div>
{/* NOVO CTA */}
    <div className="reveal mt-20 text-center">

      <h3 className="font-serif text-3xl text-gradient-gold md:text-4xl">
        Vamos cuidar da sua recuperação?
      </h3>

      <p className="mx-auto mt-5 mb-8 max-w-2xl text-base leading-relaxed text-[color:var(--ink-soft)] md:text-lg">
        Quanto antes o acompanhamento começar, maiores são as chances de reduzir
        fibroses, controlar o inchaço e preservar o resultado da sua cirurgia.
      </p>

      <CtaButton>
        Quero proteger minha cirurgia!
      </CtaButton>

    </div>
</section>

  );
  

}



function About() {
  return (
    <section id="sobre" className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
        <div className="reveal order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
            <img
              src={aboutImg}
              alt="Atendimento pós-operatório personalizado"
              width={1024}
              height={1280}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
        <div className="reveal order-1 lg:order-2">
          <div className="mb-3 text-xs uppercase tracking-[0.3em] text-[color:var(--gold-dark)]">
            QUEM VAI CUIDAR DA SUA RECUPERAÇÃO
          </div>
          <h2 className="font-serif text-4xl text-gradient-gold md:text-5xl">
            Uma equipe especializada para cuidar de cada etapa do seu pós-operatório.
          </h2>
          <div className="mt-4 h-px w-16 bg-[color:var(--gold)]" />
          <p className="mt-4 text-base leading-relaxed text-[color:var(--ink)] md:text-lg">
            Na Metamorfose Pós-Operatório, acreditamos que uma boa recuperação começa com acolhimento, atenção aos detalhes e acompanhamento especializado.
           <p className="mt-4 text-base leading-relaxed text-[color:var(--ink)] md:text-lg"></p>
            Cada paciente recebe um plano de cuidados personalizado, desenvolvido de acordo com o tipo de cirurgia, o momento da recuperação e suas necessidades individuais. 
            <p className="mt-4 text-base leading-relaxed text-[color:var(--ink)] md:text-lg"></p>
            Nossa equipe acompanha de perto a evolução do tratamento para reduzir fibroses, controlar o inchaço e preservar o resultado conquistado.
            <p className="mt-4 text-base leading-relaxed text-[color:var(--ink)] md:text-lg"></p>
            ✓ Atendimento individualizado
            <p className="mt-4 text-base leading-relaxed text-[color:var(--ink)] md:text-lg"></p>
            ✓ Protocolos personalizados
            <p className="mt-4 text-base leading-relaxed text-[color:var(--ink)] md:text-lg"></p>
            ✓ Especialistas em pós-operatório
          </p>
          <p className="mt-4 font-serif text-xl italic text-[color:var(--gold-dark)]">
            "Sua recuperação merece o mesmo cuidado que você dedicou à escolha da cirurgia."
          </p>
          <div className="mt-8">
            <CtaButton variant="secondary">Quero iniciar meu acompanhamento</CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  const items = [
    {
      icon: Sparkles,
      title: "Recuperação mais rápida",
      text:
        "Pacientes com acompanhamento especializado se recuperam até 40% mais rápido, com menos dor e mais bem-estar desde os primeiros dias.",
    },
    {
      icon: CheckCircle2,
      title: "Resultados muito superiores",
      text:
        "O acompanhamento profissional potencializa o resultado da cirurgia, reduz fibroses, hematomas e irregularidades, garantindo o contorno que você esperava.",
    },
    {
      icon: ShieldCheck,
      title: "Segurança em cada etapa",
      text:
        "Com uma equipe especializada ao seu lado, riscos de complicações são identificados e tratados precocemente, protegendo sua saúde e seu investimento.",
    },
    {
      icon: HeartHandshake,
      title: "Cuidado humanizado",
      text:
        "Mais do que técnica, oferecemos acolhimento. Cada atendimento é personalizado para as suas necessidades, seu ritmo e seu corpo.",
    },
  ];
  return (
    <section id="porque" className="bg-[color:var(--cream)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="mb-3 text-xs uppercase tracking-[0.3em] text-[color:var(--gold-dark)]">
            Benefícios reais
          </div>
          <h2 className="font-serif text-4xl text-gradient-gold md:text-5xl">
            Por que o pós-operatório é importante?
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[color:var(--gold)]" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="reveal group relative overflow-hidden rounded-2xl border border-[color:var(--gold)]/20 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-gold"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-gold text-white shadow-gold">
                <it.icon size={22} strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-xl text-[color:var(--ink)]">
                {it.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--ink-soft)]">
                {it.text}
              </p>
              <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-gold transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </div>

        <div className="reveal mt-14 text-center">
          <CtaButton>Agende sua avaliação agora</CtaButton>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      name: "Mariana",
      text:
        "Nunca imaginei que o pós-operatório faria tanta diferença. A Nalva e toda a equipe Metamorfose me acompanharam em cada etapa, e o resultado superou todas as minhas expectativas. Me senti segura e cuidada do início ao fim.",
    },
    {
      name: "Camila",
      text:
        "A Equipe Metamorfose é incrível! Fiz minha abdominoplastia e tive medo de como seria a recuperação. Com elas, foi tranquilo, rápido e o resultado ficou perfeito. Indico de olhos fechados.",
    },
    {
      name: "Fernanda",
      text:
        "Escolhi a Metamorfose por indicação e foi a melhor decisão. Fui acompanhada pela Marta. Uma profissional super atenciosa e carismática. Minha recuperação foi muito mais tranquila do que eu imaginava.",
    },
    {
      name: "Juliana",
      text:
        "Passei por uma lipo e a Equipe Metamorfose foi fundamental para o meu resultado. Elas sabem exatamente o que fazer em cada fase, são atenciosas e super qualificadas. Meu resultado ficou muito além do que esperava!",
    },
  ];
  return (
    <section id="avaliacoes" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="mb-3 text-xs uppercase tracking-[0.3em] text-[color:var(--gold-dark)]">
            Depoimentos
          </div>
          <h2 className="font-serif text-4xl text-gradient-gold md:text-5xl">
            O que nossas pacientes dizem
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[color:var(--gold)]" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((t) => (
            <figure
              key={t.name}
              className="reveal flex flex-col gap-5 rounded-2xl border border-[color:var(--gold)]/25 bg-white p-8 shadow-soft"
            >
              <div className="flex gap-1 text-[color:var(--gold)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="font-serif text-lg italic leading-relaxed text-[color:var(--ink)] md:text-xl">
                "{t.text}"
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-[color:var(--gold)]/15 pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-gold font-serif text-white">
                  {t.name.charAt(0)}
                </div>
                <div className="font-semibold text-[color:var(--ink)]">
                  {t.name}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "O pós-operatório é obrigatório após uma cirurgia plástica?",
      a: "Não é obrigatório, mas é altamente recomendado por todos os cirurgiões plásticos. O acompanhamento especializado reduz riscos, acelera a recuperação e potencializa o resultado final da cirurgia.",
    },
    {
      q: "Quando devo começar o pós-operatório?",
      a: "O ideal é iniciar nas primeiras 24 a 72 horas após a cirurgia, respeitando sempre a liberação do seu cirurgião. Quanto antes iniciado, melhores são os resultados.",
    },
    {
      q: "Quais procedimentos a Metamorfose atende?",
      a: "Atendemos pós-operatório de lipoaspiração, abdominoplastia, mamoplastia, rinoplastia, lifting facial, bariátrica e demais cirurgias plásticas e reconstrutoras.",
    },
    {
      q: "Quantas sessões são necessárias?",
      a: "O número de sessões varia de acordo com o tipo de cirurgia e a evolução de cada paciente. Na sua avaliação inicial, nossa equipe elaborará um plano personalizado para você.",
    },
    {
      q: "Já estou com fibrose. Ainda vale a pena iniciar o tratamento?",
      a: "Mesmo que a fibrose já tenha começado, um acompanhamento especializado pode ajudar na recuperação. Cada caso é avaliado individualmente para definir o protocolo mais adequado.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-[color:var(--cream)] py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="reveal text-center">
          <div className="mb-3 text-xs uppercase tracking-[0.3em] text-[color:var(--gold-dark)]">
            Tire suas dúvidas
          </div>
          <h2 className="font-serif text-4xl text-gradient-gold md:text-5xl">
            Dúvidas frequentes
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[color:var(--gold)]" />
        </div>

        <div className="reveal mt-14 divide-y divide-[color:var(--gold)]/20 rounded-2xl border border-[color:var(--gold)]/20 bg-white shadow-soft">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[color:var(--cream)]"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg text-[color:var(--ink)] md:text-xl">
                    {f.q}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-gold text-white">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-400 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="px-6 pb-6 text-[color:var(--ink-soft)] leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, #fdf8f0 0%, #e8b84b 55%, #c9922a 100%)",
        }}
      />
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.6), transparent 50%)",
        }}
      />
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <div className="reveal">
          <h2 className="font-serif text-4xl text-[color:var(--ink)] md:text-6xl">
            Sua recuperação merece o melhor cuidado
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[color:var(--ink)]/80 md:text-lg">
            Entre em contato agora e dê o primeiro passo para uma recuperação
            segura e resultados incríveis.
          </p>
          <div className="mt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[color:var(--ink)] px-9 py-4 text-sm font-semibold uppercase tracking-wide text-white shadow-gold transition-all hover:-translate-y-0.5 hover:bg-[color:var(--gold-dark)] md:text-base"
            >
              <MessageCircle size={20} />
              Falar com a Equipe Metamorfose no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[color:var(--gold)]/20 bg-[color:var(--cream)] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <img src={logoM} alt="Metamorfose" className="h-9 w-9" width={36} height={36} />
          <span className="font-serif text-lg font-semibold text-[color:var(--gold-dark)]">
            Metamorfose Pós-Operatório
          </span>
          
        </a>
        <div className="flex gap-4">
          <a
            href="http://instagram.com/metamorfoseposoperatorio"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="grid h-10 w-10 place-items-center rounded-full border border-[color:var(--gold)]/30 text-[color:var(--gold-dark)] transition-all hover:bg-gradient-gold hover:text-white hover:border-transparent"
          >
            <Instagram size={18} />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="grid h-10 w-10 place-items-center rounded-full border border-[color:var(--gold)]/30 text-[color:var(--gold-dark)] transition-all hover:bg-gradient-gold hover:text-white hover:border-transparent"
          >
            <MessageCircle size={18} />
          </a>
        </div>
        <p className="text-xs text-[color:var(--ink-soft)]">
          © 2025 Metamorfose Pós-Operatório. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
    if (typeof fbq !== "undefined") {
      fbq("track", "Contact");
    }
  }}
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform hover:scale-110"
    >
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39-.054 0-.108-.027-.187-.067-.65-.32-1.62-.673-2.61-1.55-.78-.694-1.34-1.564-1.6-2.02-.045-.082-.07-.137-.07-.19 0-.43 1.39-1.146 1.39-1.518 0-.075-.024-.15-.06-.224-.122-.252-.94-2.288-1.06-2.52-.122-.244-.318-.244-.5-.244l-.41-.007c-.13 0-.34.048-.522.252-.183.205-.7.685-.7 1.67 0 .985.713 1.94.815 2.075.1.135 1.4 2.137 3.388 3.005 1.99.867 1.99.578 2.35.545.36-.033 1.165-.476 1.328-.94.165-.464.165-.86.115-.94-.05-.08-.18-.13-.36-.215zM16 4C9.376 4 4 9.376 4 16c0 2.117.55 4.108 1.512 5.836L4 28l6.337-1.652A11.95 11.95 0 0 0 16 28c6.624 0 12-5.376 12-12S22.624 4 16 4zm0 21.6a9.55 9.55 0 0 1-4.89-1.346l-.35-.21-3.762.982 1.005-3.667-.227-.378A9.553 9.553 0 0 1 6.4 16c0-5.293 4.307-9.6 9.6-9.6s9.6 4.307 9.6 9.6-4.307 9.6-9.6 9.6z" />
      </svg>
    </a>
  );
}

function LandingPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-white text-[color:var(--ink)]">
      <Header />
      <main>
        <Hero />
        <TreatmentFlow />
        <About />
        <WhySection />
        <Testimonials />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
