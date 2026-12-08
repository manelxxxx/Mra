export const STANDALONE_HTML_MODULE = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Détection faciale locale</title>
  <style>
    :root {
      --blue-700: #1d4ed8;
      --blue-800: #1e40af;
      --blue-50: #eff6ff;
      --blue-200: #bfdbfe;
      --slate-900: #0f172a;
      --slate-600: #475569;
      --slate-200: #e2e8f0;
      --slate-50: #f8fafc;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: #ffffff;
      color: var(--slate-900);
      line-height: 1.5;
      padding: 1.5rem 1rem;
    }

    .face-module {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid var(--blue-200);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
    }

    .face-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem 1.25rem;
      background: var(--slate-50);
      border-bottom: 1px solid var(--blue-200);
    }

    .face-title {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--slate-900);
    }

    .face-counter {
      font-variant-numeric: tabular-nums;
      font-size: 0.9rem;
      font-weight: 600;
      padding: 0.45rem 0.9rem;
      border-radius: 8px;
      background: var(--blue-50);
      border: 1px solid var(--blue-200);
      color: var(--blue-800);
    }

    .face-body { padding: 1.25rem; }

    .consent-box {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 0.9rem 1rem;
      margin-bottom: 1rem;
      background: var(--blue-50);
      border: 1px solid var(--blue-200);
      border-radius: 12px;
      font-size: 0.92rem;
      font-weight: 500;
      color: var(--slate-900);
    }

    .stage {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: #0f172a;
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stage video,
    .stage canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .stage video { transform: scaleX(-1); }
    .stage canvas { pointer-events: none; }

    .stage-overlay {
      position: relative;
      z-index: 2;
      text-align: center;
      padding: 1.5rem;
      color: #ffffff;
    }

    .error-box {
      display: none;
      margin-top: 1rem;
      padding: 0.9rem 1rem;
      border-radius: 10px;
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #991b1b;
      font-size: 0.9rem;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 1rem;
    }

    button {
      min-height: 44px;
      padding: 0.65rem 1.25rem;
      border-radius: 10px;
      border: none;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s ease;
    }

    .btn-primary { background: var(--blue-700); color: #ffffff; }
    .btn-primary:hover:not(:disabled) { background: var(--blue-800); }
    .btn-secondary { background: var(--slate-900); color: #ffffff; }
    .btn-secondary:hover:not(:disabled) { background: #1e293b; }
    button:disabled { opacity: 0.45; cursor: not-allowed; }
  </style>
</head>
<body>
  <section class="face-module" aria-label="Module de reconnaissance faciale">
    <div class="face-header">
      <h1 class="face-title">Détection faciale en temps réel</h1>
      <div id="faceCounter" class="face-counter" aria-live="polite">0 visage détecté</div>
    </div>

    <div class="face-body">
      <div class="consent-box" role="note">
        <span>Aucune image n'est enregistrée ni envoyée, tout reste sur votre appareil</span>
      </div>

      <div class="stage" id="stageContainer">
        <video id="webcam" playsinline muted></video>
        <canvas id="overlay"></canvas>
        <div id="placeholder" class="stage-overlay">
          Caméra inactive. Activez la caméra pour démarrer la détection locale.
        </div>
      </div>

      <div id="errorBox" class="error-box" role="alert"></div>

      <div class="actions">
        <button id="startBtn" class="btn-primary" type="button">Activer la caméra</button>
        <button id="stopBtn" class="btn-secondary" type="button" disabled>Arrêter la caméra</button>
      </div>
    </div>
  </section>

  <script type="module">
    import { FaceDetector, FilesetResolver } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/vision_bundle.mjs";

    const video = document.getElementById("webcam");
    const canvas = document.getElementById("overlay");
    const ctx = canvas.getContext("2d");
    const counterEl = document.getElementById("faceCounter");
    const placeholderEl = document.getElementById("placeholder");
    const errorBox = document.getElementById("errorBox");
    const startBtn = document.getElementById("startBtn");
    const stopBtn = document.getElementById("stopBtn");
    const stageContainer = document.getElementById("stageContainer");

    let stream = null;
    let detector = null;
    let rafId = null;
    let lastVideoTime = -1;

    function formatCounter(n) {
      if (n <= 0) return "0 visage détecté";
      if (n === 1) return "1 visage détecté";
      return n + " visages détectés";
    }

    function showError(message) {
      errorBox.textContent = message;
      errorBox.style.display = "block";
    }

    function clearError() {
      errorBox.textContent = "";
      errorBox.style.display = "none";
    }

    async function loadDetector() {
      if (detector) return detector;
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm"
      );
      detector = await FaceDetector.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        minDetectionConfidence: 0.5
      });
      return detector;
    }

    function drawBoxes(detections) {
      const vw = video.videoWidth;
      const vh = video.videoHeight;
      if (!vw || !vh) return;
      if (canvas.width !== vw || canvas.height !== vh) {
        canvas.width = vw;
        canvas.height = vh;
      }
      ctx.clearRect(0, 0, vw, vh);

      detections.forEach((det, idx) => {
        const box = det.boundingBox;
        if (!box) return;
        const x = vw - (box.originX + box.width);
        const y = box.originY;
        ctx.strokeStyle = "#2563eb";
        ctx.lineWidth = 3;
        ctx.fillStyle = "rgba(37, 99, 235, 0.1)";
        ctx.beginPath();
        ctx.roundRect(x, y, box.width, box.height, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#1d4ed8";
        ctx.fillRect(x, Math.max(0, y - 24), 92, 22);
        ctx.fillStyle = "#ffffff";
        ctx.font = "600 13px sans-serif";
        ctx.fillText("Visage " + (idx + 1), x + 8, Math.max(15, y - 8));
      });
    }

    function predictLoop() {
      if (!stream) return;
      if (video.readyState >= 2 && video.currentTime !== lastVideoTime) {
        lastVideoTime = video.currentTime;
        const result = detector.detectForVideo(video, performance.now());
        const detections = result.detections || [];
        counterEl.textContent = formatCounter(detections.length);
        drawBoxes(detections);
      }
      rafId = requestAnimationFrame(predictLoop);
    }

    startBtn.addEventListener("click", async () => {
      clearError();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showError("Votre navigateur ne prend pas en charge l'accès à la caméra (HTTPS requis).");
        return;
      }
      startBtn.disabled = true;
      placeholderEl.textContent = "Initialisation de la caméra…";

      try {
        const [mediaStream] = await Promise.all([
          navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false }),
          loadDetector()
        ]);
        stream = mediaStream;
        video.srcObject = stream;
        await video.play();
        if (video.videoWidth && video.videoHeight) {
          stageContainer.style.aspectRatio = video.videoWidth + " / " + video.videoHeight;
        }
        placeholderEl.style.display = "none";
        stopBtn.disabled = false;
        predictLoop();
      } catch (err) {
        startBtn.disabled = false;
        placeholderEl.textContent = "Caméra inactive.";
        if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
          showError("Accès à la caméra refusé. Autorisez la webcam dans votre navigateur.");
        } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
          showError("Aucune caméra trouvée sur votre appareil.");
        } else {
          showError("Impossible de démarrer la caméra : " + err.message);
        }
      }
    });

    stopBtn.addEventListener("click", () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
      video.srcObject = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      counterEl.textContent = "0 visage détecté";
      placeholderEl.textContent = "Caméra inactive.";
      placeholderEl.style.display = "block";
      startBtn.disabled = false;
      stopBtn.disabled = true;
    });
  </script>
</body>
</html>
`;
