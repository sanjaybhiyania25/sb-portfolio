import React, { useState } from 'react';
import { Monitor } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function PortfolioImage({
  src,
  alt,
  className,
  imgClassName,
  fallbackTitle,
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn('relative overflow-hidden bg-secondary', className)}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-secondary to-muted p-6 text-center text-muted-foreground">
          <Monitor className="h-6 w-6 opacity-60" />
          <span className="text-xs font-medium">{fallbackTitle || alt}</span>
        </div>
      )}
    </div>
  );
}
