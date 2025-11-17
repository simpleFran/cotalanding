/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

// ===================
// Helpers simples
// ===================
function Section({ id, children, className = "" }: any) {
  return (
    <section id={id} className={`w-full ${className}`}>
      <div className="mx-auto max-w-[1200px] px-6">{children}</div>
    </section>
  );
}

function PrimaryButton(props: any) {
  const { children, className = "", ...rest } = props;
  return (
    <button
      {...rest}
      className={`bg-[var(--color-brand-accent)] hover:opacity-90 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition ${className}`}
    >
      {children}
    </button>
  );
}
function SecondaryButton(props: any) {
  const { children, className = "", ...rest } = props;
  return (
    <button
      {...rest}
      className={`bg-[var(--color-promo)] hover:opacity-90 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition ${className}`}
    >
      {children}
    </button>
  );
}
function Muted({ children }: any) {
  return <span className="text-[var(--color-text-muted)]">{children}</span>;
}

// ===================
// Header
// ===================
function Header() {
  return (
    <header className="w-full sticky top-0 z-30 border-b border-black/5 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo-cotaexpress.svg"
            alt="CotaExpress"
            className="h-8 w-auto"
            width={128}
            height={32}
          />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="#como-funciona" className="hover:opacity-70">
            Como funciona
          </Link>
          <Link href="#planos" className="hover:opacity-70">
            Planos
          </Link>
          <Link href="#quiz" className="hover:opacity-70">
            Sou transportador?
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="#planos"
            className="hidden md:inline-block bg-[var(--color-brand-accent)] text-white text-sm font-semibold px-4 py-2 rounded-lg"
          >
            Começar agora
          </Link>
        </div>
      </div>
    </header>
  );
}

