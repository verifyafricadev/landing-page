import { useState } from 'react';

type SafeImageProps = React.ImgHTMLAttributes<HTMLImageElement>;

/**
 * SafeImage — a thin, bulletproof wrapper around a native <img>.
 *
 * Why it looks like this (learned the hard way):
 *
 * 1. The image is ALWAYS rendered and NEVER hidden behind an onLoad gate.
 *    Hiding it means a cached image (whose load event already fired before React
 *    subscribed) stays invisible forever and only the placeholder shows.
 *
 * 2. There is NO remount/retry loop. Re-mounting the <img> on a timer cancels
 *    the browser's in-flight request before an on-demand image can finish
 *    generating, so it re-requests the same source forever and never settles.
 *    A single request is exactly what the working images on this site use, and
 *    it lets slow / freshly-generated images resolve normally.
 *
 * 3. A subtle background sits behind the image so there is never a flash of
 *    nothing while it paints. A small icon only appears if the image truly
 *    fails to load.
 */
export default function SafeImage({
  src,
  alt,
  className,
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gray-100">
      <img
        src={src}
        alt={alt || ''}
        onLoad={() => setFailed(false)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover object-top ${className || ''}`.trim()}
        {...rest}
      />

      {failed && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-10 h-10 flex items-center justify-center text-gray-300">
            <i className="ri-image-line text-2xl" />
          </div>
        </div>
      )}
    </div>
  );
}