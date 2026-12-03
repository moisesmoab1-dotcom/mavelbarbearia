import {useState} from 'react';
import {Scissors} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  onClick?: () => void;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  onClick,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0F0F12] via-[#09090B] to-[#14110A] border border-[#C9A34A]/20 p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-full border border-[#C9A34A]/40 flex items-center justify-center text-[#C9A34A]">
          <Scissors className="w-5 h-5" />
        </div>
        <span className="text-xs tracking-[0.16em] uppercase text-[#C9A34A]/80 font-medium">
          Mavel Barbearia
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0A0A0C] ${containerClassName}`}>
      {!isLoaded && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#0C0C0E] to-[#12100B] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        onClick={onClick}
        className={`${className} transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
