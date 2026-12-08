import { useCallback, useEffect, useRef, useState } from 'react';
import { FaceDetector, FilesetResolver, type Detection } from '@mediapipe/tasks-vision';
import {
  AlertTriangle,
  Camera,
  CameraOff,
  FlipHorizontal2,
  Loader2,
  RefreshCw,
  ScanFace,
  ShieldCheck,
  VideoOff,
} from 'lucide-react';

type CameraStatus = 'idle' | 'loading' | 'active' | 'error';
type FacingMode = 'user' | 'environment';

interface CameraErrorInfo {
  code: 'denied' | 'not-found' | 'busy' | 'unsupported' | 'model-error' | 'unknown';
  title: string;
  description: string;
}

function mapCameraError(err: unknown): CameraErrorInfo {
  if (err instanceof Error) {
    const name = err.name;
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return {
        code: 'denied',
        title: 'Accès à la caméra refusé',
        description:
          "Vous avez refusé l'accès à la webcam ou le navigateur le bloque. Autorisez la caméra dans les paramètres du site puis réessayez.",
      };
    }
    if (
      name === 'NotFoundError' ||
      name === 'DevicesNotFoundError' ||
      name === 'OverconstrainedError'
    ) {
      return {
        code: 'not-found',
        title: 'Aucune caméra trouvée',
        description:
          "Aucune webcam fonctionnelle n'a été détectée sur votre appareil. Vérifiez le branchement ou activez une caméra puis réessayez.",
      };
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return {
        code: 'busy',
        title: 'Caméra temporairement indisponible',
        description:
          'Votre caméra semble déjà utilisée par une autre application ou un autre onglet. Fermez-la puis relancez la détection.',
      };
    }
    if (name === 'ModelLoadError') {
      return {
        code: 'model-error',
        title: 'Impossible de charger le détecteur local',
        description:
          'Le module de détection faciale WebAssembly ne s’est pas chargé correctement. Vérifiez votre connexion locale et réessayez.',
      };
    }
  }

  return {
    code: 'unknown',
    title: 'Erreur lors du démarrage de la caméra',
    description:
      "Une erreur inattendue s'est produite lors de l'accès à la caméra. Vérifiez les permissions de votre navigateur et réessayez.",
  };
}

export function formatFaceCount(count: number): string {
  if (count <= 0) return '0 visage détecté';
  if (count === 1) return '1 visage détecté';
  return `${count} visages détectés`;
}

