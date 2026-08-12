import { type FormEvent, type ReactNode, useState } from 'react';
import { ArrowDown, ArrowUpRight, BookOpen, Check, ChevronRight, HeartHandshake, Instagram, Mail, MapPin, Menu, Quote, ShieldCheck, Users, X } from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

const mission = 'O projeto propõe a criação de um serviço de monitoria infantil em cursos públicos e espaços de formação cultural, garantindo que mães, especialmente em situação de vulnerabilidade, possam participar das atividades sem precisar se ausentar por falta de com quem deixar seus filhos. A proposta nasce da observação da alta evasão de mulheres em cursos gratuitos devido à sobrecarga do cuidado materno. O projeto será desenvolvido em parceria com instituições públicas e centros culturais da cidade de São Paulo, oferecendo um espaço seguro e acolhedor onde crianças possam permanecer sob acompanhamento de monitores capacitados enquanto suas mães estudam. A iniciativa busca promover igualdade de acesso, permanência e formação para mulheres, fortalecendo a presença feminina nos espaços culturais e educativos e contribuindo para a construção de uma sociedade mais justa e inclusiva.';

const navItems = [
  { label: 'A proposta', href: '#proposta' },
  { label: 'Como acontece', href: '#como' },
  { label: 'Por que importa', href: '#impacto' },
];

