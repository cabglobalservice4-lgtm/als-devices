-- Catalogue de 18 smartphones reconditionnés (iPhone, Samsung, Google Pixel, Motorola).
-- Prix convertis depuis des prix en dollars canadiens au taux approximatif 1 $ CA = 430 FCFA,
-- arrondis au millier. À AJUSTER : prix et stock réels de la boutique.
-- Grades : 9-10/10 → A, 8/10 → B, 7/10 et « Économique » (pièces remplacées) → C.
-- Rejouable sans doublon (on conflict do nothing).

insert into public.als_brands (name, slug) values ('Google', 'google'), ('Motorola', 'motorola')
on conflict (slug) do nothing;

with data (name, slug, brand, grade, storage, price, compare_at, featured, note) as (values
  ('iPhone 14',                      'iphone-14-128-go-reco',            'apple',    'C', '128 Go', 202000, 277000, true,  null),
  ('iPhone 15',                      'iphone-15-128-go-reco',            'apple',    'C', '128 Go', 255000, 360000, true,  null),
  ('Samsung Galaxy S22 Ultra 5G',    'galaxy-s22-ultra-128-go-reco',     'samsung',  'C', '128 Go', 206000, 281000, true,  null),
  ('iPhone 13',                      'iphone-13-128-go-economique',      'apple',    'C', '128 Go', 172000, 247000, true,  'Version économique : certaines pièces ont été remplacées.'),
  ('iPhone SE (2e génération)',      'iphone-se-2020-64-go-reco',        'apple',    'B', '64 Go',   66000, 109000, true,  null),
  ('Samsung Galaxy S24 5G',          'galaxy-s24-128-go-economique',     'samsung',  'C', '128 Go', 202000, 277000, true,  'Version économique : certaines pièces ont été remplacées.'),
  ('Google Pixel 8 5G',              'pixel-8-128-go-reco',              'google',   'B', '128 Go', 159000, 344000, true,  null),
  ('Samsung Galaxy S24 Ultra',       'galaxy-s24-ultra-256-go-reco',     'samsung',  'C', '256 Go', 339000, 483000, true,  null),
  ('Samsung Galaxy S23 Ultra 5G',    'galaxy-s23-ultra-512-go-reco',     'samsung',  'B', '512 Go', 270000, 376000, true,  null),
  ('iPhone 11',                      'iphone-11-64-go-reco',             'apple',    'C', '64 Go',  103000, 178000, true,  null),
  ('Samsung Galaxy S21+ 5G',         'galaxy-s21-plus-256-go-reco',      'samsung',  'A', '256 Go', 150000, 225000, false, null),
  ('Motorola Moto G Power (2021)',   'moto-g-power-2021-64-go-reco',     'motorola', 'B', '64 Go',   55000,   null, false, null),
  ('iPhone 7',                       'iphone-7-32-go-reco',              'apple',    'B', '32 Go',   43000,  86000, false, null),
  ('Samsung Galaxy S21 5G',          'galaxy-s21-128-go-reco',           'samsung',  'B', '128 Go', 133000, 208000, false, null),
  ('iPhone 11 Pro',                  'iphone-11-pro-256-go-economique',  'apple',    'C', '256 Go', 146000, 221000, false, 'Version économique : certaines pièces ont été remplacées.'),
  ('iPhone Xs Max',                  'iphone-xs-max-64-go-reco',         'apple',    'A', '64 Go',  124000, 200000, false, null),
  ('iPhone 8',                       'iphone-8-64-go-reco',              'apple',    'C', '64 Go',   64000, 107000, false, null),
  ('Google Pixel 3 XL',              'pixel-3-xl-64-go-reco',            'google',   'B', '64 Go',   52000,  86000, false, null)
),
ins as (
  insert into public.als_products (category_id, brand_id, name, slug, short_description, description, condition, grade, warranty_months, is_unique, is_featured, is_active)
  select
    (select id from public.als_categories where slug = 'smartphones'),
    (select id from public.als_brands where slug = d.brand),
    d.name, d.slug,
    'Reconditionné, testé par nos techniciens, débloqué tous opérateurs.',
    concat_ws(E'\n\n', d.note, 'Livré avec chargeur et câble. Facture et garantie ALS Devices incluses.'),
    'refurbished', d.grade, 6, true, d.featured, true
  from data d
  on conflict (slug) do nothing
  returning id, slug
)
insert into public.als_product_variants (product_id, sku, storage, price, compare_at_price, stock)
select ins.id, upper('RC-' || ins.slug), d.storage, d.price, d.compare_at::numeric, 1
from ins join data d on d.slug = ins.slug;
