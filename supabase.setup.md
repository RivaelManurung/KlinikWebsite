-- ============================================================
-- KLINIK DASHBOARD - Complete Supabase Database Setup Script
-- Run this ONCE in Supabase SQL Editor (Dashboard > SQL Editor > New Query)
-- ============================================================

-- ============================================================
-- STEP 1: PROFILES TABLE
-- Links to Supabase auth.users. Stores staff/user info.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at  timestamptz NOT NULL DEFAULT now(),
  full_name   text,
  email       text UNIQUE,
  role        text NOT NULL DEFAULT 'Resepsionis'
                   CHECK (role IN ('Admin', 'Dokter', 'Perawat', 'Resepsionis')),
  status      text NOT NULL DEFAULT 'Active'
                   CHECK (status IN ('Active', 'Inactive')),
  last_login  timestamptz DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all profiles
CREATE POLICY "Authenticated users can read profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users to insert profiles
CREATE POLICY "Authenticated users can insert profiles"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Allow authenticated users to update profiles
CREATE POLICY "Authenticated users can update profiles"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (true);

-- Allow authenticated users to delete profiles
CREATE POLICY "Authenticated users can delete profiles"
  ON public.profiles FOR DELETE
  TO authenticated
  USING (true);


-- ============================================================
-- STEP 2: PASIEN TABLE
-- Core patient registry.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.pasien (
  id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at         timestamptz NOT NULL DEFAULT now(),
  nama_pasien        text NOT NULL,
  jenis_kelamin      text NOT NULL CHECK (jenis_kelamin IN ('Laki-laki', 'Perempuan')),
  umur               integer NOT NULL CHECK (umur > 0 AND umur < 150),
  kontak             text,
  kategori           text NOT NULL DEFAULT 'Umum'
                          CHECK (kategori IN ('Umum', 'BPJS', 'Asuransi')),
  kunjungan_terakhir timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pasien_nama ON public.pasien (nama_pasien);
CREATE INDEX IF NOT EXISTS idx_pasien_created ON public.pasien (created_at DESC);

ALTER TABLE public.pasien ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users full access to pasien"
  ON public.pasien FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ============================================================
-- STEP 3: REKAM_MEDIS TABLE
-- Medical records, linked to pasien.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.rekam_medis (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at   timestamptz NOT NULL DEFAULT now(),
  patient_id   uuid NOT NULL REFERENCES public.pasien (id) ON DELETE CASCADE,
  keluhan      text NOT NULL,
  diagnosa     text NOT NULL,
  terapi       text,
  dokter_name  text NOT NULL,
  tanggal      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_rekam_medis_patient ON public.rekam_medis (patient_id);
CREATE INDEX IF NOT EXISTS idx_rekam_medis_tanggal ON public.rekam_medis (tanggal DESC);

ALTER TABLE public.rekam_medis ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users full access to rekam_medis"
  ON public.rekam_medis FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ============================================================
-- STEP 4: JANJI_TEMU TABLE
-- Patient appointments.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.janji_temu (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at   timestamptz NOT NULL DEFAULT now(),
  patient_id   uuid REFERENCES public.pasien (id) ON DELETE SET NULL,
  dokter_name  text NOT NULL,
  tanggal      date NOT NULL,
  jam          time NOT NULL,
  poli         text NOT NULL DEFAULT 'Umum'
                    CHECK (poli IN ('Umum', 'Gigi', 'KIA')),
  status       text NOT NULL DEFAULT 'Menunggu'
                    CHECK (status IN ('Menunggu', 'Selesai', 'Batal'))
);

CREATE INDEX IF NOT EXISTS idx_janji_temu_patient ON public.janji_temu (patient_id);
CREATE INDEX IF NOT EXISTS idx_janji_temu_tanggal ON public.janji_temu (tanggal DESC);

ALTER TABLE public.janji_temu ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users full access to janji_temu"
  ON public.janji_temu FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ============================================================
-- STEP 5: BILLING TABLE
-- Financial records / invoices, linked to pasien.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.billing (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at   timestamptz NOT NULL DEFAULT now(),
  patient_id   uuid REFERENCES public.pasien (id) ON DELETE SET NULL,
  amount       numeric(12, 2) NOT NULL CHECK (amount >= 0),
  method       text NOT NULL DEFAULT 'Tunai'
                    CHECK (method IN ('Tunai', 'Transfer', 'BPJS', 'Asuransi')),
  status       text NOT NULL DEFAULT 'Proses'
                    CHECK (status IN ('Proses', 'Lunas', 'Batal')),
  date         date NOT NULL DEFAULT CURRENT_DATE
);

CREATE INDEX IF NOT EXISTS idx_billing_patient ON public.billing (patient_id);
CREATE INDEX IF NOT EXISTS idx_billing_date ON public.billing (date DESC);

ALTER TABLE public.billing ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users full access to billing"
  ON public.billing FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ============================================================
-- STEP 6: OBAT TABLE
-- Pharmacy/medicine inventory.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.obat (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at  timestamptz NOT NULL DEFAULT now(),
  nama_obat   text NOT NULL,
  kategori    text NOT NULL DEFAULT 'Umum'
                   CHECK (kategori IN ('Analgesik', 'Antibiotik', 'Antihistamin', 'Antiseptik', 'Umum')),
  stok        integer NOT NULL DEFAULT 0 CHECK (stok >= 0),
  harga_jual  numeric(12, 2) NOT NULL DEFAULT 0 CHECK (harga_jual >= 0),
  satuan      text NOT NULL DEFAULT 'Tablet',
  status      text NOT NULL DEFAULT 'Tersedia'
                   CHECK (status IN ('Tersedia', 'Stok Menipis', 'Habis'))
);

CREATE INDEX IF NOT EXISTS idx_obat_nama ON public.obat (nama_obat);

ALTER TABLE public.obat ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users full access to obat"
  ON public.obat FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ============================================================
-- STEP 7: SEED DATA (Sample data for testing)
-- Run this block separately ONLY if you want demo data.
-- ============================================================

-- Seed: Pasien
INSERT INTO public.pasien (nama_pasien, jenis_kelamin, umur, kontak, kategori, kunjungan_terakhir) VALUES
  ('Budi Santoso',     'Laki-laki',  45, '08111222333', 'Umum',    now() - interval '2 days'),
  ('Siti Rahayu',      'Perempuan',  32, '08222333444', 'BPJS',    now() - interval '5 days'),
  ('Ahmad Hidayat',    'Laki-laki',  28, '08333444555', 'Umum',    now() - interval '1 day'),
  ('Dewi Kusuma',      'Perempuan',  55, '08444555666', 'Asuransi', now() - interval '10 days'),
  ('Rudi Hermawan',    'Laki-laki',  38, '08555666777', 'BPJS',    now())
ON CONFLICT DO NOTHING;

-- Seed: Obat
INSERT INTO public.obat (nama_obat, kategori, stok, harga_jual, satuan, status) VALUES
  ('Paracetamol 500mg', 'Analgesik',    150, 2500,   'Tablet',  'Tersedia'),
  ('Amoxicillin 500mg', 'Antibiotik',   80,  8500,   'Kapsul',  'Tersedia'),
  ('Cetirizine 10mg',   'Antihistamin', 10,  4000,   'Tablet',  'Stok Menipis'),
  ('Betadine 30ml',     'Antiseptik',   40,  25000,  'Botol',   'Tersedia'),
  ('Vitamin C 500mg',   'Umum',         200, 1500,   'Tablet',  'Tersedia')
ON CONFLICT DO NOTHING;


-- ============================================================
-- DONE! 
-- Tables created: profiles, pasien, rekam_medis, janji_temu, billing, obat
-- Auth: handled by Supabase Auth (no extra table needed)
-- ============================================================


-- 1. Pastikan ekstensi pgcrypto aktif (untuk hashing password)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Variabel Konfigurasi (Ubah email & password sesuai keinginan Anda)
DO $$
DECLARE
  new_user_id uuid := gen_random_uuid();
  user_email text := 'admin@klinik.com'; -- Ganti dengan email Anda
  user_pass  text := 'admin12345';      -- Ganti dengan password Anda
BEGIN
  
  -- 3. Masukkan ke tabel Auth Supabase
  INSERT INTO auth.users (
    id, 
    instance_id, 
    email, 
    encrypted_password, 
    email_confirmed_at, 
    raw_app_meta_data, 
    raw_user_meta_data, 
    aud, 
    role, 
    created_at, 
    updated_at
  )
  VALUES (
    new_user_id,
    '00000000-0000-0000-0000-000000000000',
    user_email,
    crypt(user_pass, gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}',
    '{"full_name":"Administrator Utama"}',
    'authenticated',
    'authenticated',
    now(),
    now()
  );

  -- 4. Masukkan ke tabel profil publik (agar terbaca di dashboard)
  INSERT INTO public.profiles (
    id,
    full_name,
    email,
    role,
    status
  )
  VALUES (
    new_user_id,
    'Administrator Utama',
    user_email,
    'Admin',
    'Active'
  );

  -- 5. Hubungkan ke identitas email (diperlukan oleh Supabase Auth)
  INSERT INTO auth.identities (
    id,
    user_id,
    identity_data,
    provider,
    last_sign_in_at,
    created_at,
    updated_at
  )
  VALUES (
    gen_random_uuid(),
    new_user_id,
    format('{"sub":"%s","email":"%s"}', new_user_id, user_email)::jsonb,
    'email',
    now(),
    now(),
    now()
  );

END $$;
