-- =====================================================
-- Portal HUT RSMS ke-36 - Database Migration
-- =====================================================
-- Run this SQL in your Supabase SQL Editor
-- Dashboard: https://supabase.com/dashboard/project/utyarusfxwxzugnfbbyf/sql

-- =====================================================
-- 1. Create Table: lomba
-- =====================================================
CREATE TABLE IF NOT EXISTS lomba (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama VARCHAR(255) NOT NULL,
  deskripsi TEXT,
  kategori VARCHAR(100),
  tanggal_mulai TIMESTAMP WITH TIME ZONE,
  tanggal_selesai TIMESTAMP WITH TIME ZONE,
  batas_registrasi TIMESTAMP WITH TIME ZONE,
  kuota_peserta INTEGER,
  biaya_pendaftaran DECIMAL(10,2) DEFAULT 0,
  persyaratan TEXT,
  hadiah TEXT,
  kontak_person VARCHAR(100),
  status VARCHAR(50) DEFAULT 'aktif',
  gambar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 2. Create Table: registrasi
-- =====================================================
CREATE TABLE IF NOT EXISTS registrasi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lomba_id UUID REFERENCES lomba(id) ON DELETE CASCADE,
  nama_lengkap VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  no_hp VARCHAR(20) NOT NULL,
  instansi VARCHAR(255),
  kategori_peserta VARCHAR(100),
  alamat TEXT,
  tanggal_lahir DATE,
  file_persyaratan_url TEXT,
  status_registrasi VARCHAR(50) DEFAULT 'pending',
  catatan_admin TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 3. Enable Row Level Security (RLS)
-- =====================================================
ALTER TABLE lomba ENABLE ROW LEVEL SECURITY;
ALTER TABLE registrasi ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 4. Create RLS Policies
-- =====================================================

-- Policy: Public can view active lomba
DROP POLICY IF EXISTS "Public can view active lomba" ON lomba;
CREATE POLICY "Public can view active lomba" ON lomba
  FOR SELECT USING (true); -- Allow viewing all for dev

-- Policy: Public can insert registrasi
DROP POLICY IF EXISTS "Public can register" ON registrasi;
CREATE POLICY "Public can register" ON registrasi
  FOR INSERT WITH CHECK (true);

-- Policy: Public can view registrasi
DROP POLICY IF EXISTS "Public can view registrasi" ON registrasi;
CREATE POLICY "Public can view registrasi" ON registrasi
  FOR SELECT USING (true); -- Allow viewing for participants page

-- Policy: Admin can do everything on lomba (authenticated users)
DROP POLICY IF EXISTS "Admin full access lomba" ON lomba;
CREATE POLICY "Admin full access lomba" ON lomba
  FOR ALL USING (true); -- Allow all for dev (anon included)

-- Policy: Admin can do everything on registrasi (authenticated users)
DROP POLICY IF EXISTS "Admin full access registrasi" ON registrasi;
CREATE POLICY "Admin full access registrasi" ON registrasi
  FOR ALL USING (auth.role() = 'authenticated');

-- =====================================================
-- 5. Insert Sample Data
-- =====================================================
INSERT INTO lomba (nama, deskripsi, kategori, tanggal_mulai, tanggal_selesai, batas_registrasi, kuota_peserta, biaya_pendaftaran, persyaratan, hadiah, kontak_person, status)
VALUES 
(
  'Lomba Foto Kesehatan',
  E'Kompetisi fotografi dengan tema kesehatan dan kehidupan rumah sakit.\n\nTema: "Kehidupan di Balik Layanan Kesehatan"\n\nKetentuan:\n- Foto harus original dan belum pernah dipublikasikan\n- Format JPEG/PNG, minimal resolusi 3000x2000px\n- Maksimal 3 foto per peserta\n- Foto harus diambil di lingkungan rumah sakit atau fasilitas kesehatan',
  'Fotografi',
  '2026-03-01 00:00:00+07',
  '2026-03-15 23:59:59+07',
  '2026-02-25 23:59:59+07',
  100,
  50000,
  E'- Terbuka untuk umum (minimal 17 tahun)\n- Memiliki KTP/Kartu Pelajar yang masih berlaku\n- Mengisi formulir registrasi\n- Membayar biaya pendaftaran Rp 50.000',
  'Juara 1: Rp 5.000.000 + Sertifikat + Trophy, Juara 2: Rp 3.000.000 + Sertifikat, Juara 3: Rp 2.000.000 + Sertifikat',
  '085337676068',
  'aktif'
),
(
  'Lomba Karya Tulis Ilmiah',
  E'Kompetisi penulisan karya ilmiah bidang kesehatan untuk mahasiswa.\n\nTema: "Inovasi Pelayanan Kesehatan di Era Digital"\n\nKetentuan:\n- Karya tulis original dan belum pernah dipublikasikan\n- Format PDF, maksimal 15 halaman\n- Menggunakan referensi minimal 10 sumber\n- Ditulis dalam Bahasa Indonesia yang baik dan benar',
  'Akademik',
  '2026-03-01 00:00:00+07',
  '2026-03-20 23:59:59+07',
  '2026-02-28 23:59:59+07',
  50,
  0,
  E'- Mahasiswa aktif S1/D3/D4\n- Melampirkan Kartu Mahasiswa yang masih berlaku\n- Mengisi formulir registrasi\n- GRATIS tanpa biaya pendaftaran',
  'Juara 1: Rp 7.000.000 + Sertifikat + Trophy, Juara 2: Rp 5.000.000 + Sertifikat, Juara 3: Rp 3.000.000 + Sertifikat',
  '085337676068',
  'aktif'
),
(
  'Lomba Poster Digital',
  E'Desain poster digital dengan tema kesehatan masyarakat.\n\nTema: "Hidup Sehat, Indonesia Kuat"\n\nKetentuan:\n- Poster original dan belum pernah dipublikasikan\n- Format A3 (297 x 420 mm), portrait\n- File format PDF dan PNG (300 dpi)\n- Menggunakan software desain profesional',
  'Desain',
  '2026-03-01 00:00:00+07',
  '2026-03-10 23:59:59+07',
  '2026-02-20 23:59:59+07',
  150,
  25000,
  E'- Terbuka untuk umum\n- Memiliki KTP/Kartu Pelajar yang masih berlaku\n- Mengisi formulir registrasi\n- Membayar biaya pendaftaran Rp 25.000',
  'Juara 1: Rp 4.000.000 + Sertifikat + Trophy, Juara 2: Rp 2.500.000 + Sertifikat, Juara 3: Rp 1.500.000 + Sertifikat',
  '085337676068',
  'aktif'
),
(
  'Lomba Video Pendek Kesehatan',
  E'Kompetisi video pendek dengan tema edukasi kesehatan.\n\nTema: "Gaya Hidup Sehat Dimulai dari Diri Sendiri"\n\nKetentuan:\n- Video original, durasi maksimal 3 menit\n- Format MP4, minimal resolusi 1080p\n- Boleh menggunakan bahasa daerah dengan subtitle Indonesia\n- Tidak mengandung unsur SARA dan konten negatif',
  'Multimedia',
  '2026-03-01 00:00:00+07',
  '2026-03-18 23:59:59+07',
  '2026-02-27 23:59:59+07',
  75,
  35000,
  E'- Terbuka untuk umum\n- Individu atau tim (maksimal 3 orang)\n- Mengisi formulir registrasi\n- Membayar biaya pendaftaran Rp 35.000',
  'Juara 1: Rp 6.000.000 + Sertifikat + Trophy, Juara 2: Rp 4.000.000 + Sertifikat, Juara 3: Rp 2.500.000 + Sertifikat',
  '085337676068',
  'aktif'
),
(
  'Lomba Cerdas Cermat Kesehatan',
  E'Kompetisi cerdas cermat dengan tema pengetahuan umum kesehatan.\n\nFormat:\n- Babak penyisihan: Multiple choice online\n- Babak semifinal: Essay dan analisis kasus\n- Babak final: Cerdas cermat tatap muka\n\nMateri:\n- Kesehatan umum\n- Gizi dan nutrisi\n- Penyakit dan pencegahan\n- Sistem kesehatan Indonesia',
  'Kompetisi',
  '2026-03-05 00:00:00+07',
  '2026-03-12 23:59:59+07',
  '2026-02-28 23:59:59+07',
  200,
  0,
  E'- Pelajar SMA/SMK sederajat\n- Tim terdiri dari 3 orang\n- Dari sekolah yang sama\n- Melampirkan surat rekomendasi sekolah\n- GRATIS tanpa biaya pendaftaran',
  'Juara 1: Rp 8.000.000 + Sertifikat + Trophy, Juara 2: Rp 5.000.000 + Sertifikat, Juara 3: Rp 3.000.000 + Sertifikat',
  '085337676068',
  'aktif'
);

-- =====================================================
-- 6. Create Indexes for Performance
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_lomba_status ON lomba(status);
CREATE INDEX IF NOT EXISTS idx_lomba_kategori ON lomba(kategori);
CREATE INDEX IF NOT EXISTS idx_lomba_batas_registrasi ON lomba(batas_registrasi);
CREATE INDEX IF NOT EXISTS idx_registrasi_lomba_id ON registrasi(lomba_id);
CREATE INDEX IF NOT EXISTS idx_registrasi_status ON registrasi(status_registrasi);
CREATE INDEX IF NOT EXISTS idx_registrasi_email ON registrasi(email);

-- =====================================================
-- 7. Verify Tables Created
-- =====================================================
SELECT 
  'lomba' as table_name, 
  COUNT(*) as row_count 
FROM lomba
UNION ALL
SELECT 
  'registrasi' as table_name, 
  COUNT(*) as row_count 
FROM registrasi;

-- =====================================================
-- Migration Complete!
-- =====================================================
-- You should see:
-- - lomba: 5 rows (sample data)
-- - registrasi: 0 rows (empty, will be filled by users)

-- =====================================================
-- 8. Storage Bucket for Lomba Images
-- =====================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('lomba-images', 'lomba-images', true)
ON CONFLICT (id) DO NOTHING;

-- Policy to allow public access to view images
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING ( bucket_id = 'lomba-images' );

-- Policy to allow public upload/update/delete (DEV MODE)
DROP POLICY IF EXISTS "Public Upload" ON storage.objects;
CREATE POLICY "Public Upload" ON storage.objects FOR INSERT WITH CHECK ( bucket_id = 'lomba-images' );
DROP POLICY IF EXISTS "Public Update" ON storage.objects;
CREATE POLICY "Public Update" ON storage.objects FOR UPDATE USING ( bucket_id = 'lomba-images' );
DROP POLICY IF EXISTS "Public Delete" ON storage.objects;
CREATE POLICY "Public Delete" ON storage.objects FOR DELETE USING ( bucket_id = 'lomba-images' );

