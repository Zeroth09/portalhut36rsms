'use client';

import { useRef, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Lomba } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { Save, X, Loader2, Upload, Trash } from 'lucide-react';

interface LombaFormProps {
    initialData?: Lomba;
}

export default function LombaForm({ initialData }: LombaFormProps) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // State for file upload
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string>(initialData?.gambar_url || '');
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Format datetime for input (YYYY-MM-DDTHH:mm)
    const formatDateForInput = (dateString?: string) => {
        if (!dateString) return '';
        return new Date(dateString).toISOString().slice(0, 16);
    };

    const [formData, setFormData] = useState({
        nama: initialData?.nama || '',
        deskripsi: initialData?.deskripsi || '',
        kategori: initialData?.kategori || '',
        tanggal_mulai: formatDateForInput(initialData?.tanggal_mulai),
        tanggal_selesai: formatDateForInput(initialData?.tanggal_selesai),
        batas_registrasi: formatDateForInput(initialData?.batas_registrasi),
        kuota_peserta: initialData?.kuota_peserta || 0,
        biaya_pendaftaran: initialData?.biaya_pendaftaran || 0,
        persyaratan: initialData?.persyaratan || '',
        hadiah: initialData?.hadiah || '',
        kontak_person: initialData?.kontak_person || '',
        status: initialData?.status || 'aktif',
        gambar_url: initialData?.gambar_url || '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];

            // Validasi ukuran file (max 2MB)
            if (file.size > 2 * 1024 * 1024) {
                alert('Ukuran file terlalu besar (maksimal 2MB)');
                return;
            }

            // Validasi tipe file
            if (!file.type.startsWith('image/')) {
                alert('File harus berupa gambar');
                return;
            }

            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleRemoveImage = () => {
        setSelectedFile(null);
        setPreviewUrl('');
        setFormData(prev => ({ ...prev, gambar_url: '' }));
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            let finalGambarUrl = formData.gambar_url;

            // Handle File Upload if there's a selected file
            if (selectedFile) {
                const fileExt = selectedFile.name.split('.').pop();
                const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
                const filePath = `${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from('lomba-images')
                    .upload(filePath, selectedFile);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('lomba-images')
                    .getPublicUrl(filePath);

                finalGambarUrl = publicUrl;
            }

            // Prepare data for submission
            const payload = {
                ...formData,
                gambar_url: finalGambarUrl,
                // Convert dates to ISO strings with timezone if needed, but Supabase handles ISO well
                tanggal_mulai: new Date(formData.tanggal_mulai).toISOString(),
                tanggal_selesai: new Date(formData.tanggal_selesai).toISOString(),
                batas_registrasi: new Date(formData.batas_registrasi).toISOString(),
            };

            let error;

            if (initialData?.id) {
                // Update
                const { error: updateError } = await supabase
                    .from('lomba')
                    .update(payload)
                    .eq('id', initialData.id);
                error = updateError;
            } else {
                // Create
                const { error: insertError } = await supabase
                    .from('lomba')
                    .insert([payload]);
                error = insertError;
            }

            if (error) throw error;

            alert(initialData ? 'Lomba berhasil diperbarui!' : 'Lomba berhasil ditambahkan!');
            router.push('/admin/lomba');
            router.refresh();
        } catch (error: any) {
            console.error('Error saving lomba:', error);
            alert('Gagal menyimpan data: ' + error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
                <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Informasi Dasar</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lomba</label>
                        <input
                            type="text"
                            name="nama"
                            required
                            value={formData.nama}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 focus:border-transparent outline-none transition-all"
                            placeholder="Contoh: Lomba Balap Karung"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                        <input
                            type="text"
                            name="kategori"
                            required
                            value={formData.kategori}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                            placeholder="Contoh: Olahraga"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                        >
                            <option value="aktif">Aktif</option>
                            <option value="ditutup">Ditutup</option>
                            <option value="selesai">Selesai</option>
                        </select>
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Singkat</label>
                        <textarea
                            name="deskripsi"
                            rows={3}
                            value={formData.deskripsi}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                            placeholder="Jelaskan secara singkat tentang lomba ini..."
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
                <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Jadwal & Ketentuan</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Mulai</label>
                        <input
                            type="datetime-local"
                            name="tanggal_mulai"
                            value={formData.tanggal_mulai}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Selesai</label>
                        <input
                            type="datetime-local"
                            name="tanggal_selesai"
                            value={formData.tanggal_selesai}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Batas Registrasi</label>
                        <input
                            type="datetime-local"
                            name="batas_registrasi"
                            value={formData.batas_registrasi}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kuota Peserta</label>
                        <input
                            type="number"
                            name="kuota_peserta"
                            value={formData.kuota_peserta}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Biaya Pendaftaran (Rp)</label>
                        <input
                            type="number"
                            name="biaya_pendaftaran"
                            value={formData.biaya_pendaftaran}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
                <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Detail Lengkap</h2>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Persyaratan</label>
                    <textarea
                        name="persyaratan"
                        rows={4}
                        value={formData.persyaratan}
                        onChange={handleChange}
                        className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                        placeholder="- Wajib membawa KTP..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hadiah</label>
                    <textarea
                        name="hadiah"
                        rows={3}
                        value={formData.hadiah}
                        onChange={handleChange}
                        className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                        placeholder="Juara 1: Rp 1.000.000..."
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kontak Person (HP/WA)</label>
                        <input
                            type="text"
                            name="kontak_person"
                            value={formData.kontak_person}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-baby-pink-500 outline-none"
                            placeholder="08123456789"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Gambar / Poster (800x600px)</label>
                        <div className="space-y-3">
                            {/* Preview Box */}
                            {previewUrl ? (
                                <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 group">
                                    <img
                                        src={previewUrl}
                                        alt="Preview"
                                        className="w-full h-full object-contain"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                                        title="Hapus Gambar"
                                    >
                                        <Trash className="w-4 h-4" />
                                    </button>
                                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        {selectedFile ? 'File Baru terpilih' : 'Gambar saat ini'}
                                    </div>
                                </div>
                            ) : (
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full h-48 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-baby-pink-400 hover:bg-baby-pink-50 transition-colors group"
                                >
                                    <Upload className="w-8 h-8 text-gray-400 group-hover:text-baby-pink-500 mb-2" />
                                    <p className="text-sm text-gray-500 group-hover:text-gray-700">Klik untuk upload gambar</p>
                                    <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF (Max 2MB)</p>
                                    <p className="text-xs text-baby-pink-500 mt-1">Rekomendasi: Rasio 4:3 atau 16:9 (Min. 800x600px)</p>
                                </div>
                            )}

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end space-x-4 pt-4">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                    disabled={isSubmitting}
                >
                    Batal
                </button>
                <button
                    type="submit"
                    className="px-8 py-2 rounded-lg bg-gradient-to-r from-baby-pink-500 to-orange-soft-500 text-white font-medium hover:shadow-lg hover:scale-105 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Menyimpan...
                        </>
                    ) : (
                        <>
                            <Save className="w-4 h-4 mr-2" />
                            Simpan Data
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
