-- Insert product images from Supabase Storage

-- Delete existing images first
DELETE FROM product_images WHERE product_id IN (
  SELECT id FROM products WHERE slug IN (
    'kelmu-rovimo-sakes',
    'lengvu-medziagu-kausas',
    'akmenu-kausas',
    'uztraukiamo-konteinerio-remas-su-jurinio-konteinerio-uzraktais',
    'sniego-stumdytuvas',
    'isverciarmas-konteineris',
    'kausai-skirti-lengvoms-medziagoms-sniegui',
    'atv-towed-sand-gravel-spreader'
  )
);

-- Kelmų rovimo šakės
INSERT INTO product_images (product_id, url, "order")
SELECT
  p.id,
  url,
  ROW_NUMBER() OVER () - 1 as "order"
FROM products p
CROSS JOIN (
  VALUES
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams1.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams2.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams3.jpg')
) AS images(url)
WHERE p.slug = 'kelmu-rovimo-sakes';

-- Lengvų medžiagų kaušas
INSERT INTO product_images (product_id, url, "order")
SELECT
  p.id,
  url,
  ROW_NUMBER() OVER () - 1 as "order"
FROM products p
CROSS JOIN (
  VALUES
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas1.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas2.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas3.jpg')
) AS images(url)
WHERE p.slug = 'lengvu-medziagu-kausas';

-- Akmenų kaušas
INSERT INTO product_images (product_id, url, "order")
SELECT
  p.id,
  url,
  ROW_NUMBER() OVER () - 1 as "order"
FROM products p
CROSS JOIN (
  VALUES
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/akmenukausas1.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/akmenukausas2.jpg')
) AS images(url)
WHERE p.slug = 'akmenu-kausas';

-- Užtraukiamo konteinerio rėmas
INSERT INTO product_images (product_id, url, "order")
SELECT
  p.id,
  url,
  ROW_NUMBER() OVER () - 1 as "order"
FROM products p
CROSS JOIN (
  VALUES
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais1.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais2.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais3.jpg')
) AS images(url)
WHERE p.slug = 'uztraukiamo-konteinerio-remas-su-jurinio-konteinerio-uzraktais';

-- Sniego stumdytuvas
INSERT INTO product_images (product_id, url, "order")
SELECT
  p.id,
  url,
  ROW_NUMBER() OVER () - 1 as "order"
FROM products p
CROSS JOIN (
  VALUES
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sniegostumdytuvas1.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sniegostumdytuvas2.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sniegostumdytuvas3.jpg')
) AS images(url)
WHERE p.slug = 'sniego-stumdytuvas';

-- Išverčiamas konteineris
INSERT INTO product_images (product_id, url, "order")
SELECT
  p.id,
  url,
  ROW_NUMBER() OVER () - 1 as "order"
FROM products p
CROSS JOIN (
  VALUES
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/isverciamaskonteineris1.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/isverciamaskonteineris2.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/isverciamaskonteineris3.jpg')
) AS images(url)
WHERE p.slug = 'isverciarmas-konteineris';

-- Kaušai skirti lengvoms medžiagoms
INSERT INTO product_images (product_id, url, "order")
SELECT
  p.id,
  url,
  ROW_NUMBER() OVER () - 1 as "order"
FROM products p
CROSS JOIN (
  VALUES
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/kausaiskirtilengvomsmedziagoms1.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/kausaiskirtilengvomsmedziagoms2.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/kausaiskirtilengvomsmedziagoms3.jpg')
) AS images(url)
WHERE p.slug = 'kausai-skirti-lengvoms-medziagoms-sniegui';

-- ATV tempiamas barstytuvas
INSERT INTO product_images (product_id, url, "order")
SELECT
  p.id,
  url,
  ROW_NUMBER() OVER () - 1 as "order"
FROM products p
CROSS JOIN (
  VALUES
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas4.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas5.jpg'),
    ('https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas6.jpg')
) AS images(url)
WHERE p.slug = 'atv-towed-sand-gravel-spreader';
