-- ==============================================================================
-- SAMATH SALON COSMETICS- SUPABASE DATABASE SCHEMA
-- Precision. Quality. Reliability.
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. PROFILES TABLE (Admin and Staff Management)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'staff', 'viewer')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 2. CATEGORIES TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    image_url TEXT,
    description TEXT,
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 3. PRODUCTS TABLE
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 4. SERVICES TABLE
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 5. ENQUIRIES TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    enquiry_type TEXT DEFAULT 'product' CHECK (enquiry_type IN ('product', 'service', 'general')),
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    service_id UUID REFERENCES public.services(id) ON DELETE SET NULL,
    message TEXT,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'completed', 'cancelled')),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 6. WHOLESALE ENQUIRIES TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.wholesale_enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    business_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    product_categories TEXT[] DEFAULT ARRAY[]::TEXT[],
    quantity TEXT,
    message TEXT,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'in_discussion', 'quotation_sent', 'closed')),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 7. BANNERS / HERO SLIDERS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.banners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    subtitle TEXT,
    tagline TEXT,
    image_url TEXT NOT NULL,
    primary_btn_text TEXT DEFAULT 'Explore Products',
    primary_btn_link TEXT DEFAULT '#products',
    secondary_btn_text TEXT DEFAULT 'Our Services',
    secondary_btn_link TEXT DEFAULT '#services',
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 8. SITE SETTINGS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- INDEXES FOR PERFORMANCE
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON public.products(is_active);
CREATE INDEX IF NOT EXISTS idx_categories_active ON public.categories(is_active);
CREATE INDEX IF NOT EXISTS idx_services_active ON public.services(is_active);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);
CREATE INDEX IF NOT EXISTS idx_wholesale_status ON public.wholesale_enquiries(status);

-- ------------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wholesale_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Helper function: Is user an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Public READ access for active storefront items
CREATE POLICY "Public categories read" ON public.categories FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Public products read" ON public.products FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Public services read" ON public.services FOR SELECT TO anon, authenticated USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Public banners read" ON public.banners FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Public site_settings read" ON public.site_settings FOR SELECT USING (TRUE);

-- Public INSERT access for customer contact & enquiries
CREATE POLICY "Public create enquiries" ON public.enquiries FOR INSERT TO anon WITH CHECK (TRUE);
CREATE POLICY "Public create wholesale" ON public.wholesale_enquiries FOR INSERT WITH CHECK (TRUE);

-- Admin FULL ACCESS
CREATE POLICY "Admin categories all" ON public.categories FOR ALL USING (public.is_admin());
CREATE POLICY "Admin products all" ON public.products FOR ALL USING (public.is_admin());
CREATE POLICY "Admin services all" ON public.services FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin enquiries all" ON public.enquiries FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin wholesale all" ON public.wholesale_enquiries FOR ALL USING (public.is_admin());
CREATE POLICY "Admin banners all" ON public.banners FOR ALL USING (public.is_admin());
CREATE POLICY "Admin site_settings all" ON public.site_settings FOR ALL USING (public.is_admin());
CREATE POLICY "Admin profiles read" ON public.profiles FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "Admin profiles update" ON public.profiles FOR UPDATE USING (auth.uid() = id OR public.is_admin());

-- Explicit Data API privileges; RLS policies above still control rows.
GRANT SELECT ON TABLE public.services TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.services TO authenticated;
GRANT INSERT (customer_name, phone, email, enquiry_type, product_id, service_id, message)
  ON TABLE public.enquiries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.enquiries TO authenticated;

-- ------------------------------------------------------------------------------
-- STORAGE BUCKET CONFIGURATION (for product & banner uploads)
-- ------------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public) 
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read media" ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "Admin insert media" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'media' AND public.is_admin());
CREATE POLICY "Admin update media" ON storage.objects FOR UPDATE USING (bucket_id = 'media' AND public.is_admin());
CREATE POLICY "Admin delete media" ON storage.objects FOR DELETE USING (bucket_id = 'media' AND public.is_admin());

-- ------------------------------------------------------------------------------
-- SEED INITIAL DATA
-- ------------------------------------------------------------------------------
-- Site settings
INSERT INTO public.site_settings (key, value, description) VALUES
('business_name', 'SAMATH ENGINEERING WORKS', 'Primary Business Name'),
('tagline', 'Precision. Quality. Reliability.', 'Primary Brand Tagline'),
('positioning', 'Your Trusted Partner for Professional Tools & Repair Solutions.', 'Brand Positioning'),
('whatsapp_number', '919047615098', 'WhatsApp phone number with country code'),
('display_phone', '9047615098', 'Display phone number'),
('address', 'SAMATH SALON COSMETICS- 621 704', 'Business address/pincode'),
('email', 'enquiry@samathengineering.com', 'Official enquiry email address')
ON CONFLICT (key) DO NOTHING;

-- Initial Categories matching screenshot
INSERT INTO public.categories (name, slug, sort_order) VALUES
('Salon Scissors', 'salon-scissors', 1),
('Salon Accessories', 'salon-accessories', 2),
('Trimmers', 'trimmers', 3),
('Shaving Products', 'shaving-products', 4),
('Tailoring Scissors', 'tailoring-scissors', 5),
('Flower Scissors', 'flower-scissors', 6),
('Razors & Blades', 'razors-blades', 7),
('More Products', 'more-products', 8)
ON CONFLICT (name) DO NOTHING;

-- Initial Services matching screenshot
INSERT INTO public.services (title, slug, short_description, full_description, sort_order) VALUES
('Scissor Sharpening', 'scissor-sharpening', 'All types of scissors sharpening and maintenance.', 'Professional precision hollow-grinding, honing, alignment, tension adjustment, and edge polishing for barber shears, grooming scissors, and industrial tailoring tools.', 1),
('Mixer & Grinder Repair', 'mixer-grinder-repair', 'Expert repair service for all brands.', 'Comprehensive repair for mixer jars, coupler replacements, armature rewinding, motor bush fitting, speed control switches, and blade replacements.', 2),
('Gas Stove Repair', 'gas-stove-repair', 'Safe and reliable repair services.', 'Safe, leak-tested servicing and overhaul of gas burners, brass nozzles, valves, gas pipeline fittings, and auto-ignition mechanisms.', 3),
('Quality Service', 'quality-service', 'Trust, expertise and customer satisfaction.', 'Over decades of trusted service. Genuine replacement parts, rigorous quality testing, and guaranteed performance on every tool and machine.', 4)
ON CONFLICT (slug) DO NOTHING;
