import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  decoding = 'async',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center bg-[#E7DCCB]/50 p-6 text-center text-[#5A534A]"
        role="img"
        aria-label={alt}
      >
        <Scissors className="mb-2 h-6 w-6 text-[#B99B69]" strokeWidth={1.3} aria-hidden="true" />
        <span className="font-serif text-lg text-[#182631]">Dog Trio</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
