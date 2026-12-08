export function HeroFacialSvg() {
  return (
    <svg
      viewBox="0 0 420 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration vectorielle d'un visage analysé par des points de repère géométriques"
      className="w-full h-auto max-w-[380px] mx-auto"
    >
      {/* Clean subtle grid backdrop */}
      <rect x="16" y="16" width="388" height="268" rx="20" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
      <path d="M16 90H404M16 150H404M16 210H404" stroke="#DBEAFE" strokeWidth="1" />
      <path d="M110 16V284M210 16V284M310 16V284" stroke="#DBEAFE" strokeWidth="1" />

      {/* Outer scanner corner brackets */}
      <path d="M112 72V48H136" stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M308 72V48H284" stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M112 228V252H136" stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M308 228V252H284" stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Face silhouette */}
      <path
        d="M210 66C168 66 142 98 142 142C142 192 170 232 210 232C250 232 278 192 278 142C278 98 252 66 210 66Z"
        fill="#FFFFFF"
        stroke="#2563EB"
        strokeWidth="2.5"
      />

      {/* Geometric triangulation lines */}
      <path
        d="M178 134L242 134L210 168L178 134ZM178 134L160 156L184 196L210 202L236 196L260 156L242 134M184 196L210 168L236 196M210 100L178 134M210 100L242 134M210 100V168"
        stroke="#93C5FD"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Eyes & mouth minimal curves */}
      <path d="M168 134C174 129 182 129 188 134" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M232 134C238 129 246 129 252 134" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M192 192C202 199 218 199 228 192" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />

      {/* Keypoint nodes */}
      <circle cx="210" cy="100" r="4" fill="#1D4ED8" />
      <circle cx="178" cy="134" r="4.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="242" cy="134" r="4.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="210" cy="168" r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="184" cy="196" r="4" fill="#1D4ED8" />
      <circle cx="236" cy="196" r="4" fill="#1D4ED8" />
      <circle cx="210" cy="202" r="3.5" fill="#3B82F6" />

      {/* Horizontal scan line */}
      <line x1="120" y1="150" x2="300" y2="150" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="5 4" />

      {/* Vector signature pill at bottom right inside frame */}
      <rect x="292" y="218" width="96" height="44" rx="8" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
      <rect x="304" y="230" width="44" height="5" rx="2.5" fill="#1D4ED8" />
      <rect x="304" y="241" width="70" height="4" rx="2" fill="#93C5FD" />
      <rect x="304" y="250" width="54" height="4" rx="2" fill="#BFDBFE" />
    </svg>
  );
}

export function Step1DetectionSvg() {
  return (
    <svg
      viewBox="0 0 240 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Étape 1 : Détection et cadrage du visage dans une image"
      className="w-full h-auto"
    >
      <rect width="240" height="150" rx="12" fill="#EFF6FF" />
      {/* Camera scene frame */}
      <rect x="22" y="18" width="196" height="114" rx="10" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
      {/* Stylized person shoulders & head */}
      <path d="M84 132C86 112 100 102 120 102C140 102 154 112 156 132" fill="#DBEAFE" />
      <circle cx="120" cy="68" r="26" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
      {/* Detection bounding box */}
      <rect x="86" y="34" width="68" height="68" rx="8" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M86 48V34H100M140 34H154V48M86 88V102H100M140 102H154V88" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Step2KeypointsSvg() {
  return (
    <svg
      viewBox="0 0 240 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Étape 2 : Extraction des points clés géométriques du visage"
      className="w-full h-auto"
    >
      <rect width="240" height="150" rx="12" fill="#EFF6FF" />
      <rect x="22" y="18" width="196" height="114" rx="10" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
      {/* Face outline */}
      <path
        d="M120 36C99 36 86 52 86 74C86 98 100 116 120 116C140 116 154 98 154 74C154 52 141 36 120 36Z"
        fill="#F8FAFC"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />
      {/* Mesh lines */}
      <path
        d="M104 68H136L120 84L104 68ZM104 68L108 98H132L136 68M120 52L104 68M120 52L136 68M120 52V84"
        stroke="#3B82F6"
        strokeWidth="1.5"
      />
      {/* Landmark points */}
      <circle cx="120" cy="52" r="3.5" fill="#1D4ED8" />
      <circle cx="104" cy="68" r="3.5" fill="#1D4ED8" />
      <circle cx="136" cy="68" r="3.5" fill="#1D4ED8" />
      <circle cx="120" cy="84" r="3.5" fill="#2563EB" />
      <circle cx="108" cy="98" r="3.5" fill="#1D4ED8" />
      <circle cx="132" cy="98" r="3.5" fill="#1D4ED8" />
    </svg>
  );
}

export function Step3DatabaseSvg() {
  return (
    <svg
      viewBox="0 0 240 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Étape 3 : Comparaison mathématique avec une base de données"
      className="w-full h-auto"
    >
      <rect width="240" height="150" rx="12" fill="#EFF6FF" />
      <rect x="22" y="18" width="196" height="114" rx="10" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
      {/* Left signature card */}
      <rect x="38" y="44" width="54" height="62" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
      <circle cx="65" cy="64" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
      <rect x="49" y="82" width="32" height="4" rx="2" fill="#1D4ED8" />
      <rect x="53" y="91" width="24" height="4" rx="2" fill="#93C5FD" />
      {/* Connecting arrow */}
      <path d="M98 75H136" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
      <path d="M131 69L138 75L131 81" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Right database stack */}
      <rect x="144" y="38" width="58" height="20" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="144" y="65" width="58" height="20" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
      <rect x="144" y="92" width="58" height="20" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <circle cx="190" cy="75" r="5" fill="#1D4ED8" />
      <path d="M187.8 75L189.4 76.6L192.4 73.4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
