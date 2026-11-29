# SAMATH ENGINEERING WORKS — Official Business Website

> **Precision. Quality. Reliability.**  
> *Your Trusted Partner for Professional Tools & Repair Solutions.*

---

## 🌟 Overview

A production-ready website for **SAMATH ENGINEERING WORKS**, engineered to match the reference business design. The platform showcases salon products, industrial tailoring tools, and repair services with a black-and-gold industrial aesthetic, WhatsApp enquiry integration, and an administrative control panel backed by Supabase.

---

## 🏢 Business Information

- **Business Name:** SAMATH ENGINEERING WORKS
- **Tagline:** Precision. Quality. Reliability.
- **Brand Positioning:** Your Trusted Partner for Professional Tools & Repair Solutions.
- **Primary Phone / WhatsApp:** `+91 9047615098` (`9047615098`)
- **Workshop Address:** SAMATH ENGINEERING WORKS - 621 704
- **Core Offerings:**
  - Retail Sales of Salon & Tailoring Equipment
  - Scissor Sharpening (Convex Edge, Thinning & Industrial Shears)
  - Mixer & Grinder Repair (Motor Armature Rewinding & Coupler Replacement)
  - Gas Stove Repair (Burners, Valves, Leak Testing & Overhaul)
- **Pricing Policy:** Displayed as **"Price on Enquiry"** with direct 1-click WhatsApp order flows.

---

## 🎨 Design System & Visual Identity

Closely aligned with the master reference screenshot:

- **Primary Background:** `#080808` (Pitch Dark Industrial)
- **Secondary Background / Cards:** `#121214` to `#171717` (Dark Charcoal)
- **Primary Accent:** `#F5B942` (Vibrant Gold)
- **Secondary Metallic Accent:** `#D69B27` (Polished Brass Gold)
- **Text:** `#FFFFFF` (Heading & Primary Body)
- **Secondary Text:** `#D0D0D0` / `#9CA3AF` (Muted Technical Details)
- **Action Green:** `#25D366` (Official WhatsApp Brand Green)
- **Visual Features:**
  - Custom SVG Gear & Crossed Scissors Business Emblem
  - Glowing metallic 3D gold wave transition ribbon at hero bottom
  - 8-Card product category grid with glowing gold borders
  - Horizontal Why-Choose-Us feature row with instant WhatsApp QR Code scanner
  - Full mobile, tablet, laptop, and desktop responsiveness

---

## 🛠️ Technology Stack