const faqs = [
  {
    question: 'Onde a monitoria acontece?',
    answer: 'Em cursos públicos e espaços de formação cultural parceiros na cidade de São Paulo — lugares onde aprender, criar e conviver já fazem parte da vida do bairro.',
  },
  {
    question: 'Quem pode participar?',
    answer: 'Mães inscritas nas atividades parceiras, com atenção especial às mulheres em situação de vulnerabilidade. O acesso deve ser simples, acolhedor e sem constrangimento.',
  },
  {
    question: 'Como posso apoiar?',
    answer: 'Instituições, profissionais da educação, organizações e pessoas da comunidade podem abrir uma conversa conosco para construir uma parceria possível.',
  },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  const scrollToContact = () => {
    document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main className="site-shell grain min-h-[100dvh]">
      <header className="fixed left-0 right-0 top-0 z-30 border-b border-[rgba(68,81,40,.15)] bg-[rgba(254,250,224,.9)] backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between px-5 md:px-10">
          <a href="#" className="focus-ring flex items-center gap-3" data-testid="link-brand">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--olive)] text-[var(--cream)]">
              <HeartHandshake size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="text-[13px] font-extrabold uppercase leading-[1.05] tracking-[-.03em] text-[var(--olive)]">
              Mães<br />Que Podem!
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link focus-ring text-[11px] font-bold uppercase tracking-[.14em] text-[var(--olive)]" data-testid={`link-nav-${item.label.toLowerCase().replaceAll(' ', '-')}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <button type="button" onClick={scrollToContact} className="solid-button focus-ring hidden rounded-full bg-[var(--red)] px-5 py-3 text-[11px] font-extrabold uppercase tracking-[.12em] text-[var(--cream)] md:block" data-testid="button-header-contact">
            Fale Conosco <ArrowUpRight className="ml-1 inline-block" size={15} aria-hidden="true" />
          </button>
          <button type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen((current) => !current)} className="focus-ring rounded-full p-2 text-[var(--olive)] md:hidden" data-testid="button-mobile-menu">
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-[rgba(68,81,40,.15)] bg-[var(--cream)] px-5 pb-6 pt-4 md:hidden">
            <nav className="flex flex-col gap-5" aria-label="Navegação móvel">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="focus-ring text-sm font-bold uppercase tracking-[.12em] text-[var(--olive)]" data-testid={`link-mobile-${item.label.toLowerCase().replaceAll(' ', '-')}`}>
                  {item.label}
                </a>
              ))}
              <button type="button" onClick={scrollToContact} className="solid-button mt-2 rounded-full bg-[var(--red)] px-5 py-3 text-left text-xs font-extrabold uppercase tracking-[.12em] text-[var(--cream)]" data-testid="button-mobile-contact">
                Fale Conosco <ArrowUpRight className="ml-1 inline-block" size={16} />
              </button>
            </nav>
          </div>
        )}
      </header>

      <section className="hero-grid relative overflow-hidden pt-[76px]" aria-labelledby="hero-title">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 pb-20 pt-16 md:grid-cols-[.92fr_1.08fr] md:items-center md:px-10 md:pb-28 md:pt-24">
          <div className="relative z-10">
            <p className="reveal mb-7 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.22em] text-[var(--red)]" data-testid="text-hero-eyebrow">
              <span className="h-px w-10 bg-[var(--red)]" /> São Paulo · acesso e cuidado
            </p>
            <h1 id="hero-title" className="reveal reveal-delay-1 max-w-[700px] text-[clamp(3.4rem,9vw,8.8rem)] font-black uppercase leading-[.82] tracking-[-.095em] text-[var(--olive)]" data-testid="text-hero-title">
              Mães<br /><span className="relative inline-block">Que <em className="not-italic text-[var(--red)]">Podem!</em><span className="absolute -right-5 -top-3 h-3 w-3 rounded-full bg-[var(--orange)]" aria-hidden="true" /></span>
            </h1>
            <div className="reveal reveal-delay-2 mt-9 max-w-[500px] border-l-2 border-[var(--orange)] pl-5 md:mt-12">
              <p className="text-lg font-semibold leading-[1.45] tracking-[-.025em] text-[var(--olive)] md:text-xl" data-testid="text-hero-intro">
                Quando o cuidado encontra apoio, o caminho para aprender continua aberto.
              </p>
            </div>
            <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center gap-4 md:mt-11">
              <button type="button" onClick={() => document.querySelector('#proposta')?.scrollIntoView({ behavior: 'smooth' })} className="solid-button focus-ring rounded-full bg-[var(--orange)] px-6 py-4 text-xs font-extrabold uppercase tracking-[.1em] text-[var(--ink)]" data-testid="button-hero-proposal">
                Conheça a proposta <ArrowDown className="ml-2 inline-block" size={15} />
              </button>
              <button type="button" onClick={scrollToContact} className="outline-button focus-ring rounded-full px-6 py-4 text-xs font-extrabold uppercase tracking-[.1em] text-[var(--olive)]" data-testid="button-hero-support">
                Quero apoiar
              </button>
            </div>
          </div>

          <div className="reveal reveal-delay-2 relative mx-3 mt-4 md:mx-0 md:mt-0">
            <div className="photo-frame relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[var(--olive)]">
              <img src="/maes-cuidado.jpg" alt="Mãe participa de uma atividade em um centro cultural enquanto seu filho é acolhido por uma monitora" className="h-full w-full object-cover" data-testid="img-hero-documentary" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(38,48,22,.48)] via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 max-w-[210px] text-[11px] font-bold uppercase leading-[1.25] tracking-[.1em] text-[var(--cream)]">Cuidar também é criar espaço para chegar.</p>
            </div>
            <div className="floating-note absolute -bottom-8 -left-4 max-w-[210px] rounded-[2px] bg-[var(--cream)] p-4 shadow-[0_10px_30px_rgba(68,81,40,.18)] md:-left-10" data-testid="card-hero-note">
              <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[var(--red)]">Uma rede que sustenta</p>
              <p className="mt-2 text-sm font-semibold leading-[1.35] text-[var(--olive)]">Mãe e criança pertencem ao mesmo lugar.</p>
            </div>
          </div>
        </div>
        <div className="border-t border-[rgba(68,81,40,.15)] bg-[var(--olive)] text-[var(--cream)]">
          <div className="marquee-track flex min-w-max items-center gap-10 py-4 text-[11px] font-bold uppercase tracking-[.18em]">
            <span>Presença feminina</span><span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" /><span>Permanência</span><span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" /><span>Formação</span><span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" /><span>Comunidade</span><span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" />
            <span>Presença feminina</span><span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" /><span>Permanência</span><span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" /><span>Formação</span><span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" /><span>Comunidade</span><span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" />
          </div>
        </div>
      </section>

      <section id="proposta" className="mx-auto max-w-[1360px] scroll-mt-24 px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-[.38fr_1fr] md:gap-20">
          <div className="reveal">
            <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[var(--red)]">01 / A proposta</p>
            <p className="story-number mt-6 text-7xl font-black text-[var(--orange)] md:text-9xl">01</p>
          </div>
          <div className="reveal reveal-delay-1">
            <h2 className="max-w-[860px] text-[clamp(2.2rem,5vw,5.1rem)] font-black uppercase leading-[.95] tracking-[-.07em] text-[var(--olive)]">
              Cuidado não é <span className="text-[var(--red)]">obstáculo.</span><br />É infraestrutura.
            </h2>
            <p className="mt-9 max-w-[810px] text-base leading-[1.8] text-[var(--olive)]/80 md:text-lg" data-testid="text-mission-paragraph">
              {mission}
            </p>
            <div className="mt-10 flex items-start gap-4 border-t border-[var(--olive)]/20 pt-6">
              <HeartHandshake className="mt-1 shrink-0 text-[var(--red)]" size={25} strokeWidth={1.8} />
              <p className="max-w-[590px] text-sm font-bold leading-[1.5] text-[var(--olive)]">A gente não pede que uma mãe escolha entre cuidar e crescer. A gente muda o entorno para que ela possa fazer os dois.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="como" className="scroll-mt-24 bg-[var(--orange)] text-[var(--ink)]" aria-labelledby="how-title">
        <div className="mx-auto max-w-[1360px] px-5 py-24 md:px-10 md:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[var(--red)]">02 / Como acontece</p>
              <h2 id="how-title" className="mt-5 max-w-[680px] text-[clamp(2.5rem,5vw,5.4rem)] font-black uppercase leading-[.9] tracking-[-.08em]">Um lugar para<br /><span className="text-[var(--cream)]">ficar.</span></h2>
            </div>
            <p className="max-w-[310px] text-sm font-semibold leading-[1.5] md:pb-2">O cuidado se aproxima da sala de aula. Assim, a participação deixa de depender de uma solução impossível.</p>
          </div>
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {[
              { icon: BookOpen, number: '01', title: 'A mãe chega', text: 'Ela se inscreve no curso público ou na atividade cultural que deseja frequentar — com seu filho, sem precisar escolher.' },
              { icon: ShieldCheck, number: '02', title: 'A criança é acolhida', text: 'Monitores capacitados criam um ambiente seguro, atento e cheio de possibilidades para brincar, desenhar e conviver.' },
              { icon: Users, number: '03', title: 'A presença permanece', text: 'Com tranquilidade para se concentrar, a mãe participa, aprende, se qualifica e ocupa a cidade com autonomia.' },
            ].map((step) => (
              <article key={step.number} className="group border-t border-[var(--ink)]/30 pt-6 transition-transform duration-300 hover:-translate-y-2" data-testid={`card-step-${step.number}`}>
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-black tracking-[-.08em]">{step.number}</span>
                  <step.icon size={28} strokeWidth={1.6} className="transition-transform duration-300 group-hover:rotate-[-8deg]" />
                </div>
                <h3 className="mt-16 text-2xl font-extrabold uppercase tracking-[-.05em]">{step.title}</h3>
                <p className="mt-4 max-w-[340px] text-sm font-medium leading-[1.65]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="impacto" className="scroll-mt-24 bg-[var(--olive)] text-[var(--cream)]" aria-labelledby="impact-title">
        <div className="mx-auto grid max-w-[1360px] gap-16 px-5 py-24 md:grid-cols-[.75fr_1fr] md:items-center md:px-10 md:py-36">
          <div className="reveal">
            <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[var(--orange)]">03 / Por que importa</p>
            <h2 id="impact-title" className="mt-6 max-w-[650px] text-[clamp(2.5rem,6vw,6.6rem)] font-black uppercase leading-[.86] tracking-[-.09em]">Acesso é<br /><span className="text-[var(--orange)]">poder.</span></h2>
            <p className="mt-9 max-w-[490px] text-base leading-[1.75] text-[var(--cream)]/75 md:text-lg">Quando uma mãe consegue permanecer, toda a comunidade ganha uma nova possibilidade. O conhecimento circula. A confiança se fortalece. A cidade se torna mais justa.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="reveal reveal-delay-1 border-l border-[var(--cream)]/30 pl-5">
              <p className="text-5xl font-black tracking-[-.08em] text-[var(--orange)] md:text-6xl">+ tempo</p>
              <p className="mt-4 text-sm leading-[1.55] text-[var(--cream)]/75">Para estudar, criar planos e construir independência.</p>
            </div>
            <div className="reveal reveal-delay-2 border-l border-[var(--cream)]/30 pl-5">
              <p className="text-5xl font-black tracking-[-.08em] text-[var(--orange)] md:text-6xl">+ vínculo</p>
              <p className="mt-4 text-sm leading-[1.55] text-[var(--cream)]/75">Entre mulheres, crianças, educadores e territórios.</p>
            </div>
            <div className="reveal reveal-delay-2 border-l border-[var(--cream)]/30 pl-5 sm:col-span-2">
              <p className="text-5xl font-black tracking-[-.08em] text-[var(--orange)] md:text-6xl">+ cidade</p>
              <p className="mt-4 max-w-[350px] text-sm leading-[1.55] text-[var(--cream)]/75">Uma cidade onde a maternidade não fecha portas de entrada para a cultura e a formação.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--red)] text-[var(--cream)]" aria-label="Manifesto">
        <div className="pointer-events-none absolute -right-16 -top-28 text-[260px] font-black leading-none text-[var(--orange)]/20 md:text-[450px]">“</div>
        <div className="mx-auto max-w-[1360px] px-5 py-24 md:px-10 md:py-36">
          <Quote size={36} className="text-[var(--orange)]" strokeWidth={1.4} />
          <blockquote className="relative z-10 mt-8 max-w-[990px] text-[clamp(2.1rem,5vw,5.3rem)] font-black uppercase leading-[.94] tracking-[-.075em]">
            Se uma mulher pode aprender, ela pode transformar o que vem depois.
          </blockquote>
          <div className="mt-12 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.2em] text-[var(--orange)]">
            <span className="h-px w-10 bg-[var(--orange)]" /> Um compromisso com a permanência
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 py-24 md:px-10 md:py-36" aria-labelledby="network-title">
        <div className="grid gap-12 md:grid-cols-[.38fr_1fr] md:gap-20">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[var(--red)]">04 / Uma rede possível</p>
            <MapPin className="mt-9 text-[var(--orange)]" size={42} strokeWidth={1.2} />
          </div>
          <div>
            <h2 id="network-title" className="max-w-[850px] text-[clamp(2.4rem,5vw,5rem)] font-black uppercase leading-[.91] tracking-[-.08em] text-[var(--olive)]">A sala de aula<br />também é <span className="text-[var(--red)]">do bairro.</span></h2>
            <p className="mt-8 max-w-[740px] text-base leading-[1.75] text-[var(--olive)]/75 md:text-lg">Mães Que Podem! nasce para fortalecer a presença feminina nos espaços que já existem: cursos gratuitos, bibliotecas, centros culturais e iniciativas públicas de São Paulo.</p>
            <div className="mt-12 grid gap-3 border-t border-[var(--olive)]/20 pt-5 sm:grid-cols-2">
              {['Instituições públicas', 'Centros culturais', 'Educadores e monitores', 'Redes de apoio local'].map((item, index) => (
                <div key={item} className="flex items-center gap-3 py-2 text-sm font-bold text-[var(--olive)]" data-testid={`text-network-item-${index}`}>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--orange)] text-[var(--ink)]"><Check size={15} strokeWidth={3} /></span>{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--olive)]/15 bg-[#f6efc8] px-5 py-24 md:px-10 md:py-28" aria-labelledby="faq-title">
        <div className="mx-auto grid max-w-[1100px] gap-12 md:grid-cols-[.72fr_1fr]">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[var(--red)]">05 / Vamos conversar</p>
            <h2 id="faq-title" className="mt-6 text-[clamp(2.4rem,5vw,4.9rem)] font-black uppercase leading-[.9] tracking-[-.08em] text-[var(--olive)]">Comece por<br /><span className="text-[var(--red)]">uma pergunta.</span></h2>
          </div>
          <div className="border-t border-[var(--olive)]/25">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="border-b border-[var(--olive)]/25">
                  <button type="button" onClick={() => setOpenFaq(isOpen ? null : index)} className="focus-ring flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-extrabold uppercase tracking-[-.01em] text-[var(--olive)]" aria-expanded={isOpen} data-testid={`button-faq-${index}`}>
                    {faq.question}
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--olive)]/30 text-[var(--red)] transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}><ChevronRight size={16} /></span>
                  </button>
                  {isOpen && <p className="max-w-[580px] pb-6 pr-8 text-sm leading-[1.65] text-[var(--olive)]/75" data-testid={`text-faq-answer-${index}`}>{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contato" className="scroll-mt-24 bg-[var(--cream)] px-5 py-24 md:px-10 md:py-36" aria-labelledby="contact-title">
        <div className="contact-panel mx-auto grid max-w-[1180px] gap-12 rounded-[2px] bg-[var(--olive)] p-7 text-[var(--cream)] md:grid-cols-[.85fr_1.15fr] md:p-14">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[var(--orange)]">06 / Fale Conosco</p>
            <h2 id="contact-title" className="mt-6 text-[clamp(2.7rem,6vw,6rem)] font-black uppercase leading-[.84] tracking-[-.09em]">Vamos fazer<br /><span className="text-[var(--orange)]">junto.</span></h2>
            <p className="mt-8 max-w-[360px] text-sm leading-[1.65] text-[var(--cream)]/75">Tem um espaço, uma ideia ou uma rede que pode acolher essa proposta? Conte para a gente.</p>
            <div className="mt-10 flex items-center gap-3 text-sm font-bold"><Mail size={17} className="text-[var(--orange)]" /> contato@maesquepodem.org.br</div>
          </div>
          {sent ? (
            <div className="flex min-h-[320px] flex-col justify-center border-t border-[var(--cream)]/25 md:border-l md:border-t-0 md:pl-12" data-testid="status-contact-success">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--orange)] text-[var(--ink)]"><Check size={24} strokeWidth={3} /></span>
              <h3 className="mt-7 text-3xl font-black uppercase tracking-[-.06em]">Mensagem recebida.</h3>
              <p className="mt-4 max-w-[360px] text-sm leading-[1.65] text-[var(--cream)]/75">Obrigada por abrir essa conversa. Em breve, nossa rede entra em contato.</p>
              <button type="button" onClick={() => setSent(false)} className="focus-ring mt-8 w-fit border-b border-[var(--orange)] pb-1 text-[11px] font-extrabold uppercase tracking-[.15em] text-[var(--orange)]" data-testid="button-contact-new-message">Enviar outra mensagem</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 border-t border-[var(--cream)]/25 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0" data-testid="form-contact">
              <label className="block">
                <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[.16em] text-[var(--orange)]">Seu nome</span>
                <input required name="name" type="text" placeholder="Como podemos te chamar?" className="focus-ring w-full border-b border-[var(--cream)]/35 bg-transparent px-0 py-3 text-sm text-[var(--cream)] placeholder:text-[var(--cream)]/45 focus:border-[var(--orange)] focus:outline-none" data-testid="input-contact-name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[.16em] text-[var(--orange)]">Seu e-mail</span>
                <input required name="email" type="email" placeholder="voce@exemplo.com" className="focus-ring w-full border-b border-[var(--cream)]/35 bg-transparent px-0 py-3 text-sm text-[var(--cream)] placeholder:text-[var(--cream)]/45 focus:border-[var(--orange)] focus:outline-none" data-testid="input-contact-email" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[.16em] text-[var(--orange)]">Como podemos construir?</span>
                <textarea required name="message" rows={3} placeholder="Uma parceria, um espaço, uma pergunta..." className="focus-ring w-full resize-none border-b border-[var(--cream)]/35 bg-transparent px-0 py-3 text-sm text-[var(--cream)] placeholder:text-[var(--cream)]/45 focus:border-[var(--orange)] focus:outline-none" data-testid="input-contact-message" />
              </label>
              <button type="submit" className="solid-button focus-ring mt-4 rounded-full bg-[var(--orange)] px-6 py-4 text-xs font-extrabold uppercase tracking-[.1em] text-[var(--ink)]" data-testid="button-submit-contact">
                Enviar mensagem <ArrowUpRight className="ml-1 inline-block" size={15} />
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="bg-[var(--red)] px-5 pb-7 pt-12 text-[var(--cream)] md:px-10 md:pt-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="max-w-[540px] text-[clamp(2rem,4.5vw,4.7rem)] font-black uppercase leading-[.88] tracking-[-.08em]">Toda mãe<br />merece poder.</p>
              <p className="mt-7 text-[11px] font-bold uppercase tracking-[.16em] text-[var(--orange)]">Cuidado cria acesso à oportunidade.</p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <a href="#contato" className="focus-ring flex items-center gap-2 text-sm font-bold" data-testid="link-footer-contact"><Mail size={16} /> Fale Conosco</a>
              <a href="https://instagram.com/maesquepodem" target="_blank" rel="noreferrer" className="focus-ring flex items-center gap-2 text-sm font-bold" data-testid="link-footer-instagram"><Instagram size={16} /> @maesquepodem</a>
            </div>
          </div>
          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--cream)]/25 pt-5 text-[10px] font-bold uppercase tracking-[.15em] text-[var(--cream)]/65 md:flex-row">
            <span data-testid="text-footer-copyright">Uma iniciativa de São Paulo para São Paulo</span>
            <span data-testid="text-footer-year">Mães Que Podem! · 2025</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;