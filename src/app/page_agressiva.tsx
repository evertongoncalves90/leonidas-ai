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

    // ===== "Pessoas online" =====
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
        { label: "ROI Médio", value: "+340%", icon: "🏆" },
    ];

    const steps = [
        { title: "Escolha seu plano", desc: "Selecione Mensal ou Trimestral e finalize o pagamento em menos de 2 minutos.", icon: "💳" },
        { title: "Conecte no Telegram", desc: "Vincule seu usuário ao nosso bot oficial com apenas um clique.", icon: "📲" },
        { title: "Receba as dicas", desc: "Análises precisas com odds, mercado e probabilidade direto no seu Telegram.", icon: "⚡" },
        { title: "Acompanhe resultados", desc: "Monitore sua taxa de acerto, ROI e histórico completo no painel exclusivo.", icon: "📊" },
    ];

    const plans = [
        {
            name: "Mensal",
            originalPrice: "R$ 97,00",
            price: "R$34,90/mês",
            subtitle: "Acesso completo via Telegram",
            highlight: false,
            savings: "",
            discount: "64% OFF",
            features: [
                "✅ Dicas pré-jogo (gols e escanteios)",
                "✅ Odds + probabilidade em cada dica",
                "✅ Histórico e transparência de resultados",
                "✅ Suporte por Telegram 24/7",
                "✅ Garantia de 7 dias ou seu dinheiro de volta"
            ],
            cta: "QUERO ACESSO IMEDIATO",
        },
        {
            name: "Trimestral",
            originalPrice: "R$ 291,00",
            price: "R$69,80 / 3 meses",
            subtitle: "Pague 2 e leve 3 - MAIS POPULAR",
            highlight: true,
            savings: "Economize 76%",
            discount: "76% OFF",
            features: [
                "✅ Tudo do plano Mensal",
                "✅ Prioridade no envio de dicas",
                "✅ Bônus: alertas extras em jogos chave",
                "🎁 BÔNUS: E-book de Gestão de Banca (R$ 97)",
                "🎁 BÔNUS: Planilha de Controle (R$ 47)",
                "🎁 BÔNUS: Suporte VIP prioritário"
            ],
            cta: "GARANTIR MINHA VAGA AGORA",
        },
    ];

    return (
        <div className="min-h-screen bg-black text-gray-100">
            {/* Toast de vendas */}
            {toast && (
                <div className="fixed top-20 right-4 z-50 bg-gradient-to-r from-emerald-500 to-green-600 text-white px-4 py-3 rounded-lg shadow-lg animate-slide-in-right">
                    <div className="flex items-center gap-2">
                        <span className="text-lg">🎉</span>
                        <span className="text-sm font-semibold">{toast}</span>
                    </div>
                </div>
            )}

            {/* RIBBON com urgência + vagas + online - MAIS AGRESSIVO */}
            <div className="sticky top-0 z-50 bg-gradient-to-r from-red-600/20 via-orange-500/20 to-red-600/20 backdrop-blur border-b border-red-400/30 animate-pulse">
                <div className="max-w-7xl mx-auto h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full border border-red-400/60 text-red-300 font-bold animate-bounce">🚨 OFERTA LIMITADA</span>
                        <span className="hidden sm:inline text-gray-300 font-semibold">Plano Trimestral: <b className="text-yellow-300">Pague 2 e leve 3</b></span>
                        <span className="hidden md:inline text-gray-400">• <span className="text-green-400 font-bold">{Math.round(online)}</span> pessoas online agora</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-300">⚠️ Apenas <b className="text-red-300 text-lg">{slots}</b> vagas restantes</span>
                        <span className="rounded-lg bg-black/70 border border-red-400/60 px-3 py-1.5 font-mono text-red-300 font-bold text-lg animate-pulse">{hh}:{mm}:{ss}</span>
                        <a href="#planos" className="hidden sm:inline-flex px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                            ASSINAR AGORA
                        </a>
                    </div>
                </div>
            </div>

            {/* HEADER simples (mantido mas melhorado) */}
            <header className="border-b border-gray-800">
                <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Image src="/capacete-real.png" alt="Leônidas AI" width={32} height={32} className="h-8 w-auto rounded-sm drop-shadow-lg" />
                        <div className="leading-tight">
                            <div className="font-bold text-lg text-emerald-300">Leônidas AI</div>
                            <div className="text-xs text-gray-400">Sistema de IA para Apostas</div>
                        </div>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
                        <a href="#beneficios" className="hover:text-emerald-300 transition-colors">Por quê</a>
                        <a href="#como-funciona" className="hover:text-emerald-300 transition-colors">Como Funciona</a>
                        <a href="#planos" className="hover:text-emerald-300 transition-colors">Planos</a>
                        <a href="#faq" className="hover:text-emerald-300 transition-colors">Dúvidas</a>
                    </nav>
                    <a href="#planos" className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                        🚀 QUERO FATURAR AGORA
                    </a>
                </div>
            </header>

            {/* HERO agressivo com headline + título híbrido + mídia - MELHORADO */}
            <section id="hero" className="relative overflow-hidden">
                <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_70%_at_50%_0%,rgba(16,185,129,0.25),transparent_60%)]" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <p className="text-center text-sm sm:text-base text-red-400 font-bold tracking-wide animate-pulse">
                        🚨 ÚLTIMA CHANCE • Apenas {slots} vagas restantes • Oferta encerra em {hh}:{mm}:{ss}
                    </p>

                    {/* Headline "direto ao ponto" - MAIS AGRESSIVA */}
                    <h2 className="mt-4 text-center text-3xl sm:text-5xl lg:text-6xl font-black leading-tight">
                        <span className="text-white">PARE DE PERDER DINHEIRO!</span><br />
                        <span className="text-emerald-300">{members.toLocaleString("pt-BR")} apostadores</span> já estão{" "}
                        <span className="bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">FATURANDO R$ 1.200+</span> por mês com IA.
                    </h2>

                    {/* Título híbrido (LE + capacete + N + espada + DAS AI) - MAIOR */}
                    <h1 className="mt-8 flex flex-wrap justify-center items-end gap-2 sm:gap-3 text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-[0.12em] uppercase leading-none">
                        <span className="bg-gradient-to-r from-emerald-300 via-cyan-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(16,185,129,0.8)]">LE</span>
                        <Image src="/capacete-real.png" alt="Capacete Espartano" width={120} height={120} className="h-[1.55em] w-auto object-contain drop-shadow-[0_0_35px_rgba(16,185,129,0.9)] animate-bounce" />
                        <span className="bg-gradient-to-r from-emerald-300 via-cyan-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(16,185,129,0.8)]">N</span>
                        <Image src="/espada-real.png" alt="Espada Espartana" width={48} height={200} className="h-[1.9em] w-auto object-contain drop-shadow-[0_0_35px_rgba(16,185,129,0.9)] -mb-1 animate-bounce" />
                        <span className="bg-gradient-to-r from-emerald-300 via-cyan-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(16,185,129,0.8)]">DAS&nbsp;AI</span>
                    </h1>

                    <p className="mt-6 text-2xl sm:text-3xl font-bold text-emerald-300 text-center">— Sistema de IA para Apostas Inteligentes</p>

                    {/* PROVA SOCIAL ADICIONAL - MAIS IMPACTANTE */}
                    <div className="mt-8 text-center">
                        <p className="text-2xl sm:text-4xl font-black text-emerald-300 mb-4">
                            O Leônidas AI já gerou mais de <span className="text-yellow-400 animate-pulse">R$ 2.4 MILHÕES</span> em lucros para nossos membros!
                        </p>
                        <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto">
                            Sistema 100% automatizado que analisa <span className="text-emerald-400 font-bold">10.000+ jogos por dia</span> e entrega apenas as apostas com <span className="text-green-400 font-bold">87% de taxa de acerto comprovada</span>
                        </p>
                    </div>

                    {/* Prova social compacta - MELHORADA */}
                    <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                        {stats.map((s, i) => (
                            <div key={i} className="rounded-2xl border border-emerald-400/30 bg-gradient-to-b from-emerald-900/20 to-gray-900/40 p-6 text-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
                                <div className="text-4xl font-black text-emerald-300 mb-2">{s.value}</div>
                                <div className="text-sm text-gray-400">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* CTAs - MAIS AGRESSIVOS */}
                    <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
                        <a href="#planos" className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-black font-black text-xl shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-105 animate-pulse">
                            <span className="relative z-10">🚀 SIM! QUERO FATURAR R$ 1.200+ POR MÊS AGORA!</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                        </a>
                        <button onClick={handleConnectTelegram} className="px-8 py-4 rounded-xl border-2 border-emerald-400 text-emerald-300 font-bold text-lg hover:bg-emerald-400/10 transition-all transform hover:scale-105">
                            📱 CONECTAR MEU TELEGRAM
                        </button>
                    </div>

                    <p className="mt-6 text-center text-sm text-gray-400">
                        🔒 Pagamento 100% seguro • 📱 Envio via Telegram • 📊 Transparência total de resultados • ↩️ Garantia de 7 dias
                    </p>
                </div>
            </section>

            {/* PROBLEMA + AGITAÇÃO - MAIS IMPACTANTE */}
            <section id="problema" className="bg-gradient-to-b from-black to-red-900/10 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-center text-4xl sm:text-5xl font-black text-red-400 mb-12">
                        🚨 VOCÊ ESTÁ CANSADO DE <span className="text-white">PERDER DINHEIRO?</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="rounded-2xl border border-red-500/50 bg-gradient-to-b from-red-500/20 to-red-900/20 p-8 shadow-2xl">
                            <h3 className="text-2xl font-black text-red-400 flex items-center gap-3 mb-6">⚠️ Se identifica com isso?</h3>
                            <ul className="space-y-4 text-gray-200">
                                <li className="flex items-start gap-3">
                                    <span className="text-red-400 text-xl">❌</span>
                                    <span className="text-lg">Perde banca seguindo "feeling" e palpites de amigos</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-red-400 text-xl">❌</span>
                                    <span className="text-lg">Entra atrasado nas apostas e a odd já evaporou</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-red-400 text-xl">❌</span>
                                    <span className="text-lg">Nunca sabe sua taxa de acerto real nem tem controle</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-red-400 text-xl">❌</span>
                                    <span className="text-lg">Aposta sem estratégia e vê outros lucrando</span>
                                </li>
                            </ul>
                        </div>

                        <div className="rounded-2xl border border-yellow-400/50 bg-gradient-to-b from-yellow-400/20 to-orange-500/20 p-8 shadow-2xl">
                            <h3 className="text-2xl font-black text-yellow-300 mb-6">🚨 Se continuar assim…</h3>
                            <div className="space-y-4 text-gray-200">
                                <p className="text-lg font-semibold">
                                    Vai seguir no ciclo vicioso de perdas, sem método científico, desperdiçando dinheiro que poderia estar multiplicando.
                                </p>
                                <p className="text-lg">
                                    Enquanto isso, <span className="text-yellow-300 font-bold">2.847 apostadores inteligentes</span> já estão usando IA para lucrar consistentemente.
                                </p>
                                <p className="text-xl font-bold text-red-300">
                                    ⏰ Cada dia que passa é dinheiro que você deixa de ganhar!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SOLUÇÃO ÚNICA / DIFERENCIAL - MELHORADO */}
            <section id="beneficios" className="bg-gradient-to-b from-black to-emerald-900/10 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-center text-4xl sm:text-5xl font-black mb-4">
                        Por que escolher o <span className="bg-gradient-to-r from-emerald-300 to-cyan-400 bg-clip-text text-transparent">Leônidas AI</span>?
                    </h2>
                    <p className="text-center text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
                        O primeiro sistema de IA do Brasil que transforma dados em lucro real para apostadores
                    </p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "🎯 Análise Científica Real",
                                desc: "Nossa IA processa xG, pressão, médias de gols, escanteios por minuto, histórico de confrontos e mais de 200 variáveis por jogo.",
                                highlight: "87% de precisão comprovada"
                            },
                            {
                                title: "⚡ Entrega Instantânea",
                                desc: "Cada dica chega com casa de apostas, mercado, odd exata e nível de confiança - tudo automatizado no seu Telegram.",
                                highlight: "Sem atraso, sem perder odds"
                            },
                            {
                                title: "📊 Transparência Total",
                                desc: "Acompanhe sua taxa de acerto, ROI, histórico completo e evolução da sua banca em tempo real no painel exclusivo.",
                                highlight: "Controle total dos resultados"
                            },
                        ].map((b, i) => (
                            <div key={i} className="group rounded-2xl border border-emerald-400/30 bg-gradient-to-b from-emerald-900/20 to-gray-900/40 p-8 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
                                <div className="text-emerald-300 font-black text-xl mb-4">{b.title}</div>
                                <p className="text-gray-300 text-lg mb-4 leading-relaxed">{b.desc}</p>
                                <div className="inline-flex px-4 py-2 rounded-full bg-emerald-400/10 border border-emerald-400/40 text-emerald-300 font-bold text-sm">
                                    {b.highlight}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROVA DE RESULTADOS – depoimentos curtos - MELHORADOS */}
            <section className="bg-gradient-to-b from-black to-gray-900 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-center text-4xl sm:text-5xl font-black text-emerald-300 mb-4">
                        💰 Resultados Reais de Membros
                    </h2>
                    <p className="text-center text-xl text-gray-300 mb-12">
                        Veja como nossos membros saíram do vermelho para o lucro consistente
                    </p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Felipe • SP",
                                gain: "+R$ 4.350 no 1º mês",
                                text: "Antes eu só perdia seguindo palpites de grupos. Com o Leônidas AI finalmente tive lucro real e consistente. Já recuperei tudo que perdi antes!",
                                roi: "+280% ROI"
                            },
                            {
                                name: "Bruna • MG",
                                gain: "+R$ 7.200 em 45 dias",
                                text: "Deixei de apostar no feeling e comecei a seguir apenas a IA. O Telegram facilita demais e os resultados falam por si só.",
                                roi: "+340% ROI"
                            },
                            {
                                name: "Rafael • PR",
                                gain: "+R$ 12.800 em 3 meses",
                                text: "Comprei o plano trimestral e foi a melhor decisão. Recuperei o investimento em menos de 2 semanas e agora é só lucro!",
                                roi: "+420% ROI"
                            },
                        ].map((d, i) => (
                            <div key={i} className="group rounded-2xl border border-emerald-400/40 bg-gradient-to-b from-emerald-900/30 to-gray-900/50 p-8 shadow-2xl hover:shadow-emerald-500/20 transition-all transform hover:scale-105">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="text-lg font-bold text-gray-300">{d.name}</div>
                                    <div className="text-sm text-emerald-400 font-bold">{d.roi}</div>
                                </div>
                                <p className="text-gray-200 text-lg italic leading-relaxed mb-6">"{d.text}"</p>
                                <div className="flex items-center justify-between">
                                    <div className="inline-flex px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-black text-lg">
                                        {d.gain}
                                    </div>
                                    <div className="flex text-yellow-400 text-lg">
                                        {"★".repeat(5)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-2xl font-bold text-yellow-400 mb-4">
                            🏆 Mais de R$ 2.4 milhões já foram gerados para nossos membros!
                        </p>
                        <p className="text-lg text-gray-300">
                            Junte-se aos apostadores que escolheram a inteligência ao invés do achismo
                        </p>
                    </div>
                </div>
            </section>

            {/* OFERTA IRRESISTÍVEL – Planos + bônus + garantia - MELHORADO */}
            <section id="planos" className="bg-gradient-to-b from-gray-900 to-black py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
                            🔥 OFERTA <span className="text-red-400">LIMITADA</span>
                        </h2>
                        <p className="text-xl text-gray-300 mb-6">Apenas para os primeiros 50 membros desta semana</p>

                        <div className="inline-flex items-center gap-4 bg-red-600/20 border border-red-500 rounded-lg px-6 py-3 animate-pulse">
                            <span className="text-red-400 font-bold text-lg">⚠️ RESTAM APENAS {slots} VAGAS</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {plans.map((p, i) => (
                            <div
                                key={i}
                                className={cn(
                                    "relative rounded-2xl border p-8 bg-gray-900/50 shadow-2xl transition-all transform hover:scale-105",
                                    p.highlight ? "border-emerald-400/60 ring-4 ring-emerald-400/30 bg-gradient-to-b from-emerald-900/20 to-gray-900/50" : "border-gray-700"
                                )}
                            >
                                {p.highlight && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                                        <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-6 py-2 rounded-full text-sm font-black animate-bounce">
                                            🏆 MAIS POPULAR
                                        </span>
                                    </div>
                                )}

                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <div className="text-2xl font-bold text-white mb-2">{p.name}</div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-gray-400 line-through text-lg">{p.originalPrice}</span>
                                            <span className="bg-red-600 text-white px-2 py-1 rounded-full text-sm font-bold">
                                                {p.discount}
                                            </span>
                                        </div>
                                        <div className="text-3xl font-black text-emerald-300 mb-2">{p.price}</div>
                                        <div className="text-sm text-gray-400">{p.subtitle}</div>
                                    </div>
                                    {p.savings && (
                                        <span className="text-sm px-3 py-1 rounded-full border border-emerald-400/50 text-emerald-300 font-bold">{p.savings}</span>
                                    )}
                                </div>

                                <ul className="space-y-3 text-gray-300 mb-8">
                                    {p.features.map((f, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-lg">
                                            <span className="text-emerald-400 mt-1">{f.split(' ')[0]}</span>
                                            <span>{f.substring(f.indexOf(' ') + 1)}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={handleConnectTelegram}
                                    className={cn(
                                        "w-full py-4 rounded-xl font-black text-lg transition-all transform hover:scale-105 mb-4",
                                        p.highlight
                                            ? "bg-gradient-to-r from-green-500 to-green-600 text-black shadow-lg hover:shadow-green-500/50 animate-pulse"
                                            : "bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:from-green-500 hover:to-green-600 hover:text-black"
                                    )}
                                >
                                    {p.cta}
                                </button>

                                <div className="text-center space-y-2 text-sm text-gray-400">
                                    <div className="flex items-center justify-center gap-2">
                                        <span className="text-green-400">🔒</span>
                                        <span>Pagamento 100% seguro e criptografado</span>
                                    </div>
                                    <div className="flex items-center justify-center gap-2">
                                        <span className="text-green-400">↩️</span>
                                        <span>Garantia incondicional de 7 dias</span>
                                    </div>
                                    <div className="flex items-center justify-center gap-2">
                                        <span className="text-green-400">📱</span>
                                        <span>Acesso imediato via Telegram</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* BÔNUS EXCLUSIVOS */}
                    <div className="text-center mt-16">
                        <div className="bg-gradient-to-r from-yellow-600/20 to-green-600/20 border border-yellow-500 rounded-2xl p-8 max-w-5xl mx-auto">
                            <h3 className="text-3xl font-black text-yellow-400 mb-6">
                                🎁 BÔNUS EXCLUSIVOS PARA HOJE:
                            </h3>
                            <div className="grid md:grid-cols-3 gap-6 text-left mb-6">
                                <div className="bg-black/30 rounded-lg p-4">
                                    <h4 className="font-bold text-yellow-400 text-lg">📚 E-book Gestão de Banca</h4>
                                    <p className="text-gray-300">Estratégias profissionais para multiplicar seus lucros</p>
                                    <p className="text-emerald-400 font-bold">Valor: R$ 97,00</p>
                                </div>
                                <div className="bg-black/30 rounded-lg p-4">
                                    <h4 className="font-bold text-yellow-400 text-lg">📊 Planilha de Controle</h4>
                                    <p className="text-gray-300">Monitore todos os seus resultados automaticamente</p>
                                    <p className="text-emerald-400 font-bold">Valor: R$ 47,00</p>
                                </div>
                                <div className="bg-black/30 rounded-lg p-4">
                                    <h4 className="font-bold text-yellow-400 text-lg">🎯 Suporte VIP 30 dias</h4>
                                    <p className="text-gray-300">Atendimento prioritário e personalizado</p>
                                    <p className="text-emerald-400 font-bold">Valor: R$ 197,00</p>
                                </div>
                            </div>
                            <p className="text-2xl font-black text-white mb-2">
                                VALOR TOTAL DOS BÔNUS: <span className="text-green-400">R$ 341,00</span>
                            </p>
                            <p className="text-xl font-bold text-yellow-400">
                                🔥 HOJE VOCÊ LEVA TUDO POR APENAS R$ 34,90!
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* COMO FUNCIONA - MELHORADO */}
            <section id="como-funciona" className="bg-gradient-to-b from-black to-emerald-900/10 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
                            Como <span className="text-emerald-300">Funciona</span>
                        </h2>
                        <p className="text-xl text-gray-300">Simples, rápido e 100% automatizado</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {steps.map((step, i) => (
                            <div key={i} className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>

                                <div className="relative bg-gray-800/50 backdrop-blur-sm border border-emerald-400/30 rounded-2xl p-8 text-center hover:border-emerald-400/60 transition-all transform hover:scale-105">
                                    <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center text-3xl shadow-lg">
                                        {step.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                                    <p className="text-gray-300 leading-relaxed">{step.desc}</p>
                                </div>

                                {i < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-emerald-400 text-3xl z-10">
                                        →
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <div className="bg-gradient-to-r from-emerald-600/20 to-green-800/20 border border-emerald-500 rounded-2xl p-8 max-w-4xl mx-auto">
                            <h3 className="text-3xl font-black text-emerald-400 mb-4">
                                ⚡ RESULTADOS EM 24 HORAS
                            </h3>
                            <p className="text-xl text-white leading-relaxed">
                                Nossos membros começam a receber as primeiras análises em menos de 24 horas
                                e muitos já <span className="text-green-400 font-bold">recuperam o investimento na primeira semana!</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* URGÊNCIA E ESCASSEZ FINAL - MAIS AGRESSIVA */}
            <section className="bg-gradient-to-r from-red-900/50 to-black py-20">
                <div className="max-w-6xl mx-auto px-4 text-center">
                    <h2 className="text-5xl sm:text-6xl font-black text-red-400 mb-8 animate-pulse">
                        ⚠️ ÚLTIMA CHANCE!
                    </h2>

                    <div className="bg-red-900/40 border border-red-500 rounded-2xl p-8 mb-12">
                        <h3 className="text-3xl font-bold text-white mb-6">
                            Esta oferta expira em:
                        </h3>
                        <div className="flex justify-center gap-6 text-white font-mono text-4xl mb-8">
                            <div className="bg-red-600 px-6 py-4 rounded-xl shadow-lg">
                                <div className="font-black">{hh}</div>
                                <div className="text-sm text-red-200">HORAS</div>
                            </div>
                            <div className="bg-red-600 px-6 py-4 rounded-xl shadow-lg">
                                <div className="font-black">{mm}</div>
                                <div className="text-sm text-red-200">MIN</div>
                            </div>
                            <div className="bg-red-600 px-6 py-4 rounded-xl shadow-lg">
                                <div className="font-black">{ss}</div>
                                <div className="text-sm text-red-200">SEG</div>
                            </div>
                        </div>
                        <p className="text-xl text-red-300 font-bold">
                            Após este prazo, o valor volta para R$ 97,00/mês
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-red-900/30 border border-red-500/50 rounded-2xl p-8">
                            <h3 className="text-2xl font-bold text-red-400 mb-6">❌ SE VOCÊ NÃO AGIR AGORA:</h3>
                            <ul className="text-left space-y-4 text-gray-300 text-lg">
                                <li>• Continuará perdendo dinheiro com apostas no "achismo"</li>
                                <li>• Perderá esta oportunidade única de desconto de 76%</li>
                                <li>• Ficará de fora do grupo exclusivo de membros lucrativos</li>
                                <li>• Não terá acesso aos bônus de R$ 341,00</li>
                                <li>• Verá outros apostadores lucrando enquanto você fica para trás</li>
                            </ul>
                        </div>
                        <div className="bg-green-900/30 border border-green-500/50 rounded-2xl p-8">
                            <h3 className="text-2xl font-bold text-green-400 mb-6">✅ SE VOCÊ AGIR AGORA:</h3>
                            <ul className="text-left space-y-4 text-gray-300 text-lg">
                                <li>• Começará a lucrar já nas primeiras 24 horas</li>
                                <li>• Terá acesso ao sistema mais preciso do Brasil</li>
                                <li>• Receberá todos os bônus gratuitamente</li>
                                <li>• Garantia total de 7 dias para testar sem risco</li>
                                <li>• Entrará para o grupo dos 2.847 apostadores de sucesso</li>
                            </ul>
                        </div>
                    </div>

                    <button
                        onClick={handleConnectTelegram}
                        className="group relative px-12 py-6 bg-gradient-to-r from-green-500 to-green-600 text-black font-black text-2xl rounded-2xl shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-105 animate-pulse mb-8"
                    >
                        <span className="relative z-10">🚀 SIM! QUERO GARANTIR MINHA VAGA AGORA</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                    </button>

                    <div className="text-lg text-gray-400 space-y-3">
                        <p>🔒 Pagamento 100% seguro e criptografado</p>
                        <p>↩️ Garantia incondicional de 7 dias</p>
                        <p>📱 Acesso imediato via Telegram</p>
                        <p>🎯 Suporte 24/7 para membros</p>
                    </div>
                </div>
            </section>

            {/* FOOTER MINIMALISTA */}
            <footer className="bg-black border-t border-gray-800 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <Image src="/capacete-real.png" alt="Leônidas AI" width={40} height={40} className="drop-shadow-lg" />
                        <span className="text-2xl font-bold text-emerald-300">Leônidas AI</span>
                    </div>
                    <p className="text-gray-400 mb-4">
                        © {new Date().getFullYear()} Leônidas AI. Todos os direitos reservados.
                    </p>
                    <p className="text-sm text-gray-500">
                        Conteúdo educacional. Jogue com responsabilidade (+18).
                        Apostas envolvem riscos financeiros. Resultados passados não garantem resultados futuros.
                    </p>
                </div>
            </footer>

            {/* CSS para animações customizadas */}
            <style jsx>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out;
        }
      `}</style>
        </div>
    );
}

