import { useEffect, useState } from 'react';

const cleanedHeroCache = new Map<string, string>();

/**
 * Strips baked-in headline, subtext, and button pixels from the upper sky region of the hero plate
 * while reconstructing the surrounding monochrome clouds and sunbeams seamlessly via directional
 * sky interpolation + Laplace relaxation. Falls back gracefully to the original src.
 */
async function buildCleanHeroPlate(src: string): Promise<string> {
  const cached = cleanedHeroCache.get(src);
  if (cached) return cached;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (w < 100 || h < 100) {
          resolve(src);
          return;
        }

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
        const total = w * h;

        const mask = new Uint8Array(total);

        const markDarkBox = (
          x0Pct: number,
          x1Pct: number,
          y0Pct: number,
          y1Pct: number,
          lumCutoff: number
        ) => {
          const x0 = Math.max(0, Math.floor(w * x0Pct));
          const x1 = Math.min(w - 1, Math.ceil(w * x1Pct));
          const y0 = Math.max(0, Math.floor(h * y0Pct));
          const y1 = Math.min(h - 1, Math.ceil(h * y1Pct));
          for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
              const idx = (y * w + x) * 4;
              const lum =
                0.299 * data[idx] +
                0.587 * data[idx + 1] +
                0.114 * data[idx + 2];
              if (lum < lumCutoff) {
                mask[y * w + x] = 1;
              }
            }
          }
        };

        const markSolidBox = (
          x0Pct: number,
          x1Pct: number,
          y0Pct: number,
          y1Pct: number
        ) => {
          const x0 = Math.max(0, Math.floor(w * x0Pct));
          const x1 = Math.min(w - 1, Math.ceil(w * x1Pct));
          const y0 = Math.max(0, Math.floor(h * y0Pct));
          const y1 = Math.min(h - 1, Math.ceil(h * y1Pct));
          for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
              mask[y * w + x] = 1;
            }
          }
        };

        // Target baked-in text and button zones only (leaving shoe y >= 51% completely untouched)
        markDarkBox(0.065, 0.70, 0.142, 0.224, 168); // "Step Into"
        markDarkBox(0.062, 0.875, 0.218, 0.320, 152); // "Greatness"
        markDarkBox(0.068, 0.665, 0.334, 0.412, 168); // Subtext
        markSolidBox(0.068, 0.388, 0.428, 0.499); // Solid black "Shop Now" pill
        markDarkBox(0.394, 0.684, 0.428, 0.499, 175); // "Explore More" pill border & text

        // Dilate mask by 3px inside upper region (y <= 50.4%) to catch anti-aliased glyph edges
        const maxY = Math.floor(h * 0.504);
        const dilated = new Uint8Array(mask);
        for (let pass = 0; pass < 3; pass++) {
          const prevMask = new Uint8Array(dilated);
          for (let y = 1; y < maxY; y++) {
            for (let x = 1; x < w - 1; x++) {
              const p = y * w + x;
              if (
                prevMask[p] ||
                prevMask[p - 1] ||
                prevMask[p + 1] ||
                prevMask[p - w] ||
                prevMask[p + w]
              ) {
                dilated[p] = 1;
              }
            }
          }
        }

        // Collect active region bounds for fast inpainting
        const workY0 = Math.floor(h * 0.13);
        const workY1 = maxY;
        const workX0 = Math.floor(w * 0.05);
        const workX1 = Math.min(w - 2, Math.ceil(w * 0.89));

        const rBuf = new Float32Array(total);
        const gBuf = new Float32Array(total);
        const bBuf = new Float32Array(total);
        for (let i = 0; i < total; i++) {
          const idx = i * 4;
          rBuf[i] = data[idx];
          gBuf[i] = data[idx + 1];
          bBuf[i] = data[idx + 2];
        }

        // Seed masked pixels via nearest clean horizontal & vertical boundary blend
        const maskedPixels: number[] = [];
        for (let y = workY0; y <= workY1; y++) {
          for (let x = workX0; x <= workX1; x++) {
            const p = y * w + x;
            if (!dilated[p]) continue;
            maskedPixels.push(p);

            let lx = x - 1;
            while (lx > 0 && dilated[y * w + lx]) lx--;
            let rx = x + 1;
            while (rx < w - 1 && dilated[y * w + rx]) rx++;

            let ty = y - 1;
            while (ty > 0 && dilated[ty * w + x]) ty--;
            let by = y + 1;
            while (by < h - 1 && dilated[by * w + x]) by++;

            const dl = Math.max(1, x - lx);
            const dr = Math.max(1, rx - x);
            const dt = Math.max(1, y - ty);
            const db = Math.max(1, by - y);

            const wl = 1 / dl;
            const wr = 1 / dr;
            const wt = 1 / dt;
            const wb = 1 / db;
            const wSum = wl + wr + wt + wb;

            const pl = y * w + lx;
            const pr = y * w + rx;
            const pt = ty * w + x;
            const pb = by * w + x;

            rBuf[p] =
              (rBuf[pl] * wl + rBuf[pr] * wr + rBuf[pt] * wt + rBuf[pb] * wb) /
              wSum;
            gBuf[p] =
              (gBuf[pl] * wl + gBuf[pr] * wr + gBuf[pt] * wt + gBuf[pb] * wb) /
              wSum;
            bBuf[p] =
              (bBuf[pl] * wl + bBuf[pr] * wr + bBuf[pt] * wt + bBuf[pb] * wb) /
              wSum;
          }
        }

        // Smooth Laplace relaxation passes across only the masked pixels
        for (let iter = 0; iter < 24; iter++) {
          for (let i = 0; i < maskedPixels.length; i++) {
            const p = maskedPixels[i];
            rBuf[p] =
              0.25 * (rBuf[p - 1] + rBuf[p + 1] + rBuf[p - w] + rBuf[p + w]);
            gBuf[p] =
              0.25 * (gBuf[p - 1] + gBuf[p + 1] + gBuf[p - w] + gBuf[p + w]);
            bBuf[p] =
              0.25 * (bBuf[p - 1] + bBuf[p + 1] + bBuf[p - w] + bBuf[p + w]);
          }
        }

        for (let i = 0; i < maskedPixels.length; i++) {
          const p = maskedPixels[i];
          const idx = p * 4;
          data[idx] = Math.round(rBuf[p]);
          data[idx + 1] = Math.round(gBuf[p]);
          data[idx + 2] = Math.round(bBuf[p]);
        }

        ctx.putImageData(imgData, 0, 0);
        const cleanUrl = canvas.toDataURL('image/png');
        cleanedHeroCache.set(src, cleanUrl);
        resolve(cleanUrl);
      } catch {
        resolve(src);
      }
    };

    img.onerror = () => resolve(src);
    img.src = src;
  });
}

export function useCleanHeroPlate(src: string): {
  plateUrl: string;
  isReady: boolean;
} {
  const [plateUrl, setPlateUrl] = useState<string>(
    () => cleanedHeroCache.get(src) ?? src
  );
  const [isReady, setIsReady] = useState<boolean>(() =>
    cleanedHeroCache.has(src)
  );

  useEffect(() => {
    let cancelled = false;
    buildCleanHeroPlate(src).then((clean) => {
      if (cancelled) return;
      setPlateUrl(clean);
      setIsReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return { plateUrl, isReady };
}
