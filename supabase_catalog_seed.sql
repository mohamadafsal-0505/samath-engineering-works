-- Run this after the categories table exists.
-- Product photos are served from the website's public/catalog directory.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  description TEXT,
  short_description TEXT,
  specifications JSONB DEFAULT '{}'::jsonb,
  image_url TEXT,
  additional_images TEXT[] DEFAULT ARRAY[]::TEXT[],
  price_text TEXT DEFAULT 'Price on Enquiry',
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'products'
      AND policyname = 'Public products read'
  ) THEN
    CREATE POLICY "Public products read"
      ON public.products
      FOR SELECT
      USING (is_active = TRUE);
  END IF;
END
$$;

INSERT INTO public.categories (name, slug, image_url, description, sort_order, is_active)
VALUES
  ('Salon Scissors', 'salon-scissors', '/catalog/photo-001.jpg', 'Professional salon cutting and thinning scissors.', 1, TRUE),
  ('Salon Accessories', 'salon-accessories', '/catalog/photo-002.jpg', 'Combs, applicators, spray bottles, and styling accessories.', 2, TRUE),
  ('Trimmers', 'trimmers', NULL, 'Professional hair and beard trimmers.', 3, TRUE),
  ('Shaving Products', 'shaving-products', '/catalog/photo-004.jpg', 'Shaving creams, gels, and brushes.', 4, TRUE),
  ('Tailoring Scissors', 'tailoring-scissors', '/catalog/photo-030.jpg', 'Multipurpose and tailoring scissors.', 5, TRUE),
  ('Flower Scissors', 'flower-scissors', NULL, 'Floral and garden cutting tools.', 6, TRUE),
  ('Razors & Blades', 'razors-blades', '/catalog/photo-010.jpg', 'Folding razors and barber shavettes.', 7, TRUE),
  ('More Products', 'more-products', NULL, 'Additional salon and grooming products.', 8, TRUE)
ON CONFLICT (slug) DO UPDATE SET
  image_url = EXCLUDED.image_url,
  description = EXCLUDED.description,
  sort_order = EXCLUDED.sort_order,
  is_active = EXCLUDED.is_active;