// ===================
// Hero com vídeo placeholder
// ===================
function Hero() {
  return (
    <div className="w-full bg-[var(--color-brand-primary)]">
      <div className="mx-auto max-w-[1200px] px-6 py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full text-xs mb-4">
            <span className="text-[var(--color-success)]">●</span> Cotação
            instantânea que vira frete
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
            CotaExpress — Responda primeiro.
            <br /> Feche mais fretes.
          </h1>
          <p className="mt-4 text-white/80">
            Plataforma para transportadoras gerarem cotações em segundos,
            capturarem leads e fecharem negócio antes da concorrência.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#planos">
              <PrimaryButton>Quero testar agora</PrimaryButton>
            </a>
            <a href="#como-funciona">
              <button className="bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3 rounded-xl border border-white/15">
                Ver como funciona
              </button>
            </a>
          </div>

          <div className="mt-4 text-sm text-white/70">
            {/* <span className="bg-[var(--color-promo)] text-white px-2.5 py-1 rounded-full text-xs font-semibold mr-2">
              🔥 Primeiro mês grátis
            </span> */}
            Sem fidelidade. Sem taxa de implantação.
          </div>
        </div>

        {/* Vídeo placeholder */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="aspect-video bg-[var(--color-brand-ice)] grid place-items-center">
              <div className="text-center">
                <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-[var(--color-brand-accent)] text-white shadow-lg">
                  ▶
                </div>
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                  Vídeo tutorial (1 min) — em breve
                </p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 bg-white/10 backdrop-blur-sm text-white text-xs px-3 py-2 rounded-lg border border-white/10">
            Demonstração visual do fluxo
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================
// Como Funciona
// ===================
function HowItWorks() {
  const steps = [
    {
      title: "Cliente preenche os dados",
      desc: "Origem, destino, mercadoria e dados de contato ficam salvos como lead.",
    },
    {
      title: "CotaExpress calcula e exibe a estimativa",
      desc: "Cálculo profissional + microcopy de estimativa. Transparência que converte.",
    },
    {
      title: "Transportadora responde primeiro",
      desc: "Lead quente, valor final com rota/pedágios e fechamento mais rápido.",
    },
  ];
  return (
    <Section
      id="como-funciona"
      className="py-16 md:py-24 bg-[var(--color-brand-ice)]"
    >
      <div className="flex flex-col items-center text-center">
        <h2 className="text-2xl md:text-4xl font-semibold text-[var(--color-brand-primary)]">
          Como funciona
        </h2>
        <p className="mt-3 max-w-2xl text-[var(--color-text-muted)]">
          Em três passos simples sua transportadora sai do WhatsApp manual e
          entra no modo express.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white p-6 border border-black/5 shadow-sm"
          >
            <div className="h-10 w-10 rounded-xl bg-[var(--color-success)]/10 text-[var(--color-success)] grid place-items-center font-bold">
              {i + 1}
            </div>
            <h3 className="mt-4 font-semibold text-[var(--color-brand-primary)]">
              {s.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ===================
// Planos
// ===================
function Pricing() {
  const features = [
    "Cotação instantânea",
    "Captura de leads automática",
    "Sem fidelidade",
    "Sem taxa de implantação",
    // "Primeiro mês grátis 🔥",
  ];
  return (
    <Section id="planos" className="py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl md:text-4xl font-semibold text-[var(--color-brand-primary)]">
            Planos simples para crescer
          </h2>
          <p className="mt-3 text-[var(--color-text-muted)] max-w-xl">
            Comece hoje, valide com seus clientes e ative apenas quando estiver
            seguríssimo. Você controla seu investimento.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="bg-[var(--color-success)]/10 text-[var(--color-success)] px-3 py-1 rounded-full text-xs font-semibold">
              Integração leve
            </span>
            <span className="bg-[var(--color-brand-accent)]/10 text-[var(--color-brand-accent)] px-3 py-1 rounded-full text-xs font-semibold">
              UI premium
            </span>
            {/* <span className="bg-[var(--color-promo)] text-white px-3 py-1 rounded-full text-xs font-semibold">
              🔥 Primeiro mês grátis
            </span> */}
          </div>
        </div>

        <div className="rounded-2xl border border-black/5 shadow-sm bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-[var(--color-brand-primary)]">
                CotaExpress — Assinatura
              </div>
              <div className="text-3xl font-bold text-[var(--color-brand-primary)]">
                R$ 249<span className="text-base font-medium">/mês</span>
              </div>
              <Muted>Sem fidelidade</Muted>
            </div>
            {/* <div className="bg-[var(--color-promo)] text-white px-3 py-1 rounded-full text-xs font-semibold">
              🔥 Mês 1 grátis
            </div> */}
          </div>

          <ul className="mt-6 space-y-2 text-sm">
            {features.map((f, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-[var(--color-success)]">✔</span>
                <span className="text-[var(--color-brand-primary)]">{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex gap-3">
            {/* <a href="#quiz">
              <PrimaryButton>Ver se é para minha bolso</PrimaryButton>
            </a> */}

            <PrimaryButton
              onClick={async () => {
                const res = await fetch("/api/checkout", {
                  method: "POST",
                });

                const data = await res.json();
                if (data?.url) {
                  window.location.href = data.url;
                }
              }}
            >
              Assinar agora — R$ 249/mês
            </PrimaryButton>

            <a href="#cta-final">
              <button className="px-6 py-3 rounded-xl border border-black/10 font-semibold hover:bg-black/5 transition">
                Falar com especialista
              </button>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ===================
// Quiz (passo a passo)
// ===================
function QualifierQuiz() {
  type Q = { q: string; a: string[] };
  const questions: Q[] = [
    {
      q: "Você é transportador(a)?",
      a: ["Sim", "Não"],
    },
    {
      q: "Como você responde cotações hoje?",
      a: ["WhatsApp manual", "Planilha", "Sistema próprio", "Outro"],
    },
    {
      q: "Qual seu objetivo principal?",
      a: [
        "Responder mais rápido",
        "Gerar mais leads",
        "Organizar cotações",
        "Todos",
      ],
    },
  ];

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const done = step >= questions.length;

  const score = useMemo(() => {
    // Regrinha simples de qualificação
    let s = 0;
    if (answers[0] === "Sim") s += 2;
    if (answers[1] === "WhatsApp manual" || answers[1] === "Planilha") s += 2;
    if (answers[2] === "Responder mais rápido" || answers[2] === "Todos")
      s += 2;
    return s;
  }, [answers]);

  const result = useMemo(() => {
    if (!done) return null;
    if (score >= 5) return { title: "Perfeito para você", tone: "success" };
    if (score >= 3) return { title: "Alto potencial", tone: "warm" };
    return { title: "Podemos avaliar juntos", tone: "muted" };
  }, [done, score]);

  function choose(option: string) {
    const clone = [...answers];
    clone[step] = option;
    setAnswers(clone);
    setStep(step + 1);
  }

  function reset() {
    setAnswers([]);
    setStep(0);
  }

  return (
    <Section id="quiz" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[800px] text-center">
        <h2 className="text-2xl md:text-4xl font-semibold text-[var(--color-brand-primary)]">
          Sou transportador(a). Este produto é para mim?
        </h2>
        <p className="mt-3 text-[var(--color-text-muted)]">
          Responda 3 perguntas rápidas. Sem cadastro.
        </p>

        {!done ? (
          <div className="mt-8 rounded-2xl border border-black/5 shadow-sm p-8">
            <div className="text-sm text-left text-[var(--color-text-muted)]">
              Pergunta {step + 1} de {questions.length}
            </div>
            <div className="mt-2 text-left text-lg font-semibold text-[var(--color-brand-primary)]">
              {questions[step].q}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {questions[step].a.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => choose(opt)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 hover:bg-[var(--color-brand-ice)] transition text-left font-medium"
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="mt-6 h-2 w-full bg-[var(--color-brand-ice)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--color-brand-accent)] transition-all"
                style={{ width: `${((step + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-black/5 shadow-sm p-8">
            <div className="text-2xl font-semibold text-[var(--color-brand-primary)]">
              {result?.title}
            </div>
            <p className="mt-2 text-[var(--color-text-muted)]">
              Pelo seu perfil, o CotaExpress tende a acelerar suas respostas e
              aumentar sua taxa de fechamento.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#planos">
                <PrimaryButton>Ver planos</PrimaryButton>
              </a>
              <a href="#cta-final">
                <SecondaryButton>Falar com especialista</SecondaryButton>
              </a>
              <button
                onClick={reset}
                className="px-6 py-3 rounded-xl border border-black/10 font-semibold hover:bg-black/5 transition"
              >
                Refazer
              </button>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

// ===================
// Prova social (mock)
// ===================
function SocialProof() {
  const items = [
    "“Reduzimos de horas para minutos a resposta de cotação.”",
    "“Os leads chegam completos — não perco mais contato.”",
    "“Fechei frete no mesmo dia por responder primeiro.”",
  ];
  return (
    <Section className="py-16 md:py-24 bg-[var(--color-brand-ice)]">
      <div className="text-center">
        <h2 className="text-2xl md:text-4xl font-semibold text-[var(--color-brand-primary)]">
          Transportadoras que já aceleraram com o CotaExpress
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white p-6 border border-black/5 shadow-sm text-[var(--color-brand-primary)]"
            >
              <div className="text-3xl">“</div>
              <p className="mt-2">{t}</p>
              <div className="mt-4 text-xs text-[var(--color-text-muted)]">
                — Cliente CotaExpress
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ===================
// CTA Final + Footer
// ===================
function FinalCTA() {
  return (
    <Section
      id="cta-final"
      className="py-16 md:py-24 bg-[var(--color-brand-primary)]"
    >
      <div className="text-center text-white">
        <h2 className="text-2xl md:text-4xl font-semibold">
          Pronto para responder primeiro e fechar mais fretes?
        </h2>
        <p className="mt-3 text-white/80">
          Ative sua conta em minutos. Primeiro mês grátis. Sem fidelidade.
        </p>
        <div className="mt-6 flex gap-3 justify-center">
          <a href="#planos">
            <PrimaryButton>Quero começar agora</PrimaryButton>
          </a>
          <a href="#quiz">
            <button className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition font-semibold">
              Ver se é para mim
            </button>
          </a>
        </div>
      </div>
    </Section>
  );
}
function Footer() {
  return (
    <footer className="w-full border-t border-black/5">
      <div className="mx-auto max-w-[1200px] px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/logo-cotaexpress.svg" alt="CotaExpress" className="h-6" />
          <span className="text-sm text-[var(--color-text-muted)]">
            © {new Date().getFullYear()} CotaExpress. Todos os direitos
            reservados.
          </span>
        </div>
        <div className="text-sm">
          <a href="#planos" className="hover:opacity-70 mr-4">
            Planos
          </a>
          <a href="#quiz" className="hover:opacity-70 mr-4">
            Sou transportador?
          </a>
          <a href="#" className="hover:opacity-70">
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}

// ===================
// Página
// ===================
export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <HowItWorks />
      <Pricing />
      <QualifierQuiz />
      <SocialProof />
      <FinalCTA />
      <Footer />
    </main>
  );
}
