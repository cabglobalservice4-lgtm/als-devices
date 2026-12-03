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
                // Texte et blocs foncés : anthracite (le gris du logo, en profond)
                ink: { DEFAULT: '#17171B', 800: '#202026', 700: '#2E2E36', 600: '#45454F' },
                // Couleur principale : le rouge du logo DigitALS
                als: { DEFAULT: '#D3141B', dark: '#AE0F15', light: '#FDECEC' },
                // Anthracite : barre du haut, pied de page, blocs sombres
                navy: { DEFAULT: '#1F1F24', light: '#2B2B32' },
                // Jaune : bons plans, accents sur fond rouge ou sombre
                deal: { DEFAULT: '#FFC72C', dark: '#F2B400' },
                // Remises, erreurs, indisponible (rouge framboise, distinct du rouge marque)
                sale: { DEFAULT: '#E0115F', dark: '#B30C4B', light: '#FFF0F5' },
                // Teintes douces pour rythmer les sections
                blush: '#FFF3EE',
                cream: '#FFF8E6',
                // Gris clair : fond des photos produit et des blocs
                bone: { DEFAULT: '#F4F4F5', 200: '#E6E6E9', 300: '#CFCFD4' },
                graphite: '#5C5C66',
                ok: '#138A52',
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
