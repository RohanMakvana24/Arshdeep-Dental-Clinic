'use client';

import { useEffect, useRef } from 'react';

export default function DentalScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    if (!canvas.getContext('webgl2', { alpha: true, antialias: true })) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import('./dental-renderer').then(({ mountScene }) => {
      if (!cancelled) dispose = mountScene(canvas);
    }).catch(() => canvas.removeAttribute('data-ready'));
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return <canvas ref={ref} className="dental-scene" aria-hidden="true" />;
}
