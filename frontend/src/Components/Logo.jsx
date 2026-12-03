import { cx } from '@/lib/format';

/** Rouge du logo DigitALS Devices. */
export const BRAND_RED = '#D3141B';

/** Le symbole seul : deux « D » entrelacés dans un rond rouge. */
export function LogoMark({ className = 'h-9 w-9' }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
            <circle cx="32" cy="32" r="32" fill={BRAND_RED} />
            <g fill="none" stroke="#fff" strokeWidth="4.5" strokeLinejoin="round">
                <path d="M15 15h9a11 11 0 0 1 0 22h-9z" />
                <path d="M27 27h9a11 11 0 0 1 0 22h-9z" />
            </g>
        </svg>
    );
}

/**
 * Logo DigitALS Devices (symbole + nom sur deux lignes).
 * `dark` : sur fond coloré ou foncé, le logo est posé sur une pastille blanche
 * pour garder ses couleurs d'origine.
 */
export default function Logo({ dark = false, large = false, className = '' }) {
    return (
        <span className={cx('inline-flex flex-col items-start gap-1 leading-none', dark && 'rounded-lg bg-white px-2 py-1', className)}>
            <span className="inline-flex items-center gap-1.5">
                <LogoMark className={large ? "h-12 w-12" : "h-8 w-8"} />
                <span className="flex flex-col font-bold tracking-tight text-[#6B6B6B]" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <span className={cx(large ? "text-[22px]" : "text-[15px]", "leading-[0.95]")}>Digit<span style={{ color: BRAND_RED }}>ALS</span></span>
                    <span className={cx(large ? "text-[22px]" : "text-[15px]", "leading-[0.95]")}>Devices</span>
                </span>
            </span>
            <span className={cx("whitespace-nowrap font-semibold uppercase tracking-[0.14em] text-[#6B6B6B]", large ? "text-[11.5px]" : "text-[8.5px]")}>
                Vente <span style={{ color: BRAND_RED }}>•</span> Assistance <span style={{ color: BRAND_RED }}>•</span> Conseil
            </span>
        </span>
    );
}