- **Frontend:** [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Backend & Database:** [Supabase](https://supabase.com/) (PostgreSQL)
- **Authentication:** Supabase Auth (Email & Password with RLS Role verification)
- **Storage:** Supabase Storage (Public `media` bucket for images)
- **Deployment:** [Vercel](https://vercel.com/) (Includes `vercel.json` SPA routing)

---

## 📱 WhatsApp Integration Architecture

All WhatsApp interactions use click-to-chat links (`https://wa.me/919047615098?text=...`) with URL-encoded messages tailored to each customer action:

1. **Product Enquiry:**
   `Hello SAMATH ENGINEERING WORKS, I am interested in [Product Name] ([Category]). Please share the price and availability.`
2. **Service Request:**
   `Hello, I need your [Service Name]. Please share the details.`
3. **General Contact:**
   Dispatches customer name, phone, topic, and message directly to the workshop manager.

---

## 🗄️ Supabase Database Setup & SQL Schema

The complete database schema is located in `supabase_schema.sql`.

### Tables Included:
1. `profiles` — Admin users, role management (`admin`, `staff`), and access timestamps.
2. `categories` — Product categories (`name`, `slug`, `image_url`, `description`, `sort_order`, `is_active`).
3. `products` — Complete catalogue (`name`, `slug`, `category_id`, `description`, `features`, `price_text`, `is_active`, `is_featured`).
4. `services` — Repair services (`title`, `slug`, `short_description`, `full_description`, `image_url`, `icon_name`).
5. `enquiries` — Retail, repair, and general customer messages (`customer_name`, `phone`, `enquiry_type`, `message`, `status`).
6. `wholesale_enquiries` — Legacy records table, retained for existing data and no longer used by the website.
7. `banners` — Hero banner slider items.
8. `site_settings` — Business information, contact numbers, and store hours.

### To Apply the Schema in Supabase:
1. Log in to [Supabase Dashboard](https://supabase.com/dashboard).
2. Create a new project or select an existing one.
3. Open the **SQL Editor** tab from the left sidebar.
4. Copy the entire contents of [`supabase_schema.sql`](./supabase_schema.sql) and paste them into the SQL Editor.
5. Click **Run**. All tables, indexes, constraints, triggers, and Row Level Security (RLS) policies will be generated, along with initial seed data.

### Import the Uploaded Product Catalog:
1. Keep the photos in `public/catalog` so they are included when the website is deployed.
2. In Supabase SQL Editor, run [`supabase_catalog_seed.sql`](./supabase_catalog_seed.sql) after the `categories` table exists.
3. The script creates the `products` table if needed, adds the 8 categories, and inserts the 59 photographed products. It can be run again without duplicating those products.

Catalog image paths are served by the website (for example, `/catalog/photo-001.jpg`); the photos do not need to be uploaded to Supabase Storage.

---

## 🔐 Administrative Dashboard

### How to Access the Admin Panel:
1. Click the **Admin Login** button with the lock icon in the top header bar.
2. Enter your administrator credentials.
3. Once logged in, the **Admin Panel** button appears in the top navigation bar.

### Supabase Admin Account Setup:
When Supabase credentials are configured, admin login uses Supabase Auth; the local demo credentials will not work.
1. Make sure `supabase_schema.sql` has been run so `public.profiles` exists.
2. In the Supabase Dashboard, open **Authentication → Users** and create or invite the administrator account. Confirm the account if email confirmation is enabled, and copy its user UUID.
3. In the SQL Editor, assign that account the admin role. Replace the example UUID and email with the Auth user's values:
   ```sql
   INSERT INTO public.profiles (id, email, full_name, role)
   VALUES ('<AUTH_USER_UUID>'::uuid, '<ADMIN_EMAIL>', 'SAMATH Administrator', 'admin')
   ON CONFLICT (id) DO UPDATE
   SET email = EXCLUDED.email, role = 'admin';
   ```
4. Sign in with that account's email and password.

### Local Demo Credentials:
These credentials work only when Supabase is not configured (local demo mode):
- **Email:** `admin@samath.com`
- **Password:** `admin123`

### Admin Capabilities:
- **Overview:** Real-time stats on products, categories, active services, and customer enquiries.
- **Product Management:** Add new items, edit specifications, toggle public visibility (`Active` / `Hidden`), and delete products. Product images can be provided by URL or uploaded to the public Supabase `media` bucket.
- **Category Management:** Manage the 8 visual category cards.
- **Service Management:** Update scissor sharpening, mixer grinder repair, and gas stove descriptions.
- **Homepage Showcase:** Replace the images used by the hero carousel. Uploads require Supabase to be configured and are stored in its public `media` bucket.
- **Enquiry Management:** Review customer enquiries and launch direct WhatsApp replies.
- **Site Settings:** Modify business phone, workshop address, and brand tagline.

---

## 🚀 Installation & Local Development

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18+ (Node v24 recommended)
- `npm`

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the project root based on `.env.example`:
```env
# Supabase Configuration (Leave blank for instant Demo/Local Storage mode)
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key-here

# Business Contact Settings
VITE_WHATSAPP_NUMBER=919047615098
VITE_BUSINESS_PHONE=9047615098
VITE_BUSINESS_NAME=SAMATH ENGINEERING WORKS
VITE_BUSINESS_LOCATION=SAMATH ENGINEERING WORKS - 621 704
```

### 4. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 5. Build for Production
```bash
npm run build
```
Generates a minified production build in the `dist/` directory.

### 6. Preview Production Build
```bash
npm run preview
```

---

## ☁️ Deployment Guide (Vercel)

The repository is pre-configured with `vercel.json` to ensure client-side Single Page Application (SPA) routing works seamlessly.

### Deploying via Vercel CLI:
```bash
npm install -g vercel
vercel
```

### Deploying via Vercel Web Dashboard:
1. Push your repository to GitHub, GitLab, or Bitbucket.
2. In Vercel, click **Add New Project** and import the repository.
3. Framework Preset: **Vite**.
4. Root Directory: `./` (or `samath-engineering-works`).
5. Add the Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_WHATSAPP_NUMBER` = `919047615098`
   - `VITE_BUSINESS_PHONE` = `9047615098`
6. Click **Deploy**. Your website will be live with full SSL, global CDN edge caching, and instant performance.

---

## 📄 License & Attribution

Copyright © 2025 **SAMATH ENGINEERING WORKS**. All Rights Reserved.  
*Precision. Quality. Reliability.*