WITH catalog (slug, name, category_slug, image_url, sort_order) AS (
  VALUES
    ('blue-handle-salon-scissors', 'Blue-Handle Salon Scissors', 'salon-scissors', '/catalog/photo-001.jpg', 1),
    ('hair-dye-applicator-brush', 'Hair Dye Applicator Brush', 'salon-accessories', '/catalog/photo-002.jpg', 2),
    ('navy-handle-cutting-scissors', 'Navy-Handle Cutting Scissors', 'salon-scissors', '/catalog/photo-003.jpg', 3),
    ('non-foaming-shaving-gel-pump', 'Non-Foaming Shaving Gel - Pump Bottle', 'shaving-products', '/catalog/photo-004.jpg', 4),
    ('red-handle-grooming-scissors', 'Red-Handle Grooming Scissors', 'salon-scissors', '/catalog/photo-005.jpg', 5),
    ('dervokare-non-foaming-shaving-gel', 'Dervokare Non-Foaming Shaving Gel', 'shaving-products', '/catalog/photo-006.jpg', 6),
    ('stainless-steel-salon-scissors', 'Stainless Steel Salon Scissors', 'salon-scissors', '/catalog/photo-007.jpg', 7),
    ('purple-handle-salon-scissors', 'Purple-Handle Salon Scissors', 'salon-scissors', '/catalog/photo-008.jpg', 8),
    ('pink-handle-salon-scissors', 'Pink-Handle Salon Scissors', 'salon-scissors', '/catalog/photo-009.jpg', 9),
    ('anju-wood-handle-folding-razor', 'Anju Wood-Handle Folding Razor', 'razors-blades', '/catalog/photo-010.jpg', 10),
    ('anju-professional-shavette-razor', 'Anju Professional Shavette Razor', 'razors-blades', '/catalog/photo-011.jpg', 11),
    ('green-handle-barber-razor', 'Green-Handle Barber Razor', 'razors-blades', '/catalog/photo-012.jpg', 12),
    ('white-handle-folding-razor', 'White-Handle Folding Razor', 'razors-blades', '/catalog/photo-013.jpg', 13),
    ('gold-handle-folding-razor', 'Gold-Handle Folding Razor', 'razors-blades', '/catalog/photo-014.jpg', 14),
    ('tail-comb-with-pin', 'Tail Comb with Pin', 'salon-accessories', '/catalog/photo-015.jpg', 15),
    ('red-handle-barber-razor', 'Red-Handle Barber Razor', 'razors-blades', '/catalog/photo-016.jpg', 16),
    ('fine-tooth-barber-comb', 'Fine-Tooth Barber Comb', 'salon-accessories', '/catalog/photo-017.jpg', 17),
    ('long-tail-styling-comb', 'Long-Tail Styling Comb', 'salon-accessories', '/catalog/photo-018.jpg', 18),
    ('wide-tooth-styling-comb', 'Wide-Tooth Styling Comb', 'salon-accessories', '/catalog/photo-019.jpg', 19),
    ('stainless-thinning-scissors', 'Stainless Thinning Scissors', 'salon-scissors', '/catalog/photo-020.jpg', 20),
    ('barber-pick-comb', 'Barber Pick Comb', 'salon-accessories', '/catalog/photo-021.jpg', 21),
    ('raju-after-shave-cream', 'Raju After-Shave Cream', 'shaving-products', '/catalog/photo-022.jpg', 22),
    ('rat-tail-barber-comb', 'Rat-Tail Barber Comb', 'salon-accessories', '/catalog/photo-023.jpg', 23),
    ('wide-tooth-afro-comb', 'Wide-Tooth Styling Comb', 'salon-accessories', '/catalog/photo-024.jpg', 24),
    ('mg5-hair-wax', 'MG5 Hair Wax', 'salon-accessories', '/catalog/photo-025.jpg', 25),
    ('lifes-nutra-beard-styling-comb', 'Life''s Nutra Beard-Styling Comb', 'salon-accessories', '/catalog/photo-026.jpg', 26),
    ('barber-hair-shaping-comb', 'Barber Hair-Shaping Comb', 'salon-accessories', '/catalog/photo-027.jpg', 27),
    ('moustache-styling-comb', 'Moustache Styling Comb', 'salon-accessories', '/catalog/photo-028.jpg', 28),
    ('lifes-nutra-grooming-comb-kit', 'Life''s Nutra Grooming Comb Kit', 'salon-accessories', '/catalog/photo-029.jpg', 29),
    ('fox-bright-fs003-scissors', 'Fox Bright FS003 Multipurpose Scissors', 'tailoring-scissors', '/catalog/photo-030.jpg', 30),
    ('beard-shaping-comb', 'Beard-Shaping Comb', 'salon-accessories', '/catalog/photo-031.jpg', 31),
    ('fox-bright-fb004-scissors', 'Fox Bright FB004 Multipurpose Scissors', 'tailoring-scissors', '/catalog/photo-032.jpg', 32),
    ('fox-bright-orange-handle-scissors', 'Fox Bright Orange-Handle Scissors', 'tailoring-scissors', '/catalog/photo-033.jpg', 33),
    ('fox-bright-packaged-scissors', 'Fox Bright Packaged Scissors', 'tailoring-scissors', '/catalog/photo-034.jpg', 34),
    ('fox-bright-scissors-retail-pack', 'Fox Bright Scissors - Retail Pack', 'tailoring-scissors', '/catalog/photo-035.jpg', 35),
    ('neocraft-spray-bottle', 'NeoCraft Spray Bottle', 'salon-accessories', '/catalog/photo-036.jpg', 36),
    ('la-leaf-extra-cool-cream', 'La Leaf Extra Cool Cream', 'shaving-products', '/catalog/photo-037.jpg', 37),
    ('fox-bright-scissors-orange-pack', 'Fox Bright Scissors - Orange Pack', 'tailoring-scissors', '/catalog/photo-038.jpg', 38),
    ('fox-bright-fs008-scissors', 'Fox Bright FS008 Multipurpose Scissors', 'tailoring-scissors', '/catalog/photo-039.jpg', 39),
    ('la-leaf-hair-perfume', 'La Leaf Hair Perfume', 'salon-accessories', '/catalog/photo-040.jpg', 40),
    ('la-leaf-cooling-cream-jar', 'La Leaf Cooling Cream - Jar', 'shaving-products', '/catalog/photo-041.jpg', 41),
    ('lotus-powder-brush', 'Lotus Powder Brush', 'shaving-products', '/catalog/photo-042.jpg', 42),
    ('lotus-baby-shaving-brush', 'Lotus Baby Shaving Brush', 'shaving-products', '/catalog/photo-043.jpg', 43),
    ('lotus-powder-brush-box', 'Lotus Powder Brush - Boxed', 'shaving-products', '/catalog/photo-044.jpg', 44),
    ('bajaj-shaving-brush', 'Bajaj Shaving Brush', 'shaving-products', '/catalog/photo-045.jpg', 45),
    ('vinkam-lather-shaving-cream', 'Vinkam Lather Shaving Cream', 'shaving-products', '/catalog/photo-046.jpg', 46),
    ('lotus-oic-shave-brush', 'Lotus OIC Shave Brush', 'shaving-products', '/catalog/photo-047.jpg', 47),
    ('balaji-shaving-brush', 'Balaji Shaving Brush', 'shaving-products', '/catalog/photo-048.jpg', 48),
    ('vi-john-shaving-cream', 'Vi-John Shaving Cream', 'shaving-products', '/catalog/photo-049.jpg', 49),
    ('vetoni-shaving-cream', 'Vetoni Shaving Cream', 'shaving-products', '/catalog/photo-050.jpg', 50),
    ('shaving-grooming-product-51', 'Shaving & Grooming Product 51', 'shaving-products', '/catalog/photo-051.jpg', 51),
    ('shaving-grooming-product-52', 'Shaving & Grooming Product 52', 'shaving-products', '/catalog/photo-052.jpg', 52),
    ('shaving-grooming-product-53', 'Shaving & Grooming Product 53', 'shaving-products', '/catalog/photo-053.jpg', 53),
    ('shaving-grooming-product-54', 'Shaving & Grooming Product 54', 'shaving-products', '/catalog/photo-054.jpg', 54),
    ('shaving-grooming-product-55', 'Shaving & Grooming Product 55', 'shaving-products', '/catalog/photo-055.jpg', 55),
    ('shaving-grooming-product-56', 'Shaving & Grooming Product 56', 'shaving-products', '/catalog/photo-056.jpg', 56),
    ('shaving-grooming-product-57', 'Shaving & Grooming Product 57', 'shaving-products', '/catalog/photo-057.jpg', 57),
    ('shaving-grooming-product-58', 'Shaving & Grooming Product 58', 'shaving-products', '/catalog/photo-058.jpg', 58),
    ('shaving-grooming-product-59', 'Shaving & Grooming Product 59', 'shaving-products', '/catalog/photo-059.jpg', 59)
)
INSERT INTO public.products (
  name, slug, category_id, description, short_description, image_url, price_text, is_active, is_featured, sort_order
)
SELECT
  catalog.name,
  catalog.slug,
  categories.id,
  'Please contact SAMATH ENGINEERING WORKS for current availability and product details.',
  'Product photographed in the uploaded catalog. Contact us for price and specifications.',
  catalog.image_url,
  'Price on Enquiry',
  TRUE,
  catalog.sort_order <= 8,
  catalog.sort_order
FROM catalog
JOIN public.categories AS categories ON categories.slug = catalog.category_slug
WHERE NOT EXISTS (
  SELECT 1
  FROM public.products AS existing
  WHERE existing.slug = catalog.slug
);

NOTIFY pgrst, 'reload schema';
