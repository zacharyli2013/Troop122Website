import { assetUrl } from '../lib/base';

interface BsaLogoProps {
  className?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Official Boy Scouts of America emblem supplied by Troop 122.
 * It is used as a decorative brand mark here (the visible text or link label
 * supplies the name), and the source file is kept unfiltered and unstretched.
 */
export function BsaLogo({ className, loading = 'eager' }: BsaLogoProps) {
  return (
    <img
      src={assetUrl('images/bsa-logo.png')}
      width={320}
      height={365}
      alt=""
      aria-hidden="true"
      loading={loading}
      decoding="async"
      className={className ? `bsa-logo ${className}` : 'bsa-logo'}
    />
  );
}
