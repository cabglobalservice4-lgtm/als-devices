import { cx } from '@/lib/format';

/**
 * Wordmark provisoire — remplacer par le logo officiel ALS Devices (SVG) si disponible.
 * `dark` : version pour fond coloré ou foncé (pastille blanche, texte blanc).
 */
export default function Logo({ dark = false, className = '' }) {
    return (
        <span className={cx('inline-flex items-center gap-2 leading-none', className)}>
            <span className={cx('grid h-8 place-items-center rounded-[5px] px-1.5 font-display text-[22px] font-black tracking-tight', dark ? 'bg-white text-als' : 'bg-als text-white')} style={{ fontVariationSettings: "'wdth' 62" }}>
                ALS
            </span>
            <span className={cx('text-[15px] font-bold tracking-tight', dark ? 'text-white' : 'text-ink')}>
                Devices
            </span>
        </span>
    );
}
