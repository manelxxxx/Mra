import FaceDetectionModule from './components/FaceDetectionModule';
import QrCodeSection from './components/QrCodeSection';
import StandaloneCodeSection from './components/StandaloneCodeSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Bar Contract: 1-row, 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-blue-800 whitespace-nowrap shrink-0"
          >
            VisioLocale
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#detecteur"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Détecteur
            </a>
            <a
              href="#qr-code"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              QR Code
            </a>
            <a
              href="#confidentialite"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Confidentialité
            </a>
            <a
              href="#code-html"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Code HTML
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <a
              href="#detecteur"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Tester le module
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero & Focal Detection Viewport */}
        <section className="py-10 sm:py-14 bg-gradient-to-b from-blue-50/50 via-white to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs sm:text-sm font-medium text-blue-700">
                Projet réalisé par Manel, Rayan Amir · Fonctionne uniquement sur votre appareil
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.12]"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Détection faciale en temps réel, sans quitter votre appareil
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Ce mini-site utilise votre caméra pour repérer les visages devant l&apos;écran,
                dessiner un cadre bleu autour de chacun et afficher combien de visages sont
                détectés en direct. Aucune photo ni vidéo n&apos;est enregistrée ou envoyée sur
                Internet.
              </p>
            </div>

            <FaceDetectionModule />
          </div>
        </section>

        {/* Mobile Access via QR Code */}
        <QrCodeSection />

        {/* Privacy & Local Pipeline Architecture */}
        <section id="confidentialite" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-2.5 mb-10 sm:mb-12">
              <p className="text-xs font-medium text-blue-700">
                Simple et respectueux de votre vie privée
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Comment ça marche en 3 étapes ?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              <article className="pt-5 border-t border-blue-200 space-y-2.5">
                <h3 className="text-lg font-semibold text-slate-900">
                  01. Vous donnez votre accord
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Avant d&apos;allumer la caméra, un message vous garantit qu&apos;aucune image
                  n&apos;est sauvegardée ni envoyée. Rien ne démarre tant que vous n&apos;avez pas
                  cliqué sur « Activer la caméra ».
                </p>
              </article>

              <article className="pt-5 border-t border-blue-200 space-y-2.5">
                <h3 className="text-lg font-semibold text-slate-900">
                  02. Votre appareil repère les visages
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Directement dans votre navigateur, un outil d&apos;analyse dessine un cadre bleu
                  autour de chaque visage devant la caméra et met à jour le compteur « X visage(s)
                  détecté(s) » en direct.
                </p>
              </article>

              <article className="pt-5 border-t border-blue-200 space-y-2.5">
                <h3 className="text-lg font-semibold text-slate-900">
                  03. Vous coupez quand vous voulez
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  En cliquant sur « Arrêter la caméra », la webcam s&apos;éteint immédiatement, les
                  cadres disparaissent et le compteur revient à zéro. Rien n&apos;est conservé en
                  mémoire.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Error Handling Matrix */}
        <section id="erreurs" className="py-14 sm:py-16 border-t border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-2.5">
                <p className="text-xs font-medium text-blue-700">Fiabilité navigateur</p>
                <h2
                  className="text-2xl font-bold tracking-tight text-slate-900"
                  style={{ textWrap: 'balance' }}
                >
                  Gestion des cas d&apos;erreur
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Chaque situation matérielle ou de permission affiche un message clair en français
                  avec une action adaptée, sur ordinateur comme sur mobile.
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50/40">
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <span className="text-sm font-semibold text-slate-900">
                    Autorisation refusée
                  </span>
                  <span className="text-sm text-slate-600">
                    Affiche la marche à suivre pour réactiver la webcam et un bouton Réessayer.
                  </span>
                </div>
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <span className="text-sm font-semibold text-slate-900">
                    Aucune caméra détectée
                  </span>
                  <span className="text-sm text-slate-600">
                    Signale l&apos;absence de périphérique vidéo compatible sur l&apos;appareil.
                  </span>
                </div>
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <span className="text-sm font-semibold text-slate-900">
                    Caméra occupée ou HTTPS requis
                  </span>
                  <span className="text-sm text-slate-600">
                    Prévient si une autre application utilise le flux ou si le contexte n&apos;est
                    pas sécurisé.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Single-File HTML/CSS/JS Export */}
        <StandaloneCodeSection />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold text-slate-900">VisioLocale</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-700">Manel, Rayan Amir</span>
            <span aria-hidden="true">·</span>
            <span>Aucune image enregistrée ni envoyée sur un serveur</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#detecteur" className="hover:text-blue-700 transition-colors">
              Détecteur
            </a>
            <a href="#qr-code" className="hover:text-blue-700 transition-colors">
              QR Code
            </a>
            <a href="#confidentialite" className="hover:text-blue-700 transition-colors">
              Confidentialité
            </a>
            <a href="#code-html" className="hover:text-blue-700 transition-colors">
              Code HTML
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
