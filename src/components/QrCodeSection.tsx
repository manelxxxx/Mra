import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode, RotateCcw, Smartphone } from 'lucide-react';

function getDefaultTargetUrl(): string {
  if (typeof window === 'undefined') return '';
  return `${window.location.origin}${window.location.pathname}#detecteur`;
}

export default function QrCodeSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [defaultUrl] = useState<string>(() => getDefaultTargetUrl());
  const [targetUrl, setTargetUrl] = useState<string>(() => getDefaultTargetUrl());
  const [copied, setCopied] = useState(false);
  const [qrError, setQrError] = useState<string | null>(null);

  const trimmedUrl = targetUrl.trim();
  const isModified = trimmedUrl !== defaultUrl;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!trimmedUrl) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      setQrError('Saisissez une adresse URL valide pour générer le QR code.');
      return;
    }

    let cancelled = false;
    setQrError(null);

    QRCode.toCanvas(
      canvas,
      trimmedUrl,
      {
        width: 224,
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
          setQrError('Impossible de générer le QR code pour cette URL.');
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [trimmedUrl]);

  const handleCopyLink = async () => {
    if (!trimmedUrl) return;
    try {
      await navigator.clipboard.writeText(trimmedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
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
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownloadQr = async () => {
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
      link.download = 'qr-code-detection-faciale.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setQrError('Le téléchargement du QR code a échoué.');
    }
  };

  return (
    <section id="qr-code" className="py-14 sm:py-16 border-t border-slate-200 bg-blue-50/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy & URL Controls */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2.5">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                  <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Accès direct sur smartphone et tablette</span>
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                  style={{ textWrap: 'balance' }}
                >
                  Ouvrir le détecteur facial via QR code
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Scannez ce QR code avec l&apos;appareil photo de votre téléphone pour ouvrir
                  immédiatement le module sur mobile. Le QR code est généré localement dans votre
                  navigateur.
                </p>
              </div>

              {/* Editable Target URL */}
              <div className="space-y-2">
                <label
                  htmlFor="qr-target-url"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Lien encodé dans le QR code
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="qr-target-url"
                    type="url"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    placeholder="https://votre-mini-site.fr/#detecteur"
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-mono text-slate-800 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700"
                  />
                  {isModified && (
                    <button
                      type="button"
                      onClick={() => setTargetUrl(defaultUrl)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>URL actuelle</span>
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
                  onClick={handleDownloadQr}
                  disabled={!trimmedUrl || Boolean(qrError)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Télécharger le QR code</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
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

            {/* Right Scannable QR Display */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="p-4 sm:p-5 rounded-2xl border border-blue-200 bg-white flex flex-col items-center">
                {qrError ? (
                  <div className="w-[224px] h-[224px] flex flex-col items-center justify-center text-center p-4 bg-slate-50 rounded-xl text-slate-500">
                    <QrCode className="w-10 h-10 mb-2 text-slate-400" aria-hidden="true" />
                    <span className="text-xs">QR code indisponible</span>
                  </div>
                ) : (
                  <canvas
                    ref={canvasRef}
                    width={224}
                    height={224}
                    aria-label={`QR code d'accès vers ${trimmedUrl}`}
                    className="block rounded-lg"
                  />
                )}
                <p className="mt-3 text-xs font-medium text-slate-600 text-center">
                  Scannez avec l&apos;appareil photo du mobile
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
