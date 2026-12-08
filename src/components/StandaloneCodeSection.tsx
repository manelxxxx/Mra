import { useState } from 'react';
import { Check, Code2, Copy, Download, ChevronDown, ChevronUp } from 'lucide-react';
import { STANDALONE_HTML_MODULE } from '../utils/standaloneHtmlTemplate';

export default function StandaloneCodeSection() {
  const [copied, setCopied] = useState(false);
  const [isCodeVisible, setIsCodeVisible] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(STANDALONE_HTML_MODULE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = STANDALONE_HTML_MODULE;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([STANDALONE_HTML_MODULE], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'module-detection-faciale.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="code-html" className="py-16 sm:py-20 border-t border-slate-200 bg-slate-50/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-blue-700">
              Intégration autonome · HTML, CSS et JavaScript réunis
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Exporter le module en un seul fichier HTML
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Vous souhaitez intégrer ce module sur un mini-site statique existant ? Récupérez la
              version autonome contenant le HTML, le CSS bleu et blanc et le script MediaPipe dans
              un unique fichier.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                  <span>Code copié</span>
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
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Télécharger (.html)</span>
            </button>
          </div>
        </div>

        <div className="mt-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setIsCodeVisible((prev) => !prev)}
            aria-expanded={isCodeVisible}
            className="w-full flex items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-800">
              <Code2 className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              <span>module-detection-faciale.html</span>
              <span className="text-xs font-normal text-slate-500">
                · Fichier unique prêt à l&apos;emploi
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 whitespace-nowrap shrink-0">
              <span>{isCodeVisible ? 'Masquer le code' : 'Afficher le code'}</span>
              {isCodeVisible ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </span>
          </button>

          {isCodeVisible && (
            <div className="border-t border-slate-200 bg-slate-950 text-slate-100 p-4 sm:p-5 overflow-x-auto max-h-[460px]">
              <pre className="font-mono text-xs leading-relaxed">
                <code>{STANDALONE_HTML_MODULE}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
