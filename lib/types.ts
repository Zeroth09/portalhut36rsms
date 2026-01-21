export interface Lomba {
    id: string;
    nama: string;
    deskripsi: string;
    kategori: string;
    tanggal_mulai: string;
    tanggal_selesai: string;
    batas_registrasi: string;
    kuota_peserta: number;
    biaya_pendaftaran: number;
    persyaratan: string;
    hadiah: string;
    kontak_person: string;
    status: 'aktif' | 'ditutup' | 'selesai';
    gambar_url?: string;
    created_at: string;
    updated_at: string;
}

export interface Registrasi {
    id: string;
    lomba_id: string;
    nama_lengkap: string;
    email?: string;
    no_hp: string;
    instansi?: string;
    kategori_peserta?: string;
    alamat?: string;
    tanggal_lahir?: string;
    file_persyaratan_url?: string;
    status_registrasi: 'pending' | 'approved' | 'rejected';
    catatan_admin?: string;
    created_at: string;
    updated_at: string;
}
