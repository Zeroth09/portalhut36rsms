# Portal HUT RSMS ke-36

Portal web modern untuk informasi dan registrasi lomba dalam rangka HUT RSMS ke-36.

## 🎨 Design
- **Color Palette**: Baby Pink, Leaf Green, Orange Soft
- **Style**: Glassmorphism, Gradient, Full Animations
- **Responsive**: Mobile, Tablet, Desktop

## 🚀 Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Animations**: Framer Motion + Custom CSS
- **Forms**: React Hook Form + Zod

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🔧 Configuration

1. Copy `.env.local.example` to `.env.local`
2. Add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

## 📁 Project Structure

```
portalhutrsms36/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   ├── lomba/             # Lomba pages
│   ├── registrasi/        # Registration pages
│   └── admin/             # Admin pages
├── components/
│   └── layout/            # Layout components
├── lib/
│   ├── supabase/          # Supabase client
│   ├── types.ts           # TypeScript types
│   └── utils.ts           # Utility functions
└── public/                # Static assets
```

## 🗄️ Database Setup

Create these tables in Supabase:

### Table: lomba
```sql
CREATE TABLE lomba (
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
```

### Table: registrasi
```sql
CREATE TABLE registrasi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lomba_id UUID REFERENCES lomba(id) ON DELETE CASCADE,
  nama_lengkap VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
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
```

## ✨ Features

### Public Portal
- ✅ Landing page dengan countdown timer
- ✅ Daftar lomba dengan search & filter
- ✅ Detail lomba lengkap
- ✅ Form registrasi dengan validasi
- ✅ Konfirmasi registrasi

### Admin Dashboard (Coming Soon)
- 🚧 CRUD Lomba
- 🚧 Manajemen Peserta
- 🚧 Dashboard Statistik
- 🚧 Export Data

## 🎯 Dummy Data

Aplikasi sudah dilengkapi dengan dummy data untuk testing tanpa database:
- 3 lomba sample (Fotografi, Akademik, Desain)
- Form registrasi fully functional
- Semua fitur dapat ditest tanpa setup Supabase

## 📱 Contact

- **Developer**: webinstant.id
- **WhatsApp**: 087765315859
- **Location**: Mataram, Nusa Tenggara Barat

## 📄 License

© 2026 HUT RSMS ke-36. All rights reserved.
