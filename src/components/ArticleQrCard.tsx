import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode, RotateCcw } from 'lucide-react';

function getArticlePageUrl(): string {
  if (typeof window === 'undefined') return '';
  return `${window.location.origin}${window.location.pathname}`;
}

export default function ArticleQrCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [defaultUrl] = useState<string>(() => getArticlePageUrl());
  const [pageUrl, setPageUrl] = useState<string>(() => getArticlePageUrl());
  const [copied, setCopied] = useState(false);
  const [qrError, setQrError] = useState<string | null>(null);

  const trimmedUrl = pageUrl.trim();
  const isModified = trimmedUrl !== defaultUrl;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!trimmedUrl) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      setQrError('Saisissez une adresse URL valide.');
      return;
    }

    let cancelled = false;
    setQrError(null);

    QRCode.toCanvas(
      canvas,
      trimmedUrl,
      {
        width: 208,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#1E3A8A',
          light: '#FFFFFF',
        },
      },
      (err) => {
        if (cancelled) return;
        if (err) {
          setQrError('Impossible de générer le QR code.');
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [trimmedUrl]);

  const handleCopy = async () => {
    if (!trimmedUrl) return;
    try {
      await navigator.clipboard.writeText(trimmedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = trimmedUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = async () => {
    if (!trimmedUrl) return;
    try {
      const dataUrl = await QRCode.toDataURL(trimmedUrl, {
        width: 640,
        margin: 3,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#1E3A8A',
          light: '#FFFFFF',
        },
      });
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'qr-code-article-reconnaissance-faciale.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setQrError('Le téléchargement a échoué.');
    }
  };

  return (
    <section id="qr-code" className="scroll-mt-20">
      <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-blue-700">
                Partage mobile · Généré en JavaScript
              </p>
              <h2
                className="font-display text-2xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Accès rapide sur smartphone
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Ce QR code pointe directement vers l&apos;adresse de cette page. Vous pouvez le
                scanner avec l&apos;appareil photo d&apos;un téléphone ou le télécharger pour
                l&apos;intégrer à un support de présentation.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="article-qr-url" className="block text-xs font-semibold text-slate-700">
                Adresse de la page
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="article-qr-url"
                  type="url"
                  value={pageUrl}
                  onChange={(e) => setPageUrl(e.target.value)}
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-mono text-slate-800 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700"
                />
                {isModified && (
                  <button
                    type="button"
                    onClick={() => setPageUrl(defaultUrl)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>URL de la page</span>
                  </button>
                )}
              </div>
              {qrError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {qrError}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownload}
                disabled={!trimmedUrl || Boolean(qrError)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Télécharger le QR code</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!trimmedUrl}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                    <span>Lien copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copier le lien</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-center justify-center">
            <div className="p-5 rounded-2xl border border-blue-200 bg-white flex flex-col items-center shadow-sm">
              {qrError ? (
                <div className="w-[208px] h-[208px] flex flex-col items-center justify-center bg-slate-50 rounded-xl text-slate-400">
                  <QrCode className="w-10 h-10 mb-2" aria-hidden="true" />
                  <span className="text-xs">QR code indisponible</span>
                </div>
              ) : (
                <canvas
                  ref={canvasRef}
                  width={208}
                  height={208}
                  aria-label="QR code pour accéder à l'article sur la reconnaissance faciale"
                  className="block rounded-lg"
                />
              )}
              <p className="mt-3 text-sm font-semibold text-blue-900 text-center">
                Scanne pour lire l&apos;article
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
