import { Link, usePage } from '@/lib/kit';
import ShopLayout from '@/Layouts/ShopLayout';
import Seo from '@/Components/Seo';
import ProductCard from '@/Components/ProductCard';
import DeviceArt from '@/Components/DeviceArt';
import Icon, { WhatsAppGlyph } from '@/Components/Icon';
import { BatteryMeter, GRADE_NAME, GRADE_SCORE, GradeStamp } from '@/Components/Badges';
import { cx, useMoney, waLink } from '@/lib/format';
import { route } from '@/lib/routes';

// Teintes douces pour rythmer les tuiles « Rayons »
const TINTS = ['bg-als-light', 'bg-cream', 'bg-bone', 'bg-blush', 'bg-[#EEF6F1]'];
// Pastilles colorées des promesses
const PROMISE_TONES = {
    cash: 'bg-cream text-[#9A6B00]',
    truck: 'bg-als-light text-als',
    shield: 'bg-[#E7F5EE] text-ok',
    chat: 'bg-bone text-ink',
};

const checks = ['Écran et tactile', 'Batterie', 'Caméras', 'Réseau et Wi-Fi', 'Haut-parleurs', 'Face ID / empreinte'];

const grades = [
    ['A', 'Aucune trace visible à 30 cm. Le bon choix pour offrir.'],
    ['B', 'Micro-rayures légères, invisibles écran allumé.'],
    ['C', 'Traces d\'usage visibles. Le meilleur prix, même garantie.'],
];

const included = [
    'Garantie écrite : 6 mois sur le reconditionné, jusqu\'à 12 mois sur le neuf',
    '7 jours pour changer d\'avis',
    'Chargeur et câble fournis',
    'Débloqué, compatible tous opérateurs',
    'Testé sur 40 points par nos techniciens',
    'Facture à votre nom',
];

const faq = [
    ['Qu\'est-ce qu\'un téléphone reconditionné ?', 'Un appareil d\'occasion vérifié, nettoyé et remis en état par nos techniciens. Il passe 40 contrôles (écran, batterie, caméras, réseau…) avant d\'être mis en vente, et il est garanti comme un neuf.'],
    ['Que veut dire la note sur 10 ?', 'Elle décrit uniquement l\'aspect extérieur : 9/10 sans trace visible, 8/10 avec de légères micro-rayures, 7/10 avec des traces d\'usage. Le fonctionnement est le même quelle que soit la note.'],
    ['Que couvre la garantie ?', 'Les pannes de fonctionnement : nous réparons ou remplaçons l\'appareil. La durée est écrite sur votre facture, et le détail sur la page Retours et garantie.'],
    ['Le téléphone est-il débloqué ?', 'Oui. Nos téléphones sont débloqués et acceptent la carte SIM de n\'importe quel opérateur.'],
    ['Et si je change d\'avis ?', 'Vous avez 7 jours après la réception pour nous le rapporter dans son état d\'origine. On vous rembourse ou on l\'échange.'],
    ['Comment revendre mon téléphone ?', 'Envoyez-nous le modèle, la capacité et des photos sur WhatsApp. On vous fait une offre, et vous pouvez l\'utiliser comme remise sur votre prochain appareil.'],
];

