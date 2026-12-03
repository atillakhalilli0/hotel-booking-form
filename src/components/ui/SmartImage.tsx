import React, { useState } from 'react';
import { TbPhotoOff } from 'react-icons/tb';
import type { ImageAsset } from '../../lib/images';

interface SmartImageProps {
  asset: ImageAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectClassName?: string;
  darkOverlay?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  asset,
  className = '',
  imgClassName = '',
  priority = false,
  aspectClassName = 'aspect-[16/10]',
  darkOverlay = true,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-surface-2 ${aspectClassName} ${className}`}
    >
      {!loaded && !errored && (
        <div
          className="absolute inset-0 skeleton-shimmer"
          aria-hidden="true"
        />
      )}

      {errored ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface-2 text-text-muted p-4 text-center">
          <TbPhotoOff className="w-7 h-7 opacity-70" aria-hidden="true" />
          <span className="text-xs font-medium max-w-[22ch] line-clamp-2">
            {asset.alt.split(' - ')[0]}
          </span>
        </div>
      ) : (
        <img
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={[
            'w-full h-full object-cover transition-all duration-500',
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]',
            'dark:brightness-[0.88] dark:contrast-[1.04]',
            imgClassName,
          ].join(' ')}
        />
      )}

      {darkOverlay && !errored && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent dark:from-black/50"
          aria-hidden="true"
        />
      )}
    </div>
  );
};
