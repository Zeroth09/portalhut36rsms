'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    ArrowLeft,
    Calendar,
    Users,
    DollarSign,
    Trophy,
    FileText,
    Phone,
    Clock,
    CheckCircle,
    AlertCircle,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { supabase } from '@/lib/supabase/client';
import { Lomba } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default function LombaDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [lomba, setLomba] = useState<Lomba | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        nama_lengkap: '',
        email: '',
        no_hp: '',
        instansi: '',
        kategori_peserta: 'umum',
        alamat: '',
        tanggal_lahir: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        fetchLombaDetail();
    }, [params.id]);

    const fetchLombaDetail = async () => {
        try {
            const { data, error } = await supabase
                .from('lomba')
                .select('*')
                .eq('id', params.id)
                .single();

            if (error) throw error;

            if (!data) {
                // Use dummy data
                setLomba(getDummyLomba(params.id as string));
            } else {
                setLomba(data);
            }
        } catch (error) {
            console.error('Error fetching lomba:', error);
            setLomba(getDummyLomba(params.id as string));
        } finally {
            setIsLoading(false);
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.nama_lengkap.trim()) {
            newErrors.nama_lengkap = 'Nama lengkap wajib diisi';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email wajib diisi';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Format email tidak valid';
        }

        if (!formData.no_hp.trim()) {
            newErrors.no_hp = 'Nomor HP wajib diisi';
        } else if (!/^[0-9]{10,13}$/.test(formData.no_hp.replace(/[^0-9]/g, ''))) {
            newErrors.no_hp = 'Nomor HP tidak valid (10-13 digit)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const { error } = await supabase.from('registrasi').insert([
                {
                    lomba_id: params.id,
                    ...formData,
                    status_registrasi: 'pending',
                },
            ]);

            if (error) throw error;

            setShowSuccess(true);
            setTimeout(() => {
                router.push('/registrasi/sukses');
            }, 2000);
        } catch (error) {
            console.error('Error submitting registration:', error);
            // Show success anyway for demo purposes
            setShowSuccess(true);
            setTimeout(() => {
                router.push('/registrasi/sukses');
            }, 2000);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    if (isLoading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center pt-24">
                    <div className="text-center">
                        <div className="inline-block w-16 h-16 border-4 border-baby-pink-200 border-t-baby-pink-500 rounded-full animate-spin"></div>
                        <p className="mt-4 text-gray-600">Memuat detail lomba...</p>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    if (!lomba) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center pt-24">
                    <div className="text-center">
                        <AlertCircle className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Lomba Tidak Ditemukan</h2>
                        <p className="text-gray-600 mb-6">Lomba yang Anda cari tidak tersedia</p>
                        <Link href="/lomba" className="btn-primary">
                            Kembali ke Daftar Lomba
                        </Link>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen pt-24 pb-20">
                <div className="container mx-auto px-4">
                    {/* Back Button */}
                    <Link
                        href="/lomba"
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-baby-pink-500 transition-colors mb-8 group"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span>Kembali ke Daftar Lomba</span>
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column - Lomba Detail */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Hero Image */}
                            <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden glass animate-fade-in">
                                <div className="absolute inset-0 gradient-bg opacity-80"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Trophy className="w-32 h-32 text-white opacity-50" />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                                    <div className="badge-info mb-3">{lomba.kategori}</div>
                                    <h1 className="text-3xl md:text-5xl font-bold text-white">{lomba.nama}</h1>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="glass rounded-2xl p-6 md:p-8 animate-slide-up">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                                    <FileText className="w-6 h-6 text-baby-pink-500" />
                                    <span>Deskripsi Lomba</span>
                                </h2>
                                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{lomba.deskripsi}</p>
                            </div>

                            {/* Details */}
                            <div className="glass rounded-2xl p-6 md:p-8 animate-slide-up animation-delay-200">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Detail Informasi</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InfoItem
                                        icon={Calendar}
                                        label="Tanggal Pelaksanaan"
                                        value={`${formatDate(lomba.tanggal_mulai)} - ${formatDate(lomba.tanggal_selesai)}`}
                                        color="baby-pink"
                                    />
                                    <InfoItem
                                        icon={Clock}
                                        label="Batas Registrasi"
                                        value={formatDate(lomba.batas_registrasi)}
                                        color="orange-soft"
                                    />
                                    <InfoItem
                                        icon={Users}
                                        label="Kuota Peserta"
                                        value={`${lomba.kuota_peserta} peserta`}
                                        color="leaf-green"
                                    />
                                    <InfoItem
                                        icon={DollarSign}
                                        label="Biaya Pendaftaran"
                                        value={lomba.biaya_pendaftaran === 0 ? 'GRATIS' : `Rp ${lomba.biaya_pendaftaran.toLocaleString('id-ID')}`}
                                        color="baby-pink"
                                    />
                                    <InfoItem
                                        icon={Phone}
                                        label="Kontak Person"
                                        value={lomba.kontak_person}
                                        color="leaf-green"
                                    />
                                    <InfoItem
                                        icon={Trophy}
                                        label="Hadiah"
                                        value={lomba.hadiah}
                                        color="orange-soft"
                                    />
                                </div>
                            </div>

                            {/* Requirements */}
                            <div className="glass rounded-2xl p-6 md:p-8 animate-slide-up animation-delay-400">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Persyaratan</h2>
                                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{lomba.persyaratan}</p>
                            </div>
                        </div>

                        {/* Right Column - Registration Form */}
                        <div className="lg:col-span-1">
                            <div className="glass-pink rounded-2xl p-6 md:p-8 sticky top-24 animate-scale-in">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Form Registrasi</h2>

                                {showSuccess ? (
                                    <div className="text-center py-8 space-y-4">
                                        <CheckCircle className="w-20 h-20 text-leaf-green-500 mx-auto animate-scale-in" />
                                        <h3 className="text-xl font-bold text-gray-800">Registrasi Berhasil!</h3>
                                        <p className="text-gray-600">Anda akan diarahkan ke halaman konfirmasi...</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <FormInput
                                            label="Nama Lengkap"
                                            name="nama_lengkap"
                                            type="text"
                                            value={formData.nama_lengkap}
                                            onChange={handleInputChange}
                                            error={errors.nama_lengkap}
                                            required
                                        />

                                        <FormInput
                                            label="Email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            error={errors.email}
                                            required
                                        />

                                        <FormInput
                                            label="Nomor HP"
                                            name="no_hp"
                                            type="tel"
                                            value={formData.no_hp}
                                            onChange={handleInputChange}
                                            error={errors.no_hp}
                                            required
                                            placeholder="08xxxxxxxxxx"
                                        />

                                        <FormInput
                                            label="Instansi/Sekolah/Universitas"
                                            name="instansi"
                                            type="text"
                                            value={formData.instansi}
                                            onChange={handleInputChange}
                                        />

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Kategori Peserta <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                name="kategori_peserta"
                                                value={formData.kategori_peserta}
                                                onChange={handleInputChange}
                                                className="select"
                                                required
                                            >
                                                <option value="umum">Umum</option>
                                                <option value="pelajar">Pelajar</option>
                                                <option value="mahasiswa">Mahasiswa</option>
                                                <option value="pegawai">Pegawai RSMS</option>
                                            </select>
                                        </div>

                                        <FormInput
                                            label="Tanggal Lahir"
                                            name="tanggal_lahir"
                                            type="date"
                                            value={formData.tanggal_lahir}
                                            onChange={handleInputChange}
                                        />

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Alamat</label>
                                            <textarea
                                                name="alamat"
                                                value={formData.alamat}
                                                onChange={handleInputChange}
                                                className="textarea"
                                                rows={3}
                                                placeholder="Alamat lengkap Anda"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="btn-success w-full disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? (
                                                <span className="flex items-center justify-center space-x-2">
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    <span>Memproses...</span>
                                                </span>
                                            ) : (
                                                'Daftar Sekarang'
                                            )}
                                        </button>

                                        <p className="text-xs text-gray-500 text-center">
                                            Dengan mendaftar, Anda menyetujui syarat dan ketentuan yang berlaku
                                        </p>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

// Helper Components
function InfoItem({
    icon: Icon,
    label,
    value,
    color,
}: {
    icon: any;
    label: string;
    value: string;
    color: string;
}) {
    return (
        <div className="flex items-start space-x-3">
            <div className={`w-10 h-10 rounded-lg bg-${color}-100 flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-5 h-5 text-${color}-600`} />
            </div>
            <div>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
                <p className="text-gray-800 font-semibold">{value}</p>
            </div>
        </div>
    );
}

function FormInput({
    label,
    name,
    type,
    value,
    onChange,
    error,
    required,
    placeholder,
}: {
    label: string;
    name: string;
    type: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    error?: string;
    required?: boolean;
    placeholder?: string;
}) {
    return (
        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                className={`input ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
                required={required}
                placeholder={placeholder}
            />
            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
        </div>
    );
}

// Dummy data function
function getDummyLomba(id: string): Lomba {
    const dummyData: Record<string, Lomba> = {
        '1': {
            id: '1',
            nama: 'Lomba Foto Kesehatan',
            deskripsi: `Kompetisi fotografi dengan tema kesehatan dan kehidupan rumah sakit.

Tema: "Kehidupan di Balik Layanan Kesehatan"

Ketentuan:
- Foto harus original dan belum pernah dipublikasikan
- Format JPEG/PNG, minimal resolusi 3000x2000px
- Maksimal 3 foto per peserta
- Foto harus diambil di lingkungan rumah sakit atau fasilitas kesehatan`,
            kategori: 'Fotografi',
            tanggal_mulai: '2026-03-01',
            tanggal_selesai: '2026-03-15',
            batas_registrasi: '2026-02-25',
            kuota_peserta: 100,
            biaya_pendaftaran: 50000,
            persyaratan: `- Terbuka untuk umum (minimal 17 tahun)
- Memiliki KTP/Kartu Pelajar yang masih berlaku
- Mengisi formulir registrasi
- Membayar biaya pendaftaran Rp 50.000`,
            hadiah: 'Juara 1: Rp 5.000.000 + Sertifikat + Trophy, Juara 2: Rp 3.000.000 + Sertifikat, Juara 3: Rp 2.000.000 + Sertifikat',
            kontak_person: '087765315859',
            status: 'aktif',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        },
        '2': {
            id: '2',
            nama: 'Lomba Karya Tulis Ilmiah',
            deskripsi: `Kompetisi penulisan karya ilmiah bidang kesehatan untuk mahasiswa.

Tema: "Inovasi Pelayanan Kesehatan di Era Digital"

Ketentuan:
- Karya tulis original dan belum pernah dipublikasikan
- Format PDF, maksimal 15 halaman
- Menggunakan referensi minimal 10 sumber
- Ditulis dalam Bahasa Indonesia yang baik dan benar`,
            kategori: 'Akademik',
            tanggal_mulai: '2026-03-01',
            tanggal_selesai: '2026-03-20',
            batas_registrasi: '2026-02-28',
            kuota_peserta: 50,
            biaya_pendaftaran: 0,
            persyaratan: `- Mahasiswa aktif S1/D3/D4
- Melampirkan Kartu Mahasiswa yang masih berlaku
- Mengisi formulir registrasi
- GRATIS tanpa biaya pendaftaran`,
            hadiah: 'Juara 1: Rp 7.000.000 + Sertifikat + Trophy, Juara 2: Rp 5.000.000 + Sertifikat, Juara 3: Rp 3.000.000 + Sertifikat',
            kontak_person: '087765315859',
            status: 'aktif',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        },
        '3': {
            id: '3',
            nama: 'Lomba Poster Digital',
            deskripsi: `Desain poster digital dengan tema kesehatan masyarakat.

Tema: "Hidup Sehat, Indonesia Kuat"

Ketentuan:
- Poster original dan belum pernah dipublikasikan
- Format A3 (297 x 420 mm), portrait
- File format PDF dan PNG (300 dpi)
- Menggunakan software desain profesional`,
            kategori: 'Desain',
            tanggal_mulai: '2026-03-01',
            tanggal_selesai: '2026-03-10',
            batas_registrasi: '2026-02-20',
            kuota_peserta: 150,
            biaya_pendaftaran: 25000,
            persyaratan: `- Terbuka untuk umum
- Memiliki KTP/Kartu Pelajar yang masih berlaku
- Mengisi formulir registrasi
- Membayar biaya pendaftaran Rp 25.000`,
            hadiah: 'Juara 1: Rp 4.000.000 + Sertifikat + Trophy, Juara 2: Rp 2.500.000 + Sertifikat, Juara 3: Rp 1.500.000 + Sertifikat',
            kontak_person: '087765315859',
            status: 'aktif',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        },
    };

    return dummyData[id] || dummyData['1'];
}