export default function Home({ featured, refurbished, deals = [], budget = [], budgetMax = 150000, shopBrands = [], categories, reviews }) {
    const { shop } = usePage().props;
    const money = useMoney();
    const hero = deals[0] ?? refurbished[0] ?? featured[0];
    const sellText = 'Bonjour DigitALS Devices, je veux revendre mon téléphone. Modèle : , capacité : , état : ';

    return (
        <ShopLayout>
            <Seo
                description="DigitALS Devices : smartphones, tablettes, ordinateurs et objets connectés neufs et reconditionnés à Dakar. Testés, garantis, livrés en 24 h, paiement à la livraison."
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'Store',
                    name: shop.name,
                    url: shop.url,
                    telephone: shop.phone,
                    email: shop.email,
                    address: shop.address,
                    openingHours: shop.hours,
                }}
            />

            {/* Bandeau jaune des bons plans */}
            {deals.length > 0 && (
                <div className="bg-deal text-ink">
                    <div className="container-als flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
                        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <span className="font-display text-3xl font-black leading-none tracking-tight md:text-4xl">Bons plans du moment</span>
                            <span className="text-[15px]">Reconditionnés en promotion, en stock maintenant.</span>
                        </p>
                        <a href="#bons-plans" className="btn bg-navy text-white hover:bg-navy-light">Voir les bons plans</a>
                    </div>
                </div>
            )}

            {/* HERO : aplat bleu + fiche de contrôle accrochée comme une étiquette */}
            <section className="overflow-hidden bg-als text-white">
                <div className="container-als grid items-center gap-y-14 pb-20 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-x-10 lg:pb-24">
                    <div className="lg:col-span-7">
                        <p className="mb-6 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg bg-white/10 px-4 py-2.5">
                            <span className="text-[15px] font-extrabold uppercase tracking-[0.08em]">Alassane Sylla Conseil</span>
                            <span className="text-[15px] italic text-deal">Votre mobile, notre expertise.</span>
                        </p>
                        <h1 className="h-display text-[72px] sm:text-[104px] lg:text-[124px]">
                            Le bon appareil. Contrôlé. Garanti.
                        </h1>
                        <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/90">
                            Achetez un téléphone testé par nos techniciens, ou revendez l'ancien. L'état réel, la note sur 10 et la garantie sont écrits sur chaque fiche.
                        </p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link href={route('catalog.index')} className="btn bg-white px-7 py-4 text-base text-ink hover:bg-deal">Acheter un téléphone</Link>
                            <a href={waLink(shop.whatsapp, sellText)} target="_blank" rel="noopener" className="btn border-2 border-white px-7 py-4 text-base text-white hover:bg-white hover:text-ink">Revendre le mien</a>
                        </div>
                        <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-white/90">
                            <li className="flex items-center gap-2"><Icon name="check" className="h-4 w-4" strokeWidth={3} />7 jours pour changer d'avis</li>
                            <li className="flex items-center gap-2"><Icon name="check" className="h-4 w-4" strokeWidth={3} />Chargeur et câble fournis</li>
                            <li className="flex items-center gap-2"><Icon name="check" className="h-4 w-4" strokeWidth={3} />Paiement à la livraison</li>
                        </ul>
                    </div>

                    {hero && (
                        <div className="lg:col-span-5">
                            <Link href={route('products.show', hero.slug)} className="group relative mx-auto block max-w-[360px] pt-16">
                                {/* Ficelle */}
                                <span className="absolute left-1/2 top-0 h-[78px] w-px origin-bottom -translate-x-1/2 bg-white/70" aria-hidden />
                                <div className="relative origin-top rotate-[3deg] animate-swing rounded-xl bg-white p-5 text-ink shadow-tag transition-transform duration-300 group-hover:rotate-0">
                                    {/* Œillet */}
                                    <span className="absolute left-1/2 top-3 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-als ring-[5px] ring-bone-200" aria-hidden />
                                    <div className="mt-6 flex items-start justify-between gap-3 border-b-2 border-ink pb-3">
                                        <div>
                                            <p className="text-[13px] font-semibold text-graphite">Fiche de contrôle DigitALS</p>
                                            <p className="mt-0.5 font-display text-3xl font-black leading-none tracking-tight">{hero.name}</p>
                                        </div>
                                        <GradeStamp grade={hero.grade || 'N'} />
                                    </div>
                                    <div className="relative my-4 aspect-[5/3] rounded-lg bg-bone">
                                        {hero.image
                                            ? <img src={hero.image} alt={hero.name} className="h-full w-full object-contain p-4 mix-blend-multiply" />
                                            : <div className="h-full p-4"><DeviceArt type={hero.category_icon} color={hero.colors?.[0]?.hex} /></div>}
                                    </div>
                                    <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                                        {checks.map((c) => (
                                            <li key={c} className="flex items-center gap-1.5 text-[13px]"><Icon name="check" className="h-3.5 w-3.5 text-ok" strokeWidth={3} />{c}</li>
                                        ))}
                                    </ul>
                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-dashed border-bone-300 pt-4">
                                        {hero.battery_health ? <BatteryMeter value={hero.battery_health} /> : <span className="text-[13px] font-semibold text-graphite">{hero.storages?.join(', ')}</span>}
                                        <span className="font-display text-3xl font-black leading-none tracking-tight">{money(hero.price)}</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* BONS PLANS */}
            {deals.length > 0 && (
                <section id="bons-plans" className="container-als mt-16 scroll-mt-24">
                    <SectionHead title="Bons plans du moment" note="Les plus fortes baisses de prix, en stock maintenant." href={route('catalog.index', { condition: 'refurbished' })} link="Tout voir" />
                    <ProductGrid products={deals} />
                </section>
            )}

            {/* PAR MARQUE */}
            {shopBrands.length > 0 && (
                <section className="container-als mt-20">
                    <SectionHead title="Par marque" />
                    <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {shopBrands.slice(0, 8).map((b) => (
                            <Link key={b.slug} href={route('catalog.index', { brand: [b.slug] })}
                                className="group flex min-h-32 flex-col justify-between rounded-xl bg-ink p-5 text-white transition-colors hover:bg-als md:min-h-40">
                                <span className="font-display text-4xl font-black leading-none tracking-tight md:text-5xl">{b.name}</span>
                                <span className="flex items-center justify-between text-sm text-white/70 group-hover:text-white">
                                    {b.count} modèle{b.count > 1 ? 's' : ''}<Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* PETIT BUDGET */}
            {budget.length > 0 && (
                <section className="container-als mt-20">
                    <SectionHead title={`Moins de ${money(budgetMax)}`} note="Des téléphones fiables pour un petit budget, avec la même garantie." href={route('catalog.category', { category: 'smartphones', max: budgetMax })} link="Tout voir" />
                    <ProductGrid products={budget} />
                </section>
            )}

            {/* RAYONS */}
            <section className="container-als mt-20">
                <SectionHead title="Rayons" href={route('catalog.index')} link="Toute la boutique" />
                <div className="no-scrollbar -mx-4 mt-6 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-5 md:px-0">
                    {categories.map((c, i) => (
                        <Link key={c.slug} href={route('catalog.category', c.slug)}
                            className={`group flex w-40 shrink-0 snap-start flex-col rounded-xl p-4 transition hover:-translate-y-0.5 hover:shadow-tag md:w-auto ${TINTS[i % TINTS.length]}`}>
                            <div className="mx-auto h-24 w-24 transition duration-500 group-hover:-translate-y-1 md:h-28 md:w-28">
                                <DeviceArt type={c.icon} color="#26262A" />
                            </div>
                            <span className="mt-4 font-display text-2xl font-black leading-none tracking-tight">{c.name}</span>
                            <span className="mt-1 text-[13px] text-graphite">{c.products_count} référence{c.products_count > 1 ? 's' : ''}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* NOTES SUR 10 */}
            <section className="mt-24 bg-blush py-16 md:py-20">
                <div className="container-als grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <h2 className="h-display text-5xl md:text-6xl">La note décrit l'aspect. Le fonctionnement, lui, est parfait.</h2>
                        <p className="mt-5 max-w-md leading-relaxed text-ink/75">Chaque reconditionné passe 40 contrôles avant d'être mis en vente, puis reçoit une note sur 10 selon son état extérieur.</p>
                    </div>
                    <ul className="border-t-2 border-ink lg:col-span-7">
                        {grades.map(([g, d]) => (
                            <li key={g} className="border-b border-bone-300">
                                <Link href={route('catalog.index', { condition: 'refurbished', grade: [g] })} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-5 md:gap-8 md:py-6">
                                    <span className="transition-colors group-hover:text-als"><GradeStamp grade={g} size="lg" /></span>
                                    <span>
                                        <span className="block font-display text-3xl font-black leading-none tracking-tight">{GRADE_NAME[g]}</span>
                                        <span className="mt-1.5 block text-[15px] text-graphite">{d}</span>
                                    </span>
                                    <Icon name="arrow" className="h-5 w-5 transition group-hover:translate-x-1 group-hover:text-als" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* GARANTIE ALS */}
            <section className="container-als mt-20">
                <div className="grid overflow-hidden rounded-xl border-2 border-navy lg:grid-cols-12">
                    <div className="bg-navy p-8 text-white md:p-12 lg:col-span-5">
                        <Icon name="shield" className="h-10 w-10 text-deal" />
                        <h2 className="h-display mt-6 text-5xl md:text-6xl">Inclus avec chaque appareil</h2>
                        <p className="mt-4 max-w-sm text-white/75">Pas d'option cachée : tout ce qui suit est compris dans le prix affiché.</p>
                        <Link href={route('pages.show', 'retours-et-garantie')} className="mt-8 inline-flex text-[15px] font-bold underline decoration-2 underline-offset-4 hover:text-deal">Lire les conditions de garantie</Link>
                    </div>
                    <ul className="grid content-center gap-x-8 gap-y-5 p-8 sm:grid-cols-2 md:p-12 lg:col-span-7">
                        {included.map((t) => (
                            <li key={t} className="flex gap-3 text-[16px] font-medium leading-snug">
                                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ok text-white"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /></span>{t}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ACHETER / REVENDRE */}
            <section className="container-als mt-20">
                <SectionHead title="Acheter ou revendre" />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <Steps
                        title="J'achète"
                        steps={['Choisissez votre appareil et sa note sur 10.', 'Commandez en ligne ou sur WhatsApp, sans créer de compte.', 'Recevez-le en 24 h à Dakar et payez à la livraison.']}
                        action={<Link href={route('catalog.index')} className="btn-red">Voir les téléphones</Link>}
                    />
                    <Steps
                        title="Je revends"
                        tone="sell"
                        steps={['Envoyez-nous le modèle et des photos sur WhatsApp.', 'Recevez notre offre de reprise.', 'Encaissez-la ou déduisez-la de votre prochain achat.']}
                        action={<a href={waLink(shop.whatsapp, sellText)} target="_blank" rel="noopener" className="btn-wa"><WhatsAppGlyph className="h-5 w-5" /> Demander une offre</a>}
                    />
                </div>
            </section>

            {/* PROMESSES */}
            <section className="container-als mt-24">
                <div className="grid gap-x-8 gap-y-10 border-t-2 border-ink pt-10 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        ['cash', 'Payez à la réception', 'En espèces, par Wave ou Orange Money, au moment de la livraison.'],
                        ['truck', 'Livré en 24 h', 'Partout à Dakar. Comptez 48 h pour les régions.'],
                        ['shield', 'Garanti et facturé', 'Une facture et une garantie écrite à chaque achat.'],
                        ['chat', 'Un humain répond', 'Conseil avant et après l\'achat, sur WhatsApp.'],
                    ].map(([icon, t, d]) => (
                        <div key={t}>
                            <span className={`grid h-14 w-14 place-items-center rounded-2xl ${PROMISE_TONES[icon]}`}><Icon name={icon} className="h-7 w-7" /></span>
                            <h3 className="mt-4 font-display text-2xl font-black leading-none tracking-tight">{t}</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-graphite">{d}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* AVIS (affichés seulement s'il y a de vrais avis saisis dans le back-office) */}
            {reviews.length > 0 && (
                <section className="container-als mt-24">
                    <SectionHead title="Ils nous ont fait confiance" />
                    <div className="no-scrollbar -mx-4 mt-8 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:px-0">
                        {reviews.map((r, i) => (
                            <figure key={i} className="w-[85%] shrink-0 snap-start border-l-4 border-als bg-cream p-6 md:w-auto">
                                <div className="flex gap-0.5 text-deal-dark" aria-label={`${r.rating} sur 5`}>{Array.from({ length: r.rating }).map((_, k) => <Icon key={k} name="star" className="h-4 w-4 fill-current" />)}</div>
                                <blockquote className="mt-4 text-[17px] leading-relaxed">« {r.body} »</blockquote>
                                <figcaption className="mt-5 text-sm font-semibold">{r.author}{r.city && <span className="font-normal text-graphite">, {r.city}</span>}</figcaption>
                            </figure>
                        ))}
                    </div>
                </section>
            )}

            {/* FAQ */}
            <section className="container-als mt-24 grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <h2 className="h-display text-5xl md:text-6xl">Questions fréquentes</h2>
                    <p className="mt-4 text-graphite">Une autre question ? Écrivez-nous, un conseiller répond.</p>
                    <a href={waLink(shop.whatsapp, 'Bonjour DigitALS Devices, j\'ai une question.')} target="_blank" rel="noopener" className="btn-ghost mt-6">Poser ma question</a>
                </div>
                <div className="border-t-2 border-ink lg:col-span-8">
                    {faq.map(([q, a]) => (
                        <details key={q} className="group border-b border-bone-200">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                                {q}
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-bone transition group-open:rotate-45 group-open:bg-ink group-open:text-white"><Icon name="plus" className="h-4 w-4" /></span>
                            </summary>
                            <p className="max-w-2xl pb-6 leading-relaxed text-ink/75">{a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* CONSEIL WHATSAPP */}
            <section className="container-als mt-20">
                <div className="grid items-end gap-8 rounded-xl bg-navy p-8 text-white md:grid-cols-[1fr_auto] md:p-14">
                    <div>
                        <h2 className="h-display max-w-2xl text-5xl md:text-7xl">Pas sûr du modèle ? Demandez-nous.</h2>
                        <p className="mt-4 max-w-xl text-white/75">Donnez-nous votre budget et votre usage : on vous propose deux ou trois appareils adaptés, en stock.</p>
                    </div>
                    <a href={waLink(shop.whatsapp, 'Bonjour DigitALS Devices, je cherche un appareil. Mon budget : ')} target="_blank" rel="noopener" className="btn-wa px-7 py-4 text-base">
                        <WhatsAppGlyph className="h-5 w-5" /> Demander conseil sur WhatsApp
                    </a>
                </div>
            </section>
        </ShopLayout>
    );
}

function SectionHead({ title, note, href, link }) {
    return (
        <div className="flex items-end justify-between gap-4">
            <div>
                <h2 className="h-display text-5xl md:text-6xl">{title}</h2>
                {note && <p className="mt-3 text-graphite">{note}</p>}
            </div>
            {href && <Link href={href} className="hidden shrink-0 text-[15px] font-bold underline decoration-2 underline-offset-4 hover:text-als sm:inline">{link}</Link>}
        </div>
    );
}

function Steps({ title, steps, action, tone = 'buy' }) {
    const t = tone === 'buy' ? { box: 'bg-als-light', num: 'bg-als' } : { box: 'bg-[#EEF6F1]', num: 'bg-ok' };
    return (
        <div className={`flex flex-col rounded-xl p-7 md:p-9 ${t.box}`}>
            <h3 className="font-display text-4xl font-black leading-none tracking-tight">{title}</h3>
            <ol className="mt-6 space-y-4">
                {steps.map((s, i) => (
                    <li key={s} className="flex gap-4">
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-md font-bold text-white ${t.num}`}>{i + 1}</span>
                        <span className="pt-1 text-[16px] leading-snug">{s}</span>
                    </li>
                ))}
            </ol>
            <div className="mt-8">{action}</div>
        </div>
    );
}

/**
 * Grille produits. Avec 5 ou 9 articles, le premier passe en grand format
 * pour que la grille tombe juste (pas d'article orphelin en fin de ligne).
 */
function ProductGrid({ products }) {
    const big = products.length === 5 || products.length === 9;
    return (
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
            {products.map((p, i) => (
                <ProductCard key={p.id} product={p} priority={i < 2} feature={big && i === 0}
                    className={cx(big && i === 0 && 'col-span-2 lg:row-span-2')} />
            ))}
        </div>
    );
}
