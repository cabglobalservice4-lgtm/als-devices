import forms from '@tailwindcss/forms';

/**
 * Charte ALS : noir, rouge, blanc.
 * Une seule famille (Archivo, axe de largeur) : condensée pour les titres
 * et les prix, comme une enseigne de boutique ; largeur normale pour le texte.
 */
const archivo = ['"Archivo Variable"', 'system-ui', 'sans-serif'];

export default {
    content: [
        './index.html',
        './src/**/*.{js,jsx}',
    ],
    theme: {
        extend: {
            colors: {
                // Texte et blocs foncés : bleu-noir
                ink: { DEFAULT: '#0D1428', 800: '#151D36', 700: '#232C4A', 600: '#3A4466' },
                // Couleur principale : bleu vif
                als: { DEFAULT: '#3452FF', dark: '#1B3BE6', light: '#E6ECFF' },
                // Bleu nuit : barre du haut, boutons secondaires foncés
                navy: { DEFAULT: '#000072', light: '#1A1A8C' },
                // Jaune : bons plans
                deal: { DEFAULT: '#FFD61E', dark: '#F2C200' },
                // Rouge : remises, erreurs, indisponible
                sale: { DEFAULT: '#E11D48', dark: '#BE123C', light: '#FFF1F2' },
                // Gris-bleu clair : fond des photos produit et des blocs
                bone: { DEFAULT: '#F3F5FB', 200: '#E4E8F3', 300: '#CDD3E3' },
                graphite: '#4A5470',
                ok: '#137A52',
            },
            fontFamily: {
                display: archivo,
                sans: archivo,
                mono: archivo,
            },
            letterSpacing: { tightest: '-0.015em' },
            boxShadow: {
                tag: '0 1px 2px rgba(0,0,0,.08), 0 18px 40px -18px rgba(0,0,0,.35)',
            },
            keyframes: {
                swing: { '0%': { transform: 'rotate(7deg)' }, '60%': { transform: 'rotate(1deg)' }, '100%': { transform: 'rotate(3deg)' } },
                rise: { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'none' } },
            },
            animation: {
                rise: 'rise .35s cubic-bezier(.2,.7,.2,1) both',
                swing:'swing .9s cubic-bezier(.2,.7,.2,1) .15s both',
            },
        },
    },
    plugins: [forms],
};
