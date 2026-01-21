'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Filter, Calendar, Users, Trophy, ArrowRight, Clock, MapPin } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { supabase } from '@/lib/supabase/client';
import { Lomba } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default function LombaPage() {
    const [lombaList, setLombaList] = useState<Lomba[]>([]);
    const [filteredLomba, setFilteredLomba] = useState<Lomba[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedKategori, setSelectedKategori] = useState('all');
    const [isLoading, setIsLoading] = useState(true);

    // Fetch lomba from Supabase
    useEffect(() => {
        fetchLomba();
    }, []);

    const fetchLomba = async () => {
        try {
            const { data, error } = await supabase
                .from('lomba')
                .select('*')
                .eq('status', 'aktif')
                .order('created_at', { ascending: false });

            if (error) throw error;

            // If no data from Supabase, use dummy data
            if (!data || data.length === 0) {
                setLombaList(dummyLomba);
                setFilteredLomba(dummyLomba);
            } else {
                setLombaList(data);
                setFilteredLomba(data);
            }
        } catch (error) {
            console.error('Error fetching lomba:', error);
            // Use dummy data on error
            setLombaList(dummyLomba);
            setFilteredLomba(dummyLomba);
        } finally {
            setIsLoading(false);
        }
    };

    // Filter lomba based on search and category
    useEffect(() => {
        let filtered = lombaList;

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(
                (lomba) =>
                    lomba.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    lomba.deskripsi.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Filter by category
        if (selectedKategori !== 'all') {
            filtered = filtered.filter((lomba) => lomba.kategori === selectedKategori);
        }

        setFilteredLomba(filtered);
    }, [searchQuery, selectedKategori, lombaList]);

    // Get unique categories
    const categories = ['all', ...Array.from(new Set(lombaList.map((lomba) => lomba.kategori)))];

    return (
        <>
            <Navbar />

            <div className="min-h-screen pt-24 pb-20">
                <div className="container mx-auto px-4">
                    {/* Header */}
                    <div className="text-center mb-12 animate-fade-in">
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
                            Daftar <span className="gradient-text">Lomba & Kegiatan</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Pilih lomba yang sesuai dengan minat dan bakatmu. Daftar sekarang dan raih kemenanganmu!
                        </p>
                    </div>

                    {/* Search and Filter */}
                    <div className="mb-12 space-y-4 animate-slide-up">
                        <div className="glass rounded-2xl p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Search */}
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        placeholder="Cari lomba..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="input pl-12"
                                    />
                                </div>

                                {/* Category Filter */}
                                <div className="relative">
                                    <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <select
                                        value={selectedKategori}
                                        onChange={(e) => setSelectedKategori(e.target.value)}
                                        className="select pl-12"
                                    >
                                        {categories.map((category) => (
                                            <option key={category} value={category}>
                                                {category === 'all' ? 'Semua Kategori' : category}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Results count */}
                        <div className="text-center text-gray-600">
                            Menampilkan <span className="font-semibold text-baby-pink-600">{filteredLomba.length}</span> lomba
                        </div>
                    </div>

                    {/* Lomba Grid */}
                    {isLoading ? (
                        <div className="text-center py-20">
                            <div className="inline-block w-16 h-16 border-4 border-baby-pink-200 border-t-baby-pink-500 rounded-full animate-spin"></div>
                            <p className="mt-4 text-gray-600">Memuat data lomba...</p>
                        </div>
                    ) : filteredLomba.length === 0 ? (
                        <div className="text-center py-20">
                            <Trophy className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                            <p className="text-xl text-gray-600">Tidak ada lomba yang ditemukan</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredLomba.map((lomba, index) => (
                                <LombaCard key={lomba.id} lomba={lomba} index={index} />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </>
    );
}

// Lomba Card Component
function LombaCard({ lomba, index }: { lomba: Lomba; index: number }) {
    const isDeadlineSoon = new Date(lomba.batas_registrasi) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    return (
        <div
            className="card-hover group animate-scale-in"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Image */}
            <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-gray-100">
                {lomba.gambar_url ? (
                    <img
                        src={lomba.gambar_url}
                        alt={lomba.nama}
                        className="w-full h-full object-contain bg-gray-50 transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <>
                        <div className="absolute inset-0 gradient-bg opacity-80"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Trophy className="w-20 h-20 text-white opacity-50" />
                        </div>
                    </>
                )}
                {isDeadlineSoon && (
                    <div className="absolute top-4 right-4 badge-warning animate-pulse">
                        <Clock className="w-4 h-4 mr-1" />
                        Segera Ditutup
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="space-y-3">
                {/* Category Badge */}
                <div className="badge-info">
                    {lomba.kategori}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-800 group-hover:text-baby-pink-500 transition-colors">
                    {lomba.nama}
                </h3>

                {/* Description */}
                <p className="text-gray-600 line-clamp-2">
                    {lomba.deskripsi}
                </p>

                {/* Info */}
                <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-baby-pink-500" />
                        <span>Batas: {formatDate(lomba.batas_registrasi)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-leaf-green-500" />
                        <span>Kuota: {lomba.kuota_peserta} peserta</span>
                    </div>
                    {lomba.biaya_pendaftaran > 0 && (
                        <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-orange-soft-500" />
                            <span className="font-semibold text-orange-soft-600">
                                Rp {lomba.biaya_pendaftaran.toLocaleString('id-ID')}
                            </span>
                        </div>
                    )}
                </div>

                {/* CTA Button */}
                <Link
                    href={`/lomba/${lomba.id}`}
                    className="btn-primary w-full flex items-center justify-center space-x-2 mt-4"
                >
                    <span>Lihat Detail</span>
                    <ArrowRight className="w-5 h-5" />
                </Link>
            </div>
        </div>
    );
}

// Dummy data for development
const dummyLomba: Lomba[] = [
    {
        id: '1',
        nama: 'Lomba Foto Kesehatan',
        deskripsi: 'Kompetisi fotografi dengan tema kesehatan dan kehidupan rumah sakit',
        kategori: 'Fotografi',
        tanggal_mulai: '2026-03-01',
        tanggal_selesai: '2026-03-15',
        batas_registrasi: '2026-02-25',
        kuota_peserta: 100,
        biaya_pendaftaran: 50000,
        persyaratan: 'Terbuka untuk umum',
        hadiah: 'Juara 1: Rp 5.000.000, Juara 2: Rp 3.000.000, Juara 3: Rp 2.000.000',
        kontak_person: '085337676068',
        status: 'aktif',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '2',
        nama: 'Lomba Karya Tulis Ilmiah',
        deskripsi: 'Kompetisi penulisan karya ilmiah bidang kesehatan',
        kategori: 'Akademik',
        tanggal_mulai: '2026-03-01',
        tanggal_selesai: '2026-03-20',
        batas_registrasi: '2026-02-28',
        kuota_peserta: 50,
        biaya_pendaftaran: 0,
        persyaratan: 'Mahasiswa aktif',
        hadiah: 'Juara 1: Rp 7.000.000, Juara 2: Rp 5.000.000, Juara 3: Rp 3.000.000',
        kontak_person: '085337676068',
        status: 'aktif',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '3',
        nama: 'Lomba Poster Digital',
        deskripsi: 'Desain poster digital dengan tema kesehatan masyarakat',
        kategori: 'Desain',
        tanggal_mulai: '2026-03-01',
        tanggal_selesai: '2026-03-10',
        batas_registrasi: '2026-02-20',
        kuota_peserta: 150,
        biaya_pendaftaran: 25000,
        persyaratan: 'Terbuka untuk umum',
        hadiah: 'Juara 1: Rp 4.000.000, Juara 2: Rp 2.500.000, Juara 3: Rp 1.500.000',
        kontak_person: '087765315859',
        status: 'aktif',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
];
