const DB_NAME = 'pcmt_media_storage_v1';
const STORE_NAME = 'media_blobs';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMediaBlob(key: string, blob: Blob): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getMediaBlob(key: string): Promise<Blob | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(key);
    req.onsuccess = () => resolve((req.result as Blob) || null);
    req.onerror = () => reject(req.error);
  });
}

export async function deleteMediaBlob(key: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Extracts YouTube video ID from standard watch, short, embed, or youtu.be URLs.
 */
export function extractYouTubeId(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtube\.com\/watch\?.*&v=)([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match?.[1]) return match[1];
  }
  return null;
}

/**
 * Generates a short real playable animated WebM video in-browser (using HTML5 Canvas + MediaRecorder)
 * so administrators can immediately test local video upload & playback even without an external MP4 file.
 */
export async function generateDemoAnimationWebm(title: string, subtitle: string): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Trình duyệt không hỗ trợ Canvas 2D');
  }

  const stream = canvas.captureStream(30);
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm';
  const recorder = new MediaRecorder(stream, { mimeType });
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  const durationMs = 5500;
  const start = performance.now();

  const drawFrame = (now: number) => {
    const elapsed = now - start;
    const t = Math.min(elapsed / durationMs, 1);

    // Background gradient (blue -> green civic theme)
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#0B4F8C');
    grad.addColorStop(0.6, '#1D6FD8');
    grad.addColorStop(1, '#0E9F6E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Animated protective rings
    for (let i = 0; i < 3; i++) {
      const radius = 90 + ((elapsed * 0.06 + i * 70) % 210);
      const alpha = Math.max(0, 0.22 - (radius - 90) / 950);
      ctx.beginPath();
      ctx.arc(480, 220, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    // Center shield icon
    const scale = 1 + Math.sin(elapsed * 0.005) * 0.05;
    ctx.save();
    ctx.translate(480, 200);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.moveTo(0, -64);
    ctx.lineTo(54, -40);
    ctx.lineTo(54, 10);
    ctx.quadraticCurveTo(54, 54, 0, 74);
    ctx.quadraticCurveTo(-54, 54, -54, 10);
    ctx.lineTo(-54, -40);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Checkmark inside shield
    ctx.beginPath();
    ctx.moveTo(-22, 4);
    ctx.lineTo(-4, 24);
    ctx.lineTo(28, -14);
    ctx.strokeStyle = '#0E9F6E';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();

    // Caption banner
    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.fillRect(60, 325, 840, 145);

    ctx.fillStyle = '#A7F3D0';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VIDEO TUYÊN TRUYỀN PHÒNG, CHỐNG MA TÚY (BẢN MINH HỌA THỬ NGHIỆM)', 480, 362);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(title.slice(0, 48), 480, 408);

    ctx.fillStyle = '#E0F2FE';
    ctx.font = '20px sans-serif';
    const sceneText =
      t < 0.35
        ? 'Bước 1: Chủ động nhận diện nguy cơ ma túy trá hình'
        : t < 0.7
        ? 'Bước 2: Bản lĩnh nói KHÔNG – Tránh xa cám dỗ'
        : 'Bước 3: Báo ngay gia đình, thầy cô hoặc gọi 111 / 113';
    ctx.fillText(subtitle ? sceneText : sceneText, 480, 448);

    // Progress bar at bottom
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(60, 495, 840, 8);
    ctx.fillStyle = '#34D399';
    ctx.fillRect(60, 495, 840 * t, 8);
  };

  return new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => {
      resolve(new Blob(chunks, { type: 'video/webm' }));
    };
    recorder.onerror = (err) => reject(err);

    recorder.start();
    const tick = (now: number) => {
      drawFrame(now);
      if (now - start < durationMs) {
        requestAnimationFrame(tick);
      } else {
        recorder.stop();
      }
    };
    requestAnimationFrame(tick);
  });
}
