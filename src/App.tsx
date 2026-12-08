import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  Code2,
  Copy,
  Download,
  EyeOff,
  KeyRound,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Timer,
  UserCheck,
} from 'lucide-react';
import ArticleQrCard from './components/ArticleQrCard';
import {
  HeroFacialSvg,
  Step1DetectionSvg,
  Step2KeypointsSvg,
  Step3DatabaseSvg,
} from './components/SvgIllustrations';
import { STANDALONE_ARTICLE_HTML } from './utils/standaloneArticleHtml';

const TABLE_OF_CONTENTS = [
  { id: 'introduction', label: '01. Introduction' },
  { id: 'fonctionnement', label: '02. Comment ça marche' },
  { id: 'utilisations', label: '03. Les utilisations' },
  { id: 'avantages', label: '04. Les avantages' },
  { id: 'risques', label: '05. Risques et limites' },
  { id: 'conclusion', label: '06. Conclusion' },
  { id: 'sources', label: '07. Sources' },
  { id: 'qr-code', label: '08. QR code de l’article' },
];

export default function App() {
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(STANDALONE_ARTICLE_HTML);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = STANDALONE_ARTICLE_HTML;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2000);
    }
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([STANDALONE_ARTICLE_HTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'index.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Bar Contract: 1-row, 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-blue-800 whitespace-nowrap shrink-0"
          >
            VisioLocale
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#sommaire"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('sommaire');
              }}
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sommaire
            </a>
            <a
              href="#fonctionnement"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('fonctionnement');
              }}
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Fonctionnement
            </a>
            <a
              href="#utilisations"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('utilisations');
              }}
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Utilisations
            </a>
            <a
              href="#risques"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('risques');
              }}
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Risques
            </a>
            <a
              href="#sources"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('sources');
              }}
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sources
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="#qr-code"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('qr-code');
              }}
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              QR code
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Article Header with Title, Hook Sentence & SVG Illustration */}
        <section className="py-10 sm:py-14 bg-gradient-to-b from-blue-50/70 via-white to-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs sm:text-sm font-medium text-blue-700">
                  Dossier explicatif · Lecture : 5 min · Par Manel, Rayan Amir
                </p>

                <h1
                  className="font-display font-bold tracking-tight text-slate-900 leading-[1.12]"
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3.15rem)',
                    textWrap: 'balance',
                  }}
                >
                  La reconnaissance faciale : comment ça marche ?
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  De votre smartphone aux contrôles d&apos;aéroport, cette technologie analyse les
                  traits d&apos;un visage en quelques millisecondes. Découvrez son principe, ses
                  usages concrets et les enjeux qu&apos;elle soulève pour nos libertés.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-blue-100 bg-white p-3 sm:p-4 shadow-sm">
                  <HeroFacialSvg />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-14 sm:space-y-16">
          {/* Clickable Table of Contents */}
          <nav
            id="sommaire"
            aria-label="Sommaire de l'article"
            className="scroll-mt-20 rounded-2xl border border-blue-200 bg-blue-50/50 p-5 sm:p-6"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <BookOpen className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900">Sommaire de l&apos;article</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {TABLE_OF_CONTENTS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="flex items-center min-h-[44px] px-4 py-2.5 rounded-xl border border-blue-200 bg-white hover:border-blue-700 hover:text-blue-700 text-sm font-medium text-slate-800 transition-colors"
                >
                  <span className="truncate">{item.label}</span>
                </a>
              ))}
            </div>
          </nav>

          {/* 01. Introduction */}
          <section id="introduction" className="scroll-mt-20 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-blue-700">01 · Introduction</p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Définition simple de la reconnaissance faciale
              </h2>
            </div>

            <div className="max-w-3xl space-y-4 text-base text-slate-700 leading-relaxed">
              <p>
                La reconnaissance faciale est une technologie biométrique qui permet à un programme
                informatique d&apos;identifier une personne ou de vérifier son identité à partir
                d&apos;une photo ou d&apos;une vidéo de son visage. Tout comme les empreintes
                digitales ou l&apos;iris de l&apos;œil, les proportions de notre visage forment une
                signature unique.
              </p>
              <p>
                Concrètement, l&apos;appareil ne « regarde » pas un visage comme un être humain : il
                transforme des mesures géométriques en données chiffrées pour les comparer ensuite à
                d&apos;autres visages enregistrés.
              </p>
            </div>

            <div className="max-w-3xl rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
              <h3 className="text-base font-semibold text-slate-900 mb-1.5">
                À ne pas confondre : détection et reconnaissance
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                La <strong>détection faciale</strong> repère simplement la présence d&apos;un visage
                dans une image (par exemple pour faire la mise au point d&apos;un appareil photo). La{' '}
                <strong>reconnaissance faciale</strong> va plus loin : elle cherche à savoir{' '}
                <em>qui</em> est cette personne.
              </p>
            </div>
          </section>

          {/* 02. Comment ça marche (3 étapes illustrées) */}
          <section
            id="fonctionnement"
            className="scroll-mt-20 pt-10 border-t border-slate-200 space-y-6"
          >
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-medium text-blue-700">02 · Fonctionnement</p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Comment ça marche en 3 étapes ?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Derrière une action qui semble instantanée, le logiciel suit un enchaînement précis
                de trois opérations mathématiques.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <Step1DetectionSvg />
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-slate-900">
                    1. Détection du visage
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    L&apos;algorithme repère d&apos;abord où se trouve le visage dans l&apos;image et
                    l&apos;isole de l&apos;arrière-plan, même si la lumière varie ou si la tête est
                    légèrement tournée.
                  </p>
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <Step2KeypointsSvg />
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-slate-900">
                    2. Analyse des points clés
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Le système mesure des repères précis (écartement des yeux, forme du nez,
                    commissures des lèvres, contour de la mâchoire) et les convertit en suite de
                    nombres appelée gabarit biométrique.
                  </p>
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <Step3DatabaseSvg />
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-slate-900">
                    3. Comparaison avec une base de données
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Ce gabarit numérique est comparé soit à un seul profil enregistré
                    (authentification sur téléphone), soit à une base entière (identification), pour
                    calculer un score de ressemblance.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* 03. Les utilisations */}
          <section
            id="utilisations"
            className="scroll-mt-20 pt-10 border-t border-slate-200 space-y-6"
          >
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-medium text-blue-700">03 · Applications</p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Les principales utilisations
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Déverrouillage de téléphone
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Sur les smartphones récents, des capteurs infrarouges projettent une carte 3D du
                  visage pour ouvrir l&apos;appareil ou valider un achat sans saisir de code. Le
                  modèle reste stocké dans une puce sécurisée du téléphone.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Sécurité et contrôle aux frontières
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Dans les aéroports équipés de sas automatiques (comme PARAFE en France), une
                  caméra compare en direct le visage du voyageur à la photo contenue dans la puce de
                  son passeport biométrique.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <KeyRound className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Contrôle d&apos;accès</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Certains sites sensibles, laboratoires ou bureaux remplacent le badge magnétique
                  par une borne faciale à l&apos;entrée afin de vérifier l&apos;identité des
                  personnes autorisées.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Store className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Marketing et commerce</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Certains commerces ou écrans interactifs utilisent l&apos;analyse faciale pour
                  estimer la fréquentation, adapter l&apos;affichage ou proposer un paiement par
                  visage — des pratiques strictement encadrées en Europe.
                </p>
              </article>
            </div>
          </section>

          {/* 04. Les avantages */}
          <section
            id="avantages"
            className="scroll-mt-20 pt-10 border-t border-slate-200 space-y-6"
          >
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-medium text-blue-700">04 · Points positifs</p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Les avantages de la reconnaissance faciale
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <article className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                  <Timer className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Rapidité</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  La vérification s&apos;effectue en moins d&apos;une seconde, ce qui évite les files
                  d&apos;attente aux portiques ou la saisie répétée d&apos;identifiants.
                </p>
              </article>

              <article className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Praticité</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Aucun badge à sortir, aucun mot de passe à retenir et aucun contact physique :
                  pratique lorsque l&apos;on a les mains prises ou pour l&apos;hygiène.
                </p>
              </article>

              <article className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                  <UserCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Sécurité</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Associée à une détection de « vivacité » (qui vérifie qu&apos;il s&apos;agit bien
                  d&apos;un visage réel en mouvement et non d&apos;une photo), elle limite le prêt ou
                  le vol de code d&apos;accès.
                </p>
              </article>
            </div>
          </section>

          {/* 05. Les risques et limites */}
          <section
            id="risques"
            className="scroll-mt-20 pt-10 border-t border-slate-200 space-y-6"
          >
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-medium text-blue-700">05 · Limites et vigilance</p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Les risques et limites à connaître
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-blue-800 flex items-center justify-center">
                  <EyeOff className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Vie privée</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Contrairement à un mot de passe que l&apos;on peut changer après un piratage, on
                  ne peut pas changer de visage. Si une base de données biométriques fuit,
                  l&apos;atteinte à la vie privée est irréversible.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-blue-800 flex items-center justify-center">
                  <Scale className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">RGPD et cadre légal</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  En Europe, le RGPD classe les données biométriques comme données sensibles : leur
                  collecte exige un consentement clair ou un motif légal précis. Le règlement
                  européen sur l&apos;IA (AI Act) interdit également la reconnaissance faciale de
                  masse dans l&apos;espace public, sauf exceptions très encadrées.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-blue-800 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Erreurs et biais</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Aucun algorithme n&apos;est infaillible : faible éclairage, angle ou changement
                  d&apos;apparence peuvent provoquer des erreurs. Des tests indépendants ont aussi
                  montré des taux d&apos;erreur plus élevés selon l&apos;âge, le sexe ou la couleur
                  de peau lorsque les données d&apos;entraînement sont déséquilibrées.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-blue-800 flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Surveillance</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Reliée en continu à des caméras dans la rue ou les gares, la reconnaissance
                  faciale permettrait de suivre les déplacements de chacun à son insu, réduisant
                  l&apos;anonymat et la liberté d&apos;aller et venir.
                </p>
              </article>
            </div>
          </section>

          {/* 06. Conclusion */}
          <section
            id="conclusion"
            className="scroll-mt-20 pt-10 border-t border-slate-200 space-y-4"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-blue-700">06 · Conclusion</p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Un avis nuancé : utile quand elle reste maîtrisée
              </h2>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 sm:p-8 max-w-4xl space-y-3 text-base text-slate-700 leading-relaxed">
              <p>
                La reconnaissance faciale n&apos;est ni une solution miracle, ni une menace
                automatique : son impact dépend entièrement de la manière dont elle est utilisée et
                encadrée.
              </p>
              <p>
                Lorsqu&apos;elle sert à déverrouiller un téléphone personnel en gardant toutes les
                données sur l&apos;appareil, elle apporte un vrai confort et renforce la sécurité. En
                revanche, son déploiement dans les lieux publics ou commerciaux doit rester
                exceptionnel, transparent et soumis au consentement des citoyens afin de préserver
                nos droits fondamentaux.
              </p>
            </div>
          </section>

          {/* 07. Sources */}
          <section
            id="sources"
            className="scroll-mt-20 pt-10 border-t border-slate-200 space-y-4"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-blue-700">07 · Sources et références</p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Sources
              </h2>
            </div>

            <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <li className="px-5 py-4 text-sm sm:text-base text-slate-700">
                <strong className="text-slate-900">CNIL</strong> —{' '}
                <em>Reconnaissance faciale : pour un débat à la hauteur des enjeux</em> ·{' '}
                <a
                  href="https://www.cnil.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  cnil.fr
                </a>
              </li>
              <li className="px-5 py-4 text-sm sm:text-base text-slate-700">
                <strong className="text-slate-900">Union européenne (RGPD)</strong> —{' '}
                <em>
                  Règlement général sur la protection des données, Article 9 : Traitement des
                  données biométriques
                </em>{' '}
                ·{' '}
                <a
                  href="https://eur-lex.europa.eu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  eur-lex.europa.eu
                </a>
              </li>
              <li className="px-5 py-4 text-sm sm:text-base text-slate-700">
                <strong className="text-slate-900">Parlement européen</strong> —{' '}
                <em>
                  Règlement sur l&apos;intelligence artificielle (AI Act) : encadrement et
                  interdiction de la surveillance biométrique de masse
                </em>
              </li>
              <li className="px-5 py-4 text-sm sm:text-base text-slate-700">
                <strong className="text-slate-900">
                  NIST (National Institute of Standards and Technology)
                </strong>{' '}
                —{' '}
                <em>
                  Face Recognition Vendor Test (FRVT) : étude sur la précision et les biais
                  démographiques des algorithmes
                </em>
              </li>
              <li className="px-5 py-4 text-sm sm:text-base text-slate-700">
                <strong className="text-slate-900">Défenseur des droits</strong> —{' '}
                <em>Technologies biométriques et protection des libertés fondamentales</em>
              </li>
            </ul>
          </section>

          {/* 08. JavaScript QR Code Card */}
          <ArticleQrCard />

          {/* Single-File HTML/CSS/JS Export Bar */}
          <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-900">
                  Exporter cet article en un seul fichier HTML/CSS/JS
                </h2>
                <p className="text-sm text-slate-600">
                  Téléchargez ou copiez le fichier <code className="font-mono">index.html</code>{' '}
                  autonome prêt à être déposé directement sur GitHub Pages.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedHtml ? (
                    <>
                      <Check className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                      <span>Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copier le code</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Télécharger index.html</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowCode((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{showCode ? 'Masquer' : 'Voir le code'}</span>
                </button>
              </div>
            </div>

            {showCode && (
              <div className="rounded-xl border border-slate-200 bg-slate-950 text-slate-100 p-4 overflow-x-auto max-h-[420px]">
                <pre className="font-mono text-xs leading-relaxed">
                  <code>{STANDALONE_ARTICLE_HTML}</code>
                </pre>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold text-slate-900">VisioLocale</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-700">Manel, Rayan Amir</span>
            <span aria-hidden="true">·</span>
            <span>Dossier sur la reconnaissance faciale</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="#sommaire"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('sommaire');
              }}
              className="hover:text-blue-700 transition-colors"
            >
              Sommaire
            </a>
            <a
              href="#sources"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('sources');
              }}
              className="hover:text-blue-700 transition-colors"
            >
              Sources
            </a>
            <a
              href="#qr-code"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('qr-code');
              }}
              className="hover:text-blue-700 transition-colors"
            >
              QR code
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
