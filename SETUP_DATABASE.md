# Setup Supabase Database - Quick Guide

## Langkah 1: Buka Supabase SQL Editor

1. Buka browser dan pergi ke: https://supabase.com/dashboard/project/utyarusfxwxzugnfbbyf/sql
2. Login jika diminta

## Langkah 2: Run Migration Script

1. Klik tombol **"New query"** atau **"+"**
2. Copy seluruh isi file `supabase/migration.sql`
3. Paste ke SQL Editor
4. Klik tombol **"Run"** atau tekan `Ctrl+Enter`

## Langkah 3: Verifikasi

Setelah script selesai dijalankan, Anda akan melihat hasil:

```
table_name  | row_count
------------|----------
lomba       | 5
registrasi  | 0
```

Ini berarti:
- ✅ 5 lomba sample sudah terinsert
- ✅ Table registrasi siap menerima data

## Langkah 4: Test Aplikasi

1. Buka browser: http://localhost:3001
2. Klik "Lihat Semua Lomba"
3. Anda akan melihat 5 lomba:
   - Lomba Foto Kesehatan
   - Lomba Karya Tulis Ilmiah
   - Lomba Poster Digital
   - Lomba Video Pendek Kesehatan
   - Lomba Cerdas Cermat Kesehatan

4. Coba search dan filter
5. Klik salah satu lomba untuk lihat detail
6. Isi form registrasi dan submit
7. Cek data di Supabase Table Editor

## Troubleshooting

### Error: "relation lomba does not exist"
- Pastikan SQL script sudah dijalankan dengan benar
- Refresh halaman Supabase dan coba lagi

### Error: "permission denied"
- Pastikan RLS policies sudah dibuat
- Cek di Supabase → Authentication → Policies

### Lomba tidak muncul
- Cek di Supabase → Table Editor → lomba
- Pastikan ada data dan status = 'aktif'

## Next Steps

Setelah database ready:
1. ✅ Test semua fitur aplikasi
2. ✅ Coba registrasi lomba
3. ✅ Cek data registrasi di Supabase
4. 🚧 Develop admin dashboard (future)

---

**Need Help?**
WhatsApp: 087765315859
