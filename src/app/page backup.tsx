"use client";
import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";

/** =========================
 *  Utils – Contagem regressiva e helpers
 *  ========================= */
function useCountdown(hoursFromNow = 24) {
  const target = useMemo(() => Date.now() + hoursFromNow * 60 * 60 * 1000, [hoursFromNow]);
  const [remaining, setRemaining] = useState(target - Date.now());
  useEffect(() => {
    const id = setInterval(() => setRemaining(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(id);
  }, [target]);
  const s = Math.floor(remaining / 1000);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return { hh, mm, ss, ended: s <= 0 };
}

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function Homepage() {
  // ===== Countdown / Escassez =====
  const { hh, mm, ss } = useCountdown(36); // oferta expira em 36h (rolling)
  const [slots, setSlots] = useState(47);
  useEffect(() => {
    // simula vagas caindo (aleatório e sutil)
    const id = setInterval(() => {
      setSlots((v) => (v > 9 && Math.random() < 0.22 ? v - 1 : v));
    }, 11000);
    return () => clearInterval(id);
  }, []);

  // ===== “Pessoas online” =====
  const [online, setOnline] = useState(126);
  useEffect(() => {
    const id = setInterval(() => {
      setOnline((n) => Math.max(80, Math.min(320, n + (Math.random() * 12 - 6))));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // ===== Toasts de vendas =====
  const buyers = ["Lucas (SP)", "Marina (RJ)", "Paulo (DF)", "João (PR)", "Ana (SC)", "Gabi (BA)", "Rafael (SP)", "Leandro (MG)"];
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    const id = setInterval(() => {
      if (Math.random() < 0.55) {
        const name = buyers[Math.floor(Math.random() * buyers.length)];
        setToast(`${name} acabou de assinar o Plano Trimestral`);
        setTimeout(() => setToast(null), 4200);
      }
    }, 9000);
    return () => clearInterval(id);
  }, []);

  // ===== Provas numéricas (animadas levemente) =====
  const [members, setMembers] = useState(2847);
  useEffect(() => {
    const id = setInterval(() => setMembers((m) => m + Math.floor(Math.random() * 3)), 5000);
    return () => clearInterval(id);
  }, []);

  async function handleConnectTelegram() {
    try {
      const res = await fetch("/api/telegram/link");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const deepLink = data?.deepLink;
      if (deepLink) window.location.href = deepLink;
      else alert("Link não gerado. Faça login e tente novamente.");
    } catch (e) {
      alert("Não foi possível gerar o link de conexão. Faça login e tente novamente.");
      console.error(e);
    }
  }

  const stats = [
    { label: "Taxa de Acerto", value: "87%", icon: "🎯" },
    { label: "Dicas Hoje", value: "12", icon: "📌" },
    { label: "Assinantes", value: `${members.toLocaleString("pt-BR")}`, icon: "👥" },
    { label: "ROI Médio", value: "+24%", icon: "🏆" },
  ];

  const steps = [
    { title: "Escolha seu plano", desc: "Selecione Mensal ou Trimestral e finalize o pagamento.", icon: "💳" },
    { title: "Conecte no Telegram", desc: "Vincule seu usuário ao nosso bot com um clique.", icon: "📲" },
    { title: "Receba as dicas", desc: "Odds, mercado e probabilidade direto no seu Telegram.", icon: "⚡" },
    { title: "Acompanhe resultados", desc: "Veja taxa de acerto, ROI e histórico no painel.", icon: "📊" },
  ];

  const plans = [
    {
      name: "Mensal",
      price: "R$34,90/mês",
      subtitle: "Acesso completo via Telegram",
      highlight: false,
      savings: "",
      features: [
        "Dicas pré-jogo (gols e escanteios)",
        "Odds + probabilidade em cada dica",
        "Histórico e transparência de resultados",
        "Suporte por Telegram",
      ],
      cta: "QUERO ACESSO IMEDIATO",
    },
    {
      name: "Trimestral",
      price: "R$69,80 / 3 meses",
      subtitle: "Pague 2 e leve 3",
      highlight: true,
      savings: "Economize 33%",
      features: [
        "Tudo do plano Mensal",
        "Prioridade no envio de dicas",
        "Bônus: alertas extras em jogos chave",
      ],
      cta: "GARANTIR MINHA VAGA",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-gray-100">
      {/* RIBBON com urgência + vagas + online */}
      <div className="sticky top-0 z-50 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-emerald-500/10 backdrop-blur border-b border-emerald-400/20">
        <div className="max-w-7xl mx-auto h-12 px-4 sm:px-6 lg:px-8 flex items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded-full border border-emerald-400/40 text-emerald-300">OFERTA LIMITADA</span>
            <span className="hidden sm:inline text-gray-300">Plano Trimestral: <b>Pague 2 e leve 3</b></span>
            <span className="hidden md:inline text-gray-500">• {Math.round(online)} pessoas online agora</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-300">Vagas restantes: <b className="text-emerald-300">{slots}</b></span>
            <span className="rounded-lg bg-black/50 border border-emerald-400/40 px-2 py-1 font-mono text-emerald-300">{hh}:{mm}:{ss}</span>
            <a href="#planos" className="hidden sm:inline-flex px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold shadow hover:shadow-lg">
              Assinar agora
            </a>
          </div>
        </div>
      </div>

      {/* HEADER simples (mantido) */}
      <header className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/capacete-real.png" alt="Leônidas AI" width={28} height={28} className="h-7 w-auto rounded-sm" />
            <div className="leading-tight">
              <div className="font-semibold">Leônidas AI</div>
              <div className="text-xs text-gray-400">Apostas Inteligentes</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
            <a href="#beneficios" className="hover:text-white">Por quê</a>
            <a href="#como-funciona" className="hover:text-white">Como Funciona</a>
            <a href="#planos" className="hover:text-white">Planos</a>
            <a href="#faq" className="hover:text-white">Dúvidas</a>
          </nav>
          <a href="#planos" className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold shadow-md hover:shadow-lg">
            QUERO FATURAR AGORA
          </a>
        </div>
      </header>

      {/* HERO agressivo com headline + título híbrido + mídia */}
      <section id="hero" className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_70%_at_50%_0%,rgba(16,185,129,0.20),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-center text-xs sm:text-sm text-rose-400/90 font-semibold tracking-wide">
            ÚLTIMA CHANCE • {slots} vagas restantes • Oferta encerra em {hh}:{mm}:{ss}
          </p>

          {/* Headline “direto ao ponto” */}
          <h2 className="mt-3 text-center text-2xl sm:text-3xl font-extrabold">
            <span className="text-white">PARE DE PERDER DINHEIRO!</span>{" "}
            <span className="text-emerald-300">2.847 apostadores</span> já estão faturando com IA.
          </h2>

          {/* Título híbrido (LE + capacete + N + espada + DAS AI) */}
          <h1 className="mt-6 flex flex-wrap justify-center items-end gap-1 sm:gap-2 text-6xl sm:text-8xl font-extrabold tracking-[0.12em] uppercase leading-none">
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(16,185,129,0.65)]">LE</span>
            <Image src="/capacete-real.png" alt="Capacete Espartano" width={88} height={88} className="h-[1.55em] w-auto object-contain drop-shadow-[0_0_26px_rgba(16,185,129,0.7)]" />
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(16,185,129,0.65)]">N</span>
            <Image src="/espada-real.png" alt="Espada Espartana" width={36} height={160} className="h-[1.9em] w-auto object-contain drop-shadow-[0_0_28px_rgba(16,185,129,0.75)] -mb-1" />
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(16,185,129,0.65)]">DAS&nbsp;AI</span>
          </h1>

          <p className="mt-6 text-xl sm:text-2xl font-semibold text-emerald-300 text-center">— Apostas Inteligentes</p>
          <p className="mt-3 text-base sm:text-lg text-gray-300 max-w-2xl mx-auto text-center">
            Sistema com IA 100% automatizado que analisa 10.000+ jogos/dia e entrega apenas as apostas com 87% de taxa de acerto.
          </p>

          {/* HERO – vídeo/gif demonstrativo 
          <div className="mt-8 max-w-4xl mx-auto rounded-2xl overflow-hidden border border-gray-800 bg-gray-900/30">
            <video className="w-full h-auto" autoPlay muted playsInline loop>
              <source src="/demo.mp4" type="video/mp4" />
              Seu navegador não suporta vídeo.
            </video>
          </div>*/}

          {/* PROVA SOCIAL ADICIONAL */}
          <div className="mt-6 text-center">
            <p className="text-xl sm:text-2xl font-bold text-emerald-300">
              O Leônidas já gerou mais de <span className="text-emerald-400">R$ 200.000,00</span> em lucros para nossos membros.
            </p>
          </div>

          {/* Prova social compacta */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {stats.map((s, i) => (
              <div key={i} className="rounded-xl border border-gray-800 bg-gray-900/40 p-4 text-center">
                <div className="text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-gray-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#planos" className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-bold text-lg shadow-lg hover:shadow-xl">
              SIM! QUERO ACESSO IMEDIATO AO LEÔNIDAS AI
            </a>
            <button onClick={handleConnectTelegram} className="px-6 py-3 rounded-xl border border-emerald-400/50 text-emerald-300 font-semibold hover:bg-emerald-400/10">
              CONECTAR MEU TELEGRAM
            </button>
          </div>

          <p className="mt-3 text-center text-xs text-gray-400">Cancelamento simples • Envio via Telegram • Transparência de resultados</p>
        </div>
      </section>

      {/* PROBLEMA + AGITAÇÃO */}
      <section id="problema" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-6 shadow-lg">
            <h3 className="text-xl font-extrabold text-rose-400 flex items-center gap-2">⚠️ Se identifica com isso?</h3>
            <ul className="mt-4 space-y-3 text-gray-200 text-sm">
              <li>❌ Perde banca seguindo feeling.</li>
              <li>❌ Entra atrasado e a odd já evaporou.</li>
              <li>❌ Nunca sabe sua taxa de acerto real.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-yellow-400/40 bg-yellow-400/10 p-6 shadow-lg">
            <h3 className="text-xl font-extrabold text-yellow-300">🚨 Se continuar assim…</h3>
            <p className="mt-3 text-gray-200 text-sm">
              Vai seguir no ciclo de perdas, sem método, e vendo outros apostadores lucrando enquanto você fica para trás.
            </p>
          </div>
        </div>
      </section>

      {/* SOLUÇÃO ÚNICA / DIFERENCIAL */}
      <section id="beneficios" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-center text-2xl font-extrabold mb-8">Por que escolher o <span className="text-emerald-300">Leônidas AI</span>?</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { title: "Leitura estatística real", desc: "xG, pressão, médias de gols, escanteios por minuto e histórico do confronto." },
            { title: "Probabilidade + Odd", desc: "Cada dica chega com book, mercado, odd e confiança — sem achismo." },
            { title: "Transparência total", desc: "Acompanhe taxa de acerto, ROI e histórico direto no seu painel." },
          ].map((b, i) => (
            <div key={i} className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
              <div className="text-emerald-300 font-semibold">{b.title}</div>
              <p className="text-gray-300 text-sm mt-2">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROVA DE RESULTADOS – depoimentos curtos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-center text-3xl font-extrabold text-emerald-300 mb-8">💸 Resultados Reais de Membros</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Felipe • SP", gain: "+R$ 1.350 no 1º mês", text: "Antes eu só perdia. Agora sigo apenas as dicas da IA e finalmente tive lucro consistente." },
            { name: "Bruna • MG", gain: "+26% ROI em 30 dias", text: "Deixei de apostar no feeling e comecei a ter método. Telegram facilita demais." },
            { name: "Rafa • PR", gain: "+R$ 4.200 em 3 meses", text: "Comprei o plano trimestral e recuperei em menos de 2 semanas." },
          ].map((d, i) => (
            <div key={i} className="rounded-2xl border border-emerald-400/30 bg-gray-900/50 p-6 shadow-xl">
              <div className="text-sm text-gray-400">{d.name}</div>
              <p className="mt-3 text-gray-200 text-sm italic">"{d.text}"</p>
              <div className="mt-4 inline-flex px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/40 text-emerald-300 font-bold text-xs">
                {d.gain}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OFERTA IRRESISTÍVEL – Planos + bônus + garantia */}
      <section id="planos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-extrabold">Escolha seu plano</h2>
          <p className="text-gray-400">Oferta por tempo limitado. Vagas restantes: <b className="text-emerald-300">{slots}</b></p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {plans.map((p, i) => (
            <div
              key={i}
              className={cn(
                "rounded-2xl border p-6 bg-gray-900/40",
                p.highlight ? "border-emerald-400/50 ring-2 ring-emerald-400/40" : "border-gray-800"
              )}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xl font-semibold">{p.name}</div>
                  <div className="text-emerald-300 font-bold text-2xl mt-1">{p.price}</div>
                  <div className="text-sm text-gray-400">{p.subtitle}</div>
                </div>
                {p.savings && (
                  <span className="text-xs px-2 py-1 rounded-full border border-emerald-400/40 text-emerald-300">{p.savings}</span>
                )}
              </div>

              <ul className="mt-4 space-y-2 text-sm text-gray-300">
                {p.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {/* Bônus e Garantia */}
              {p.highlight && (
                <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-3 text-sm">
                  <div className="font-semibold text-emerald-300">Bônus Exclusivos</div>
                  <ul className="mt-1 text-gray-300 space-y-1 list-disc list-inside">
                    <li>Checklist “Espartano da Aposta”</li>
                    <li>Alertas extras em jogos chave</li>
                    <li>Suporte prioritário</li>
                  </ul>
                </div>
              )}

              <button
                onClick={handleConnectTelegram}
                className={cn(
                  "mt-6 w-full px-4 py-3 rounded-xl font-semibold",
                  p.highlight
                    ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-black shadow-lg hover:shadow-xl"
                    : "border border-emerald-400/40 text-emerald-300 hover:bg-emerald-400/10"
                )}
              >
                {p.cta}
              </button>
              <p className="mt-2 text-[11px] text-gray-500 text-center">Garantia: cancelamento simples. Sem fidelidade.</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMO FUNCIONA (mantido) */}
      <section id="como-funciona" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-center text-2xl font-extrabold mb-10">Como funciona</h2>
        <div className="grid md:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div key={i} className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 text-center">
              <div className="mx-auto h-12 w-12 grid place-items-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-black text-xl font-bold">{i + 1}</div>
              <div className="mt-4 font-semibold">{s.title}</div>
              <p className="text-gray-300 text-sm mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl border-4 border-rose-500 bg-gradient-to-r from-rose-600/30 via-black to-emerald-600/30 p-10 text-center shadow-[0_0_40px_rgba(239,68,68,0.6)] animate-pulse-slow">
          <h3 className="text-3xl font-extrabold text-white drop-shadow-lg">
            🚨 ÚLTIMA CHANCE: {slots} vagas restantes • Encerra em{" "}
            <span className="text-emerald-300">{hh}:{mm}:{ss}</span>
          </h3>
          <p className="mt-4 text-lg text-gray-200">Não deixe a oferta acabar. Comece a lucrar ainda hoje!</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#planos" className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-bold text-xl shadow-xl hover:scale-105 transition">
              ✅ COMEÇAR A LUCRAR HOJE
            </a>
            <button onClick={handleConnectTelegram} className="px-8 py-4 rounded-2xl border-2 border-emerald-400 text-emerald-300 font-semibold hover:bg-emerald-400/10 text-lg">
              ⚡ CONECTAR TELEGRAM
            </button>
          </div>
        </div>
      </section>

      {/* FAQ (reforçado) */}
      <section id="faq" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-center text-2xl font-extrabold mb-8">Perguntas frequentes</h2>
        <div className="space-y-3">
          {[
            ["Como recebo as dicas?", "Pelo Telegram. Após assinar você conecta seu usuário e começa a receber automaticamente."],
            ["Vocês enviam probabilidade e odd?", "Sim. Cada dica vem com book, mercado, odd e a probabilidade de acerto estimada."],
            ["Posso cancelar quando quiser?", "Sim. Cancelamento simples, direto pelo painel de assinatura."],
            ["O plano Trimestral tem garantia?", "Você pode cancelar a renovação a qualquer momento. A oferta Pague 2/Leve 3 é por tempo limitado."],
          ].map(([q, a], i) => (
            <details key={i} className="group rounded-xl border border-gray-800 bg-gray-900/40 p-5">
              <summary className="cursor-pointer list-none flex items-center justify-between">
                <span className="font-semibold">{q}</span>
                <span className="text-gray-500 group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-3 text-sm text-gray-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FOOTER minimalista */}
      <footer className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-gray-400 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Leônidas AI. Todos os direitos reservados.</p>
          <p className="text-xs">Conteúdo educacional. Jogue com responsabilidade (18+).</p>
        </div>
      </footer>

      {/* CTA FIXO — MOBILE */}
      <div className="fixed bottom-3 left-3 right-3 z-40 sm:hidden">
        <div className="rounded-2xl border border-emerald-400/30 bg-black/80 backdrop-blur px-4 py-3 shadow-xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs text-gray-400">Trimestral • {slots} vagas</div>
              <div className="text-sm font-semibold text-emerald-300">{hh}:{mm}:{ss}</div>
            </div>
            <a href="#planos" className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold">
              Assinar
            </a>
          </div>
        </div>
      </div>

      {/* Toasts de vendas (notificações) */}
      {toast && (
        <div className="fixed bottom-4 left-4 z-50">
          <div className="rounded-xl border border-emerald-400/30 bg-black/85 backdrop-blur px-4 py-3 text-sm shadow-lg">
            <div className="font-semibold text-emerald-300">Nova assinatura</div>
            <div className="text-gray-300">{toast}</div>
          </div>
        </div>
      )}
    </div>
  );
}