export default function FaceDetectionModule() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const detectorRef = useRef<FaceDetector | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef<number>(-1);
  const activeRunIdRef = useRef<number>(0);

  const [status, setStatus] = useState<CameraStatus>('idle');
  const [faceCount, setFaceCount] = useState<number>(0);
  const [errorInfo, setErrorInfo] = useState<CameraErrorInfo | null>(null);
  const [facingMode, setFacingMode] = useState<FacingMode>('user');
  const [isMirrored, setIsMirrored] = useState<boolean>(true);
  const [showKeypoints, setShowKeypoints] = useState<boolean>(false);
  const [hasMultipleCameras, setHasMultipleCameras] = useState<boolean>(false);
  const [videoAspectRatio, setVideoAspectRatio] = useState<string>('16 / 9');

  const isMirroredRef = useRef<boolean>(isMirrored);
  const showKeypointsRef = useRef<boolean>(showKeypoints);

  useEffect(() => {
    isMirroredRef.current = isMirrored;
  }, [isMirrored]);

  useEffect(() => {
    showKeypointsRef.current = showKeypoints;
  }, [showKeypoints]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const stopCamera = useCallback(() => {
    activeRunIdRef.current += 1;

    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }

    lastVideoTimeRef.current = -1;
    clearCanvas();
    setFaceCount(0);
    setErrorInfo(null);
    setStatus('idle');
  }, [clearCanvas]);

  const initFaceDetector = useCallback(async (): Promise<FaceDetector> => {
    if (detectorRef.current) {
      return detectorRef.current;
    }

    try {
      const vision = await FilesetResolver.forVisionTasks('/mediapipe/wasm');
      let detector: FaceDetector;

      try {
        detector = await FaceDetector.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: '/mediapipe/models/blaze_face_short_range.tflite',
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          minDetectionConfidence: 0.5,
          minSuppressionThreshold: 0.3,
        });
      } catch {
        // Fallback to CPU delegate when WebGL / GPU delegate is unavailable
        detector = await FaceDetector.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: '/mediapipe/models/blaze_face_short_range.tflite',
            delegate: 'CPU',
          },
          runningMode: 'VIDEO',
          minDetectionConfidence: 0.5,
          minSuppressionThreshold: 0.3,
        });
      }

      detectorRef.current = detector;
      return detector;
    } catch {
      const modelErr = new Error('Model initialization failed');
      modelErr.name = 'ModelLoadError';
      throw modelErr;
    }
  }, []);

  const drawDetections = useCallback((detections: Detection[], video: HTMLVideoElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const vw = video.videoWidth;
    const vh = video.videoHeight;
    if (!vw || !vh) return;

    if (canvas.width !== vw || canvas.height !== vh) {
      canvas.width = vw;
      canvas.height = vh;
    }

    ctx.clearRect(0, 0, vw, vh);

    const mirrored = isMirroredRef.current;
    const drawPoints = showKeypointsRef.current;
    const strokeScale = Math.max(1, vw / 640);

    detections.forEach((detection, index) => {
      const box = detection.boundingBox;
      if (!box) return;

      const x = mirrored ? vw - (box.originX + box.width) : box.originX;
      const y = box.originY;
      const w = box.width;
      const h = box.height;

      const cornerLen = Math.min(w, h) * 0.22;
      const radius = Math.min(10 * strokeScale, w * 0.12, h * 0.12);

      // Subtle translucent blue fill inside detected face box
      ctx.save();
      ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.72)';
      ctx.lineWidth = 2 * strokeScale;

      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      ctx.fill();
      ctx.stroke();

      // Reinforced crisp cobalt corner brackets
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 3.5 * strokeScale;
      ctx.lineCap = 'round';

      // Top-left
      ctx.beginPath();
      ctx.moveTo(x, y + cornerLen);
      ctx.lineTo(x, y);
      ctx.lineTo(x + cornerLen, y);
      ctx.stroke();

      // Top-right
      ctx.beginPath();
      ctx.moveTo(x + w - cornerLen, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w, y + cornerLen);
      ctx.stroke();

      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(x, y + h - cornerLen);
      ctx.lineTo(x, y + h);
      ctx.lineTo(x + cornerLen, y + h);
      ctx.stroke();

      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(x + w - cornerLen, y + h);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x + w, y + h - cornerLen);
      ctx.stroke();

      // Optional facial keypoints (eyes, nose, mouth, ears)
      if (drawPoints && detection.keypoints && detection.keypoints.length > 0) {
        ctx.fillStyle = '#93C5FD';
        ctx.strokeStyle = '#1E3A8A';
        ctx.lineWidth = 1.5 * strokeScale;
        detection.keypoints.forEach((kp) => {
          const kx = (mirrored ? 1 - kp.x : kp.x) * vw;
          const ky = kp.y * vh;
          ctx.beginPath();
          ctx.arc(kx, ky, 3.2 * strokeScale, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
      }

      // Crisp face label positioned above (or inside top if near frame edge)
      const score = detection.categories?.[0]?.score;
      const confidenceText =
        typeof score === 'number' ? ` · ${Math.round(score * 100)} %` : '';
      const labelText = `Visage ${index + 1}${confidenceText}`;

      const fontSize = Math.round(13 * strokeScale);
      ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
      const textMetrics = ctx.measureText(labelText);
      const padX = 8 * strokeScale;
      const labelH = 24 * strokeScale;
      const labelW = textMetrics.width + padX * 2;

      const labelX = Math.max(4, Math.min(x, vw - labelW - 4));
      const labelY = y - labelH - 6 * strokeScale >= 4 ? y - labelH - 6 * strokeScale : y + 6 * strokeScale;

      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.roundRect(labelX, labelY, labelW, labelH, 6 * strokeScale);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText, labelX + padX, labelY + labelH / 2);

      ctx.restore();
    });
  }, []);

  const startDetectionLoop = useCallback(
    (runId: number) => {
      const renderFrame = () => {
        if (activeRunIdRef.current !== runId) return;

        const video = videoRef.current;
        const detector = detectorRef.current;

        if (video && detector && video.readyState >= 2) {
          if (video.currentTime !== lastVideoTimeRef.current) {
            lastVideoTimeRef.current = video.currentTime;
            try {
              const result = detector.detectForVideo(video, performance.now());
              const detections = result.detections ?? [];
              setFaceCount(detections.length);
              drawDetections(detections, video);
            } catch {
              // Keep frame loop alive across transient frame decode states
            }
          }
        }

        rafIdRef.current = requestAnimationFrame(renderFrame);
      };

      rafIdRef.current = requestAnimationFrame(renderFrame);
    },
    [drawDetections]
  );

  const startCamera = useCallback(
    async (requestedMode?: FacingMode) => {
      const targetMode = requestedMode ?? facingMode;

      // Clean up any existing stream first
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }

      activeRunIdRef.current += 1;
      const runId = activeRunIdRef.current;

      setErrorInfo(null);
      setFaceCount(0);
      clearCanvas();

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setErrorInfo({
          code: 'unsupported',
          title: 'Caméra non prise en charge',
          description:
            "Votre navigateur ne permet pas l'accès à la caméra ou le site n'est pas ouvert via une connexion sécurisée (HTTPS).",
        });
        setStatus('error');
        return;
      }

      setStatus('loading');

      try {
        const [stream, _detector] = await Promise.all([
          navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: targetMode },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
            audio: false,
          }),
          initFaceDetector(),
        ]);

        // If user cancelled or stopped while loading, clean up immediately
        if (activeRunIdRef.current !== runId) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        // Check if device exposes multiple cameras (common on smartphones/tablets)
        try {
          const devices = await navigator.mediaDevices.enumerateDevices();
          const videoInputs = devices.filter((d) => d.kind === 'videoinput');
          setHasMultipleCameras(videoInputs.length > 1);
        } catch {
          setHasMultipleCameras(false);
        }

        const video = videoRef.current;
        if (!video) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        video.srcObject = stream;
        await new Promise<void>((resolve) => {
          const onLoaded = () => {
            video.removeEventListener('loadedmetadata', onLoaded);
            resolve();
          };
          if (video.readyState >= 1) {
            resolve();
          } else {
            video.addEventListener('loadedmetadata', onLoaded);
          }
        });

        if (activeRunIdRef.current !== runId) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        if (video.videoWidth > 0 && video.videoHeight > 0) {
          setVideoAspectRatio(`${video.videoWidth} / ${video.videoHeight}`);
        }

        await video.play();
        setIsMirrored(targetMode === 'user');
        setStatus('active');
        startDetectionLoop(runId);
      } catch (err) {
        if (activeRunIdRef.current !== runId) return;
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }
        setErrorInfo(mapCameraError(err));
        setStatus('error');
      }
    },
    [clearCanvas, facingMode, initFaceDetector, startDetectionLoop]
  );

  const handleToggleCameraFacing = useCallback(() => {
    const nextMode: FacingMode = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(nextMode);
    void startCamera(nextMode);
  }, [facingMode, startCamera]);

  // Clean up webcam stream and detector on unmount
  useEffect(() => {
    return () => {
      activeRunIdRef.current += 1;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (detectorRef.current) {
        detectorRef.current.close();
        detectorRef.current = null;
      }
    };
  }, []);

  return (
    <div
      id="detecteur"
      className="bg-white border border-blue-100 rounded-2xl shadow-sm overflow-hidden"
    >
      {/* Module Top Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 bg-slate-50/70 border-b border-blue-100">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-700 text-white shrink-0">
            <ScanFace className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900 truncate">
              Module de détection faciale en direct
            </h2>
            <p className="text-xs text-slate-500">
              {status === 'active'
                ? 'Caméra active · Traitement local dans votre navigateur'
                : status === 'loading'
                  ? 'Initialisation du flux vidéo et du modèle local…'
                  : 'Caméra désactivée · Traitement exclusivement local'}
            </p>
          </div>
        </div>

        {/* Live Face Counter Readout */}
        <div
          aria-live="polite"
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-lg border text-sm font-medium tabular-nums whitespace-nowrap shrink-0 transition-colors ${
            status === 'active'
              ? faceCount > 0
                ? 'bg-blue-700 border-blue-700 text-white'
                : 'bg-blue-50 border-blue-200 text-blue-900'
              : 'bg-white border-slate-200 text-slate-600'
          }`}
        >
          <span className="font-mono text-sm font-semibold">
            {formatFaceCount(status === 'active' ? faceCount : 0)}
          </span>
        </div>
      </div>

      {/* Main Viewport Area */}
      <div className="p-4 sm:p-6 bg-white">
        <div
          className="relative w-full mx-auto overflow-hidden rounded-xl border border-slate-200 bg-slate-950 flex items-center justify-center"
          style={{
            aspectRatio: status === 'active' ? videoAspectRatio : '16 / 9',
            maxHeight: '68vh',
          }}
        >
          {/* Video & Canvas Layer (mounted continuously so refs are always ready) */}
          <video
            ref={videoRef}
            playsInline
            muted
            className={`w-full h-full object-contain transition-opacity duration-200 ${
              status === 'active' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            style={{
              transform: isMirrored ? 'scaleX(-1)' : 'none',
            }}
          />

          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-200 ${
              status === 'active' ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* IDLE STATE: Consent Message + Activation CTA */}
          {status === 'idle' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-5 sm:p-8 bg-gradient-to-b from-slate-50 to-blue-50/60 text-center">
              <div className="max-w-lg w-full space-y-5">
                <div className="mx-auto w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Camera className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                    Prêt pour la détection en temps réel
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Cliquez ci-dessous pour autoriser l&apos;accès à votre webcam et encadrer
                    instantanément chaque visage détecté.
                  </p>
                </div>

                {/* Mandatory Clear Consent Notice Before Activation */}
                <div
                  role="note"
                  className="flex items-start gap-3 text-left rounded-xl border border-blue-200 bg-white px-4 py-3.5 text-sm text-slate-800"
                >
                  <ShieldCheck
                    className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="leading-snug font-medium">
                    Aucune image n&apos;est enregistrée ni envoyée, tout reste sur votre appareil
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => void startCamera()}
                    className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0"
                  >
                    <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Activer la caméra</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* LOADING STATE */}
          {status === 'loading' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-slate-50 text-center">
              <Loader2
                className="w-9 h-9 text-blue-700 animate-spin mb-4"
                aria-hidden="true"
              />
              <p className="text-base font-semibold text-slate-900">
                Activation de la caméra en cours…
              </p>
              <p className="mt-1.5 text-sm text-slate-600 max-w-sm">
                Veuillez confirmer l&apos;autorisation demandée par votre navigateur. Le moteur
                MediaPipe démarre localement.
              </p>
            </div>
          )}

          {/* ERROR STATE */}
          {status === 'error' && errorInfo && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-5 sm:p-8 bg-slate-50 text-center">
              <div className="max-w-md w-full space-y-4">
                <div className="mx-auto w-12 h-12 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-center">
                  {errorInfo.code === 'not-found' ? (
                    <VideoOff className="w-6 h-6" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-6 h-6" aria-hidden="true" />
                  )}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-slate-900">{errorInfo.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {errorInfo.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => void startCamera()}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Réessayer</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Revenir à l&apos;accueil
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Active Toolbar & Controls */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
            <span>
              Aucune image n&apos;est enregistrée ni envoyée, tout reste sur votre appareil.
            </span>
          </div>

          {status === 'active' && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowKeypoints((prev) => !prev)}
                aria-pressed={showKeypoints}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  showKeypoints
                    ? 'bg-blue-50 border-blue-300 text-blue-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <ScanFace className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Points clés</span>
              </button>

              <button
                type="button"
                onClick={() => setIsMirrored((prev) => !prev)}
                aria-pressed={isMirrored}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isMirrored
                    ? 'bg-blue-50 border-blue-300 text-blue-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <FlipHorizontal2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Miroir</span>
              </button>

              {hasMultipleCameras && (
                <button
                  type="button"
                  onClick={handleToggleCameraFacing}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Changer de caméra</span>
                </button>
              )}

              <button
                type="button"
                onClick={stopCamera}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <CameraOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Arrêter la caméra</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
