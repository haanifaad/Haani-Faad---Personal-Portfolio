import { lazy, Suspense } from 'react';
import type { Ambient3DSceneProps } from './Ambient3DScene';

const LazyScene = lazy(() => import('./Ambient3DScene'));

export function LazyAmbient3DScene(props: Ambient3DSceneProps) {
  return (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className={`relative flex items-center justify-center rounded-3xl ${
            props.className ?? 'h-[260px] sm:h-[300px] w-full'
          }`}
        >
          <div className="h-32 w-32 rounded-3xl rotate-12 glass-float opacity-70" />
        </div>
      }
    >
      <LazyScene {...props} />
    </Suspense>
  );
}
