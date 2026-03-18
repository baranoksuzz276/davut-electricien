"use client";

import { useState } from "react";

const services = [
  {
    icon: "⚡",
    title: "Dépannage électrique",
    desc: "Panne de courant, court-circuit, tableau qui disjoncte — j'arrive vite et je règle le problème.",
  },
  {
    icon: "🔌",
    title: "Installation de prises",
    desc: "Ajout de prises, interrupteurs, éclairages. Travail soigné, finition impeccable.",
  },
  {
    icon: "🔧",
    title: "Mise aux normes",
    desc: "Tableau électrique vétuste ? Je mets tout aux normes NF C 15-100 pour votre sécurité.",
  },
  {
    icon: "💡",
    title: "Éclairage & LED",
    desc: "Installation de spots, rubans LED, éclairage extérieur. Beau et économique.",
  },
  {
    icon: "🏠",
    title: "Rénovation complète",
    desc: "Refaire toute l'électricité d'un appartement ou d'une maison, de A à Z.",
  },
  {
    icon: "📋",
    title: "Devis gratuit",
    desc: "Pas de surprise. Je viens voir, j'évalue, je vous explique tout avant de commencer.",
  },
];

const realisations = [
  {
    title: "Rénovation tableau électrique — 11ème arr.",
    desc: "Remplacement d'un tableau vétuste de 1970 par un tableau moderne, différentiel 30mA.",
    tag: "Mise aux normes",
  },
  {
    title: "Installation éclairage cuisine — Montreuil",
    desc: "8 spots LED encastrés + variateur d'intensité. Consommation réduite de 60%.",
    tag: "Éclairage",
  },
  {
    title: "Dépannage urgent — 75018",
    desc: "Panne totale un vendredi soir. Intervention en moins de 2h, courant rétabli.",
    tag: "Dépannage",
  },
];

export default function Home() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-[#262626]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-[#facc15] font-bold text-lg tracking-tight">
            ⚡ Davut <span className="text-white">Électricien</span>
          </span>
          <div className="hidden md:flex gap-8 text-sm text-zinc-400">
            <a href="#services" className="hover:text-[#facc15] transition-colors">Services</a>
            <a href="#realisations" className="hover:text-[#facc15] transition-colors">Réalisations</a>
            <a href="#contact" className="hover:text-[#facc15] transition-colors">Contact</a>
          </div>
          <a
            href="#contact"
            className="bg-[#facc15] text-black text-sm font-semibold px-4 py-2 rounded-full hover:bg-yellow-300 transition-colors"
          >
            Devis gratuit
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-24 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#facc15]/10 border border-[#facc15]/30 rounded-full px-4 py-1.5 text-[#facc15] text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-[#facc15] rounded-full animate-pulse" />
              Disponible à Paris & Île-de-France
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Votre électricien<br />
              <span className="text-[#facc15]">de confiance</span><br />
              à Paris
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-xl">
              Dépannage rapide, installation soignée, devis honnête.
              Je répare vos prises <em className="text-zinc-300 not-italic font-medium">et</em> votre humeur.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-[#facc15] text-black font-bold px-8 py-4 rounded-full hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95"
              >
                Demander un devis →
              </a>
              <a
                href="#realisations"
                className="border border-[#262626] text-zinc-300 font-medium px-8 py-4 rounded-full hover:border-[#facc15]/50 hover:text-white transition-colors"
              >
                Voir mes travaux
              </a>
            </div>
            <div className="flex gap-8 mt-12 pt-8 border-t border-[#262626]">
              <div>
                <div className="text-3xl font-bold text-[#facc15]">5+</div>
                <div className="text-zinc-500 text-sm mt-1">ans d&apos;expérience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#facc15]">200+</div>
                <div className="text-zinc-500 text-sm mt-1">clients satisfaits</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#facc15]">⭐ 5/5</div>
                <div className="text-zinc-500 text-sm mt-1">avis clients</div>
              </div>
            </div>
          </div>
          {/* Illustration côté droit */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-[#facc15]/10 rounded-full blur-3xl" />
              <div className="relative flex items-center justify-center h-full">
                <span className="text-[10rem]">⚡</span>
              </div>
              {/* Badges flottants */}
              <div className="absolute top-4 right-0 bg-[#141414] border border-[#262626] rounded-xl px-4 py-2 text-sm">
                <span className="text-[#facc15]">✓</span> Intervention rapide
              </div>
              <div className="absolute bottom-8 left-0 bg-[#141414] border border-[#262626] rounded-xl px-4 py-2 text-sm">
                <span className="text-[#facc15]">✓</span> Devis gratuit
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Mes services</h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              Du dépannage urgent à la rénovation complète — je m&apos;occupe de tout.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-[#141414] border border-[#262626] rounded-2xl p-6 hover:border-[#facc15]/40 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RÉALISATIONS */}
      <section id="realisations" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Mes réalisations</h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              Quelques exemples de chantiers récents à Paris et en Île-de-France.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {realisations.map((r) => (
              <div
                key={r.title}
                className="bg-[#141414] border border-[#262626] rounded-2xl p-6 hover:border-[#facc15]/40 transition-all"
              >
                <span className="inline-block bg-[#facc15]/10 text-[#facc15] text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {r.tag}
                </span>
                <h3 className="font-semibold mb-2">{r.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL */}
      <section className="py-16 px-6 bg-[#0d0d0d]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Suivez mes chantiers</h2>
          <p className="text-zinc-400 mb-8">
            Je publie mes interventions en vidéo — les coulisses du métier, sans filtre.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.instagram.com/davut.electricien"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold px-8 py-4 rounded-full hover:opacity-90 hover:scale-105 transition-all"
            >
              <span className="text-xl">📸</span> Instagram
            </a>
            <a
              href="https://www.tiktok.com/@davut.electricien"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-black border border-white/20 text-white font-semibold px-8 py-4 rounded-full hover:border-white/50 hover:scale-105 transition-all"
            >
              <span className="text-xl">🎵</span> TikTok
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Demander un devis</h2>
            <p className="text-zinc-400 text-lg">
              Gratuit, sans engagement. Je vous réponds sous 24h.
            </p>
          </div>

          {sent ? (
            <div className="bg-[#facc15]/10 border border-[#facc15]/30 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-bold text-[#facc15] mb-2">Message reçu !</h3>
              <p className="text-zinc-400">Je vous recontacte très vite.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#141414] border border-[#262626] rounded-2xl p-8 space-y-5">
              <div>
                <label className="block text-sm text-zinc-400 mb-2">Votre nom</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jean Dupont"
                  className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#facc15]/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-2">Téléphone</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="06 12 34 56 78"
                  className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#facc15]/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-2">Décrivez votre besoin</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Ex : Mon tableau disjoncte souvent, j'ai besoin d'une vérification..."
                  className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#facc15]/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#facc15] text-black font-bold py-4 rounded-xl hover:bg-yellow-300 transition-all hover:scale-[1.02] active:scale-95"
              >
                Envoyer la demande →
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#262626] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
          <span>⚡ Davut Électricien — Paris & Île-de-France</span>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/davut.electricien" target="_blank" rel="noopener noreferrer" className="hover:text-[#facc15] transition-colors">Instagram</a>
            <a href="https://www.tiktok.com/@davut.electricien" target="_blank" rel="noopener noreferrer" className="hover:text-[#facc15] transition-colors">TikTok</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
