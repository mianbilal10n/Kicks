import { useEffect, useState } from 'react';

const transparentImageCache = new Map<string, string>();

/**
 * Removes uniform light studio backgrounds from sneaker photos via an edge-aware
 * 4-connected border flood fill on an offscreen canvas, returning a cached PNG data URL.
 */
async function extractTransparentShoe(src: string): Promise<string> {
  const cached = transparentImageCache.get(src);
  if (cached) return cached;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      try {
        const maxWidth = 720;
        const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        // Sample average background RGB from the 4 corners (5x5 patches)
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let count = 0;
        const samplePatch = (sx: number, sy: number) => {
          for (let py = sy; py < sy + 4 && py < h; py++) {
            for (let px = sx; px < sx + 4 && px < w; px++) {
              const i = (py * w + px) * 4;
              sumR += data[i];
              sumG += data[i + 1];
              sumB += data[i + 2];
              count++;
            }
          }
        };
        samplePatch(0, 0);
        samplePatch(Math.max(0, w - 4), 0);
        samplePatch(0, Math.max(0, h - 4));
        samplePatch(Math.max(0, w - 4), Math.max(0, h - 4));

        const bgR = sumR / count;
        const bgG = sumG / count;
        const bgB = sumB / count;

        // Precompute grayscale luminance and local gradient magnitude to block leaks into white leather
        const totalPx = w * h;
        const lum = new Float32Array(totalPx);
        for (let i = 0; i < totalPx; i++) {
          const idx = i * 4;
          lum[i] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        }

        const isBgPixel = (p: number): boolean => {
          const idx = p * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const dr = r - bgR;
          const dg = g - bgG;
          const db = b - bgB;
          const dist = Math.sqrt(dr * dr + dg * dg + db * db);

          // Ensure neutral low-chroma gray/white studio background
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          if (maxC - minC > 18) return false;

          const y = Math.floor(p / w);
          // Allow slightly wider gray tolerance in the bottom floor shadow zone (y > 68%)
          const threshold = y > h * 0.68 && lum[p] > 188 ? 42 : 17;
          return dist <= threshold;
        };

        const visited = new Uint8Array(totalPx);
        const mask = new Uint8Array(totalPx); // 1 = transparent background
        const queue = new Int32Array(totalPx);
        let head = 0;
        let tail = 0;

        const enqueue = (p: number) => {
          if (visited[p]) return;
          visited[p] = 1;
          if (isBgPixel(p)) {
            mask[p] = 1;
            queue[tail++] = p;
          }
        };

        // Seed all 4 outer borders
        for (let x = 0; x < w; x++) {
          enqueue(x);
          enqueue((h - 1) * w + x);
        }
        for (let y = 0; y < h; y++) {
          enqueue(y * w);
          enqueue(y * w + (w - 1));
        }

        while (head < tail) {
          const p = queue[head++];
          const x = p % w;
          const y = (p - x) / w;
          const curLum = lum[p];

          const tryNeighbor = (np: number) => {
            if (visited[np]) return;
            // Stop at sharp luminance edges so white leather inside shoe silhouette stays intact
            if (Math.abs(lum[np] - curLum) > 14 && lum[np] > 210) {
              visited[np] = 1;
              return;
            }
            enqueue(np);
          };

          if (x > 0) tryNeighbor(p - 1);
          if (x < w - 1) tryNeighbor(p + 1);
          if (y > 0) tryNeighbor(p - w);
          if (y < h - 1) tryNeighbor(p + w);
        }

        // Apply transparency + subtle 1px anti-aliased edge feather
        for (let p = 0; p < totalPx; p++) {
          const idx = p * 4;
          if (mask[p] === 1) {
            data[idx + 3] = 0;
          } else {
            const x = p % w;
            const y = (p - x) / w;
            let bgNeighbors = 0;
            if (x > 0 && mask[p - 1] === 1) bgNeighbors++;
            if (x < w - 1 && mask[p + 1] === 1) bgNeighbors++;
            if (y > 0 && mask[p - w] === 1) bgNeighbors++;
            if (y < h - 1 && mask[p + w] === 1) bgNeighbors++;

            if (bgNeighbors > 0) {
              const dr = data[idx] - bgR;
              const dg = data[idx + 1] - bgG;
              const db = data[idx + 2] - bgB;
              const dist = Math.sqrt(dr * dr + dg * dg + db * db);
              if (dist < 26) {
                data[idx + 3] = Math.round(255 * Math.max(0.25, 1 - bgNeighbors * 0.2));
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const resultUrl = canvas.toDataURL('image/png');
        transparentImageCache.set(src, resultUrl);
        resolve(resultUrl);
      } catch {
        resolve(src);
      }
    };

    img.onerror = () => resolve(src);
    img.src = src;
  });
}

/**
 * Hook that converts studio sneaker photos into transparent cutout PNG URLs.
 */
export function useTransparentShoes(sources: string[]): Record<string, string> {
  const [cutouts, setCutouts] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const src of sources) {
      const cached = transparentImageCache.get(src);
      if (cached) initial[src] = cached;
    }
    return initial;
  });

  const key = sources.join('|');

  useEffect(() => {
    let cancelled = false;

    Promise.all(
      sources.map(async (src) => {
        const clean = await extractTransparentShoe(src);
        return [src, clean] as const;
      })
    ).then((entries) => {
      if (cancelled) return;
      const next: Record<string, string> = {};
      for (const [src, clean] of entries) {
        next[src] = clean;
      }
      setCutouts(next);
    });

    return () => {
      cancelled = true;
    };
  }, [key]);

  return cutouts;
}
