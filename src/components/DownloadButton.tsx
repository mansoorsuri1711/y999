import Link from 'next/link';
import { DOWNLOAD_APP_URL } from '@/lib/constants';

type DownloadButtonProps = {
  label?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Override destination (e.g. "/" on the download page) */
  href?: string;
};

const sizeClasses = {
  sm: 'px-6 py-3 text-sm',
  md: 'px-8 py-4 text-base md:text-lg',
  lg: 'px-10 py-5 text-lg md:text-xl',
};

const iconSizeClasses = {
  sm: 'p-1.5',
  md: 'p-2',
  lg: 'p-2.5',
};

const svgSizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

const buttonClass = (size: 'sm' | 'md' | 'lg', className: string) =>
  `download-btn inline-flex items-center justify-center gap-3 rounded-full border-2 border-[#4ADE80] bg-[#06100A] text-white font-semibold hover:bg-[#22C55E]/15 transition-all group ${sizeClasses[size]} ${className}`;

function DownloadIcon({ size }: { size: 'sm' | 'md' | 'lg' }) {
  return (
    <span
      className={`download-icon flex-shrink-0 rounded-full bg-[#F59E0B] group-hover:scale-110 transition-transform ${iconSizeClasses[size]}`}
    >
      <svg
        className={svgSizeClasses[size]}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
    </span>
  );
}

export default function DownloadButton({
  label = 'DOWNLOAD NOW',
  className = '',
  size = 'md',
  href,
}: DownloadButtonProps) {
  const destination = href ?? DOWNLOAD_APP_URL;
  const isInternal = destination.startsWith('/');

  const content = (
    <>
      <span>{label}</span>
      <DownloadIcon size={size} />
    </>
  );

  if (isInternal) {
    return (
      <Link
        href={destination}
        aria-label="Go to Y999 homepage to download"
        className={buttonClass(size, className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href={destination}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Y999 APK for Android"
      className={buttonClass(size, className)}
    >
      {content}
    </a>
  );
}
