-- Repair the Supabase Data API tables used by the services and enquiries sections.
-- Safe to rerun: existing service records are preserved and expected policies are reapplied.

BEGIN;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  full_description TEXT,
  image_url TEXT,
  icon_name TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  enquiry_type TEXT DEFAULT 'product'
    CHECK (enquiry_type IN ('product', 'service', 'general')),
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  service_id UUID REFERENCES public.services(id) ON DELETE SET NULL,
  message TEXT,
  status TEXT DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF to_regprocedure('public.is_admin()') IS NULL THEN
    RAISE EXCEPTION 'Required public.is_admin() helper is missing; verify the existing admin setup before applying this repair.';
  END IF;
END
$$;

DROP POLICY IF EXISTS "Public services read" ON public.services;
DROP POLICY IF EXISTS "Admin services all" ON public.services;
DROP POLICY IF EXISTS "Public create enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Admin enquiries all" ON public.enquiries;

CREATE POLICY "Public services read" ON public.services
  FOR SELECT TO anon, authenticated
  USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "Admin services all" ON public.services
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Public create enquiries" ON public.enquiries
  FOR INSERT TO anon
  WITH CHECK (TRUE);

CREATE POLICY "Admin enquiries all" ON public.enquiries
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

GRANT SELECT ON TABLE public.services TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.services TO authenticated;
REVOKE INSERT ON TABLE public.enquiries FROM anon;
GRANT INSERT (customer_name, phone, email, enquiry_type, product_id, service_id, message)
  ON TABLE public.enquiries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.enquiries TO authenticated;

INSERT INTO public.services (
  title, slug, short_description, full_description, image_url, icon_name, sort_order
)
VALUES
  (
    'Scissor Sharpening',
    'scissor-sharpening',
    'All types of scissors sharpening and maintenance.',
    'Specialized sharpening, edge restoration, tension balance adjustment, and polishing for salon, tailoring, grooming, and industrial scissors.',
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop',
    'Scissors',
    1
  ),
  (
    'Mixer & Grinder Repair',
    'mixer-grinder-repair',
    'Expert repair service for all brands.',
    'Motor winding, coupler replacement, jar leak repair, armature overhaul, and safety switch repair for domestic and commercial mixer grinders.',
    '/catalog/repair-service.png',
    'Wrench',
    2
  ),
  (
    'Gas Stove Repair',
    'gas-stove-repair',
    'Safe and reliable repair services.',
    'Safe servicing of gas burners, valves, pipeline fittings, and ignition systems, including leak testing.',
    '/catalog/repair-service.png',
    'Flame',
    3
  ),
  (
    'Quality Service',
    'quality-service',
    'Trust, expertise and customer satisfaction.',
    'Reliable repair work using quality spare parts, careful testing, and prompt service.',
    'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop',
    'ShieldCheck',
    4
  )
ON CONFLICT (slug) DO NOTHING;

NOTIFY pgrst, 'reload schema';

COMMIT;
