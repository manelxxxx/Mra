export const STANDALONE_ARTICLE_HTML = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>La reconnaissance faciale : comment ça marche ?</title>
  <style>
    :root {
      --blue-900: #1e3a8a;
      --blue-700: #1d4ed8;
      --blue-600: #2563eb;
      --blue-200: #bfdbfe;
      --blue-100: #dbeafe;
      --blue-50: #eff6ff;
      --slate-900: #0f172a;
      --slate-700: #334155;
      --slate-600: #475569;
      --slate-500: #64748b;
      --slate-200: #e2e8f0;
      --slate-50: #f8fafc;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    body {
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: #ffffff;
      color: var(--slate-900);
      line-height: 1.65;
    }

    a { color: inherit; text-decoration: none; }

    .container {
      max-width: 980px;
      margin: 0 auto;
      padding: 0 1.25rem;
    }

    header.topbar {
      border-bottom: 1px solid var(--slate-200);
      background: #ffffff;
    }

    .topbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      height: 64px;
    }

    .brand {
      font-weight: 800;
      font-size: 1.1rem;
      color: var(--blue-700);
      white-space: nowrap;
    }

    .topnav {
      display: none;
      gap: 1.5rem;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--slate-600);
    }

    .topnav a:hover { color: var(--blue-700); text-decoration: underline; text-underline-offset: 4px; }

    .top-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 40px;
      padding: 0.5rem 1rem;
      border-radius: 12px;
      background: var(--blue-700);
      color: #ffffff;
      font-size: 0.875rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .top-cta:hover { background: var(--blue-900); }

    @media (min-width: 768px) {
      .topnav { display: flex; }
    }

    .hero {
      padding: 3rem 0 2.5rem;
      background: linear-gradient(180deg, rgba(239,246,255,0.65) 0%, #ffffff 100%);
      border-bottom: 1px solid var(--slate-200);
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
      align-items: center;
    }

    @media (min-width: 860px) {
      .hero-grid { grid-template-columns: 1.15fr 0.85fr; }
    }

    .kicker {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--blue-700);
      margin-bottom: 0.75rem;
    }

    h1 {
      font-size: clamp(2rem, 4vw, 3rem);
      line-height: 1.14;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--slate-900);
      text-wrap: balance;
    }

    .hook {
      margin-top: 1rem;
      font-size: 1.08rem;
      color: var(--slate-600);
      max-width: 60ch;
    }

    .toc-card {
      margin: 2.25rem 0;
      padding: 1.5rem;
      background: var(--blue-50);
      border: 1px solid var(--blue-200);
      border-radius: 16px;
    }

    .toc-title {
      font-size: 1rem;
      font-weight: 700;
      color: var(--slate-900);
      margin-bottom: 1rem;
    }

    .toc-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 0.65rem;
    }

    .toc-link {
      display: flex;
      align-items: center;
      min-height: 44px;
      padding: 0.55rem 0.9rem;
      background: #ffffff;
      border: 1px solid var(--blue-200);
      border-radius: 12px;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--slate-800);
      transition: border-color 0.15s ease, color 0.15s ease;
    }

    .toc-link:hover { border-color: var(--blue-700); color: var(--blue-700); }

    section.article-section {
      padding: 2.75rem 0;
      border-top: 1px solid var(--slate-200);
      scroll-margin-top: 24px;
    }

    .section-kicker {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--blue-700);
      margin-bottom: 0.4rem;
    }

    h2 {
      font-size: clamp(1.5rem, 2.5vw, 2rem);
      font-weight: 700;
      letter-spacing: -0.015em;
      color: var(--slate-900);
      margin-bottom: 1rem;
      text-wrap: balance;
    }

    .prose {
      max-width: 68ch;
      color: var(--slate-700);
      font-size: 1.02rem;
    }

    .prose + .prose { margin-top: 1rem; }

    .callout-card {
      margin-top: 1.5rem;
      padding: 1.25rem 1.4rem;
      background: var(--slate-50);
      border: 1px solid var(--slate-200);
      border-radius: 16px;
      max-width: 68ch;
    }

    .grid-3 {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.25rem;
      margin-top: 1.5rem;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.25rem;
      margin-top: 1.5rem;
    }

    @media (min-width: 720px) {
      .grid-2 { grid-template-columns: repeat(2, 1fr); }
      .grid-3 { grid-template-columns: repeat(3, 1fr); }
    }

    .card {
      padding: 1.4rem;
      background: #ffffff;
      border: 1px solid var(--slate-200);
      border-radius: 16px;
    }

    .card-blue {
      padding: 1.4rem;
      background: var(--blue-50);
      border: 1px solid var(--blue-200);
      border-radius: 16px;
    }

    .card h3, .card-blue h3 {
      font-size: 1.08rem;
      font-weight: 700;
      color: var(--slate-900);
      margin-bottom: 0.5rem;
    }

    .card p, .card-blue p {
      font-size: 0.95rem;
      color: var(--slate-600);
    }

    .step-svg { margin-bottom: 1rem; }

    .sources-list {
      list-style: none;
      border: 1px solid var(--slate-200);
      border-radius: 16px;
      overflow: hidden;
      margin-top: 1.25rem;
    }

    .sources-list li {
      padding: 1rem 1.25rem;
      border-bottom: 1px solid var(--slate-200);
      font-size: 0.95rem;
      color: var(--slate-700);
    }

    .sources-list li:last-child { border-bottom: none; }
    .sources-list strong { color: var(--slate-900); }
    .sources-list a { color: var(--blue-700); text-decoration: underline; }

    .qr-section {
      margin: 2.5rem 0 3.5rem;
      padding: 1.75rem;
      background: var(--blue-50);
      border: 1px solid var(--blue-200);
      border-radius: 20px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.75rem;
      align-items: center;
    }

    @media (min-width: 720px) {
      .qr-section { grid-template-columns: 1.3fr 0.7fr; }
    }

    .qr-box {
      background: #ffffff;
      border: 1px solid var(--blue-200);
      border-radius: 16px;
      padding: 1.25rem;
      text-align: center;
      justify-self: center;
    }

    .qr-caption {
      margin-top: 0.75rem;
      font-size: 0.92rem;
      font-weight: 700;
      color: var(--blue-900);
    }

    footer {
      border-top: 1px solid var(--slate-200);
      padding: 2rem 0;
      font-size: 0.88rem;
      color: var(--slate-500);
    }

    .footer-inner {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 1rem;
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="container topbar-inner">
      <a href="#top" class="brand">VisioLocale</a>
      <nav class="topnav" aria-label="Navigation principale">
        <a href="#sommaire">Sommaire</a>
        <a href="#fonctionnement">Comment ça marche</a>
        <a href="#utilisations">Utilisations</a>
        <a href="#risques">Risques</a>
        <a href="#sources">Sources</a>
      </nav>
      <a href="#qr-code" class="top-cta">QR code</a>
    </div>
  </header>

  <main id="top">
    <div class="hero">
      <div class="container hero-grid">
        <div>
          <p class="kicker">Dossier explicatif · Par Manel, Rayan Amir · Lecture : 5 min</p>
          <h1>La reconnaissance faciale : comment ça marche ?</h1>
          <p class="hook">
            De votre smartphone aux contrôles d'aéroport, la reconnaissance faciale analyse nos traits en quelques millisecondes. Découvrez son principe technique, ses usages concrets et les questions qu'elle soulève pour la vie privée.
          </p>
        </div>
        <div>
          <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration d'un visage analysé par des points clés">
            <rect x="16" y="16" width="388" height="268" rx="20" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5" />
            <path d="M16 90H404M16 150H404M16 210H404" stroke="#DBEAFE" stroke-width="1" />
            <path d="M110 16V284M210 16V284M310 16V284" stroke="#DBEAFE" stroke-width="1" />
            <path d="M112 72V48H136M308 72V48H284M112 228V252H136M308 228V252H284" stroke="#1D4ED8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M210 66C168 66 142 98 142 142C142 192 170 232 210 232C250 232 278 192 278 142C278 98 252 66 210 66Z" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5" />
            <path d="M178 134L242 134L210 168L178 134ZM178 134L160 156L184 196L210 202L236 196L260 156L242 134M184 196L210 168L236 196M210 100L178 134M210 100L242 134M210 100V168" stroke="#93C5FD" stroke-width="1.5" stroke-linejoin="round" />
            <circle cx="178" cy="134" r="4.5" fill="#1D4ED8" />
            <circle cx="242" cy="134" r="4.5" fill="#1D4ED8" />
            <circle cx="210" cy="168" r="4.5" fill="#2563EB" />
            <circle cx="184" cy="196" r="4" fill="#1D4ED8" />
            <circle cx="236" cy="196" r="4" fill="#1D4ED8" />
          </svg>
        </div>
      </div>
    </div>

    <div class="container">
      <nav id="sommaire" class="toc-card" aria-label="Sommaire de l'article">
        <p class="toc-title">Sommaire de l'article</p>
        <div class="toc-grid">
          <a class="toc-link" href="#introduction">01. Introduction</a>
          <a class="toc-link" href="#fonctionnement">02. Comment ça marche</a>
          <a class="toc-link" href="#utilisations">03. Les utilisations</a>
          <a class="toc-link" href="#avantages">04. Les avantages</a>
          <a class="toc-link" href="#risques">05. Risques et limites</a>
          <a class="toc-link" href="#conclusion">06. Conclusion</a>
          <a class="toc-link" href="#sources">07. Sources</a>
          <a class="toc-link" href="#qr-code">08. QR code de l'article</a>
        </div>
      </nav>

      <section id="introduction" class="article-section">
        <p class="section-kicker">01 · Définition</p>
        <h2>Qu'est-ce que la reconnaissance faciale ?</h2>
        <p class="prose">
          La reconnaissance faciale est une technologie biométrique qui permet à un programme informatique d'identifier une personne ou de vérifier son identité à partir d'une image ou d'une vidéo de son visage. Tout comme les empreintes digitales, la géométrie du visage présente des caractéristiques propres à chaque individu.
        </p>
        <div class="callout-card">
          <h3>À ne pas confondre : détection vs reconnaissance</h3>
          <p>
            La <strong>détection faciale</strong> consiste simplement à repérer qu'un visage est présent dans une image (par exemple pour faire la mise au point d'un appareil photo). La <strong>reconnaissance faciale</strong> va plus loin : elle cherche à savoir <em>à qui</em> appartient ce visage.
          </p>
        </div>
      </section>

      <section id="fonctionnement" class="article-section">
        <p class="section-kicker">02 · Mécanisme technique</p>
        <h2>Comment ça marche en 3 étapes ?</h2>
        <div class="grid-3">
          <article class="card">
            <div class="step-svg">
              <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="150" rx="12" fill="#EFF6FF"/><rect x="22" y="18" width="196" height="114" rx="10" fill="#FFF" stroke="#BFDBFE" stroke-width="1.5"/><circle cx="120" cy="68" r="26" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/><rect x="86" y="34" width="68" height="68" rx="8" stroke="#1D4ED8" stroke-width="2.5" stroke-dasharray="4 3"/></svg>
            </div>
            <h3>1. Détection du visage</h3>
            <p>L'algorithme localise d'abord le visage dans l'image, même si la personne porte des lunettes, sourit ou tourne légèrement la tête.</p>
          </article>
          <article class="card">
            <div class="step-svg">
              <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="150" rx="12" fill="#EFF6FF"/><rect x="22" y="18" width="196" height="114" rx="10" fill="#FFF" stroke="#BFDBFE" stroke-width="1.5"/><path d="M104 68H136L120 84L104 68ZM104 68L108 98H132L136 68" stroke="#3B82F6" stroke-width="1.5"/><circle cx="104" cy="68" r="4" fill="#1D4ED8"/><circle cx="136" cy="68" r="4" fill="#1D4ED8"/><circle cx="120" cy="84" r="4" fill="#2563EB"/></svg>
            </div>
            <h3>2. Analyse des points clés</h3>
            <p>Le logiciel mesure des repères précis (écartement des yeux, arête du nez, contour des lèvres et de la mâchoire) et les convertit en suite de nombres appelée « gabarit ».</p>
          </article>
          <article class="card">
            <div class="step-svg">
              <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="150" rx="12" fill="#EFF6FF"/><rect x="22" y="18" width="196" height="114" rx="10" fill="#FFF" stroke="#BFDBFE" stroke-width="1.5"/><rect x="38" y="44" width="54" height="62" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/><path d="M98 75H136" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="3 3"/><rect x="144" y="65" width="58" height="20" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/></svg>
            </div>
            <h3>3. Comparaison avec une base de données</h3>
            <p>Cette signature mathématique est comparée à un modèle unique (authentification) ou à toute une base de données (identification) pour calculer un score de ressemblance.</p>
          </article>
        </div>
      </section>

      <section id="utilisations" class="article-section">
        <p class="section-kicker">03 · Applications concrètes</p>
        <h2>Les utilisations au quotidien</h2>
        <div class="grid-2">
          <article class="card">
            <h3>Déverrouillage de téléphone</h3>
            <p>Les smartphones récents utilisent une caméra infrarouge et des capteurs 3D pour vérifier que vous êtes bien le propriétaire avant d'ouvrir l'écran ou de valider un paiement.</p>
          </article>
          <article class="card">
            <h3>Sécurité et contrôles aux frontières</h3>
            <p>Dans les aéroports équipés de sas automatisés (comme PARAFE en France), la caméra compare le visage du voyageur à la photo stockée dans la puce de son passeport biométrique.</p>
          </article>
          <article class="card">
            <h3>Contrôle d'accès</h3>
            <p>Certaines entreprises, salles informatiques ou résidences sécurisées remplacent le badge physique par une vérification faciale à l'entrée.</p>
          </article>
          <article class="card">
            <h3>Marketing et commerce</h3>
            <p>Des enseignes testent l'analyse anonyme du passage en magasin (estimation d'affluence ou caisses automatiques), un domaine très encadré par la loi en Europe.</p>
          </article>
        </div>
      </section>

      <section id="avantages" class="article-section">
        <p class="section-kicker">04 · Points forts</p>
        <h2>Les avantages de cette technologie</h2>
        <div class="grid-3">
          <article class="card-blue">
            <h3>Rapidité</h3>
            <p>La vérification prend moins d'une seconde, ce qui fluidifie le passage dans les zones très fréquentées ou l'accès à un appareil personnel.</p>
          </article>
          <article class="card-blue">
            <h3>Praticité</h3>
            <p>Inutile de retenir un mot de passe complexe ou de chercher un badge dans son sac : le processus fonctionne sans contact et les mains libres.</p>
          </article>
          <article class="card-blue">
            <h3>Sécurité renforcée</h3>
            <p>Couplée à une détection de « vivacité » (qui vérifie que ce n'est pas une simple photo ou vidéo), elle réduit les risques d'usurpation par vol de code.</p>
          </article>
        </div>
      </section>

      <section id="risques" class="article-section">
        <p class="section-kicker">05 · Enjeux éthiques et techniques</p>
        <h2>Les risques et limites</h2>
        <div class="grid-2">
          <article class="card">
            <h3>Vie privée</h3>
            <p>Contrairement à un mot de passe que l'on peut changer s'il est piraté, on ne peut pas modifier son visage : une fuite de données biométriques est définitive.</p>
          </article>
          <article class="card">
            <h3>RGPD et encadrement européen</h3>
            <p>En Europe, le RGPD classe les données biométriques comme sensibles (article 9) : leur utilisation exige un consentement explicite ou un motif légal strict. Le règlement AI Act interdit en principe la surveillance biométrique de masse en temps réel dans l'espace public.</p>
          </article>
          <article class="card">
            <h3>Erreurs et biais</h3>
            <p>Aucun système n'est fiable à 100 %. Des études du NIST ont montré que certains algorithmes commettent davantage d'erreurs selon l'âge, le sexe ou la carnation si les données d'entraînement manquent de diversité.</p>
          </article>
          <article class="card">
            <h3>Surveillance généralisée</h3>
            <p>Connectée à des caméras de rue sans contrôle démocratique, la reconnaissance faciale permettrait de suivre les déplacements de chacun en permanence, menaçant l'anonymat dans l'espace public.</p>
          </article>
        </div>
      </section>

      <section id="conclusion" class="article-section">
        <p class="section-kicker">06 · Bilan</p>
        <h2>Conclusion : un outil utile s'il reste encadré</h2>
        <div class="card-blue">
          <p class="prose">
            La reconnaissance faciale n'est ni bonne ni mauvaise par nature : tout dépend de son usage et des garanties qui l'entourent. Lorsqu'elle sert à déverrouiller un téléphone en gardant les données localement sur l'appareil, elle offre un réel confort de sécurité. En revanche, son déploiement dans l'espace public ou à des fins commerciales exige des règles strictes, le consentement des personnes et une transparence totale pour protéger nos libertés.
          </p>
        </div>
      </section>

      <section id="sources" class="article-section">
        <p class="section-kicker">07 · Références</p>
        <h2>Sources</h2>
        <ul class="sources-list">
          <li><strong>CNIL</strong> — <em>Reconnaissance faciale : pour un débat à la hauteur des enjeux</em> (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>)</li>
          <li><strong>Union européenne (RGPD)</strong> — <em>Règlement général sur la protection des données, Article 9 : Traitement des données biométriques</em> (<a href="https://eur-lex.europa.eu" target="_blank" rel="noopener noreferrer">eur-lex.europa.eu</a>)</li>
          <li><strong>Parlement européen</strong> — <em>Législation sur l'intelligence artificielle (AI Act) : interdiction de l'identification biométrique à distance en temps réel</em></li>
          <li><strong>NIST (National Institute of Standards and Technology)</strong> — <em>Face Recognition Vendor Test (FRVT) : évaluation des taux d'erreur et biais démographiques</em></li>
        </ul>
      </section>

      <section id="qr-code" class="qr-section" aria-label="Partage par QR code">
        <div>
          <p class="section-kicker">08 · Accès mobile</p>
          <h2>Lire cet article sur téléphone</h2>
          <p class="prose">Ce QR code est généré directement en JavaScript à partir de l'adresse de cette page. Flashez-le avec la caméra de votre smartphone pour ouvrir l'article instantanément.</p>
          <p id="currentUrlText" style="margin-top:0.75rem;font-family:monospace;font-size:0.82rem;color:#475569;word-break:break-all;"></p>
        </div>
        <div class="qr-box">
          <canvas id="articleQrCanvas" width="200" height="200"></canvas>
          <p class="qr-caption">Scanne pour lire l'article</p>
        </div>
      </section>
    </div>
  </main>

  <footer>
    <div class="container footer-inner">
      <span>VisioLocale · Rédigé par Manel, Rayan Amir</span>
      <a href="#top">Haut de page</a>
    </div>
  </footer>

  <script type="module">
    import QRCode from "https://cdn.jsdelivr.net/npm/qrcode@1.5.4/+esm";

    const pageUrl = window.location.href.split("#")[0];
    document.getElementById("currentUrlText").textContent = pageUrl;

    const canvas = document.getElementById("articleQrCanvas");
    QRCode.toCanvas(canvas, pageUrl, {
      width: 200,
      margin: 2,
      color: { dark: "#1E3A8A", light: "#FFFFFF" }
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  </script>
</body>
</html>
`;
