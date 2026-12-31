// Reusable brand bits: tri-stripe, drops and the official logo.
//
// LOGO: /public/brand/aakruti-logo.svg is the owner's Illustrator export (Aakruti Logo.ai),
// cropped to the artwork and otherwise untouched. aakruti-logo-white.svg is the reversed version
// for Ink backgrounds (white wordmark, drops keep their colours). Never re-type or recolour it.

export function TriStripe({ className = "", width = 132 }: { className?: string; width?: number }) {
  return (
    <span className={`tri-stripe ${className}`} style={{ width }} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

export function Drops({ size = 10, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-end gap-[3px] ${className}`} aria-hidden="true">
      <i className="drop block bg-aakruti-yellow" style={{ width: size, height: size }} />
      <i className="drop block bg-aakruti-orange" style={{ width: size, height: size }} />
      <i className="drop block bg-aakruti-teal" style={{ width: size, height: size }} />
    </span>
  );
}

// logo artwork is 876 x 336 (2.607 : 1); CLAUDE.md keeps it at 120px wide or more with "branding"
const LOGO_RATIO = 876 / 336;

export function BrandMark({ inverse = false, width = 128, className = "" }: { inverse?: boolean; width?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={inverse ? "/brand/aakruti-logo-white.svg" : "/brand/aakruti-logo.svg"}
      alt="Aakruti Branding"
      width={width}
      height={Math.round(width / LOGO_RATIO)}
      decoding="async"
      className={`block h-auto max-w-none ${className}`}
      style={{ width }}
    />
  );
}

const dropColor = {
  yellow: "bg-aakruti-yellow",
  orange: "bg-aakruti-orange",
  teal: "bg-aakruti-teal",
} as const;
export type DropColor = keyof typeof dropColor;
export const dropBg = (c: DropColor) => dropColor[c];
export const cycle: DropColor[] = ["yellow", "orange", "teal"];

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.44 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.04.68C5.78.68.68 5.77.68 12.04c0 2 .52 3.96 1.52 5.68L.59 23.6l6.02-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.32-8.03z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2C16.500 2.100 15.600 2 14.700 2 11.900 2 10.200 3.700 10.200 6.400v2.100H7.200V12h3v10H14V12h2.800l.5-3.500H14z" />
    </svg>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
