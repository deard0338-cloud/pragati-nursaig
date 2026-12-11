interface OptimizedImageProps {
  basePath?: string;
  src?: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low';
  decoding?: 'async' | 'sync' | 'auto';
}

export function OptimizedImage({
  basePath,
  src,
  alt,
  width,
  height,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1280px',
  className = '',
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
}: OptimizedImageProps) {
  const base = basePath || (src ? src.replace(/\.(jpg|jpeg|png|webp)$/i, '') : '');
  const fallbackSrc = src || `${base}.jpg`;

  return (
    <picture className="contents">
      <source
        type="image/webp"
        srcSet={`${base}-640w.webp 640w, ${base}-1280w.webp 1280w`}
        sizes={sizes}
      />
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  );
}
