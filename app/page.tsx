'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Calendar, Trophy, Users, ArrowRight, Sparkles, PartyPopper, Award, Clock, MapPin } from 'lucide-react';

import Footer from '@/components/layout/Footer';
import { supabase } from '@/lib/supabase/client';
import { Lomba } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default function HomePage() {
  const [lombaList, setLombaList] = useState<Lomba[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLomba = async () => {
      try {
        const { data, error } = await supabase
          .from('lomba')
          .select('*')
          .eq('status', 'aktif')
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (!data || data.length === 0) {
          setLombaList(dummyLomba);
        } else {
          setLombaList(data);
        }
      } catch (error) {
        console.error('Error fetching lomba:', error);
        setLombaList(dummyLomba);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLomba();
  }, []);



  return (
    <>


      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-10">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-baby-pink-300/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-leaf-green-300/30 rounded-full blur-3xl animate-float animation-delay-400"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-soft-300/30 rounded-full blur-3xl animate-float animation-delay-200"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center space-y-2 animate-fade-in">
            {/* Logo */}
            <div className="flex justify-center">
              <div className="relative w-40 h-40 hover:scale-105 transition-transform duration-300 drop-shadow-xl">
                <Image
                  src="/logotransparent.png"
                  alt="Logo HUT RSMS ke-36"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="block text-gray-800 animate-slide-up">Selamat Datang di</span>
              <span className="block gradient-text text-6xl md:text-8xl animate-slide-up animation-delay-200">
                HUT RSMS ke-36
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto animate-slide-up animation-delay-400">
              Ikuti berbagai lomba dan kegiatan menarik dalam rangka perayaan HUT RSMS ke-36.
            </p>

            <div className="pt-6 animate-slide-up animation-delay-600">
              <Link
                href="/peserta"
                className="inline-flex items-center space-x-2 bg-white text-baby-pink-600 border-2 border-baby-pink-100 px-8 py-3 rounded-full font-semibold hover:bg-baby-pink-50 hover:border-baby-pink-200 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Users className="w-5 h-5" />
                <span>Lihat Peserta Terdaftar</span>
              </Link>
            </div>
          </div>
        </div>
      </section>



      {/* Lomba List Section */}
      < section className="py-20 relative bg-gray-50/50" >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Daftar <span className="gradient-text">Lomba</span>
            </h2>
            <p className="text-xl text-gray-600">
              Pilih lomba favoritmu dan daftarkan dirimu segera!
            </p>
          </div>

          {isLoading ? (
            <div className="text-center py-20">
              <div className="inline-block w-16 h-16 border-4 border-baby-pink-200 border-t-baby-pink-500 rounded-full animate-spin"></div>
              <p className="mt-4 text-gray-600">Memuat data lomba...</p>
            </div>
          ) : lombaList.length === 0 ? (
            <div className="text-center py-20">
              <Trophy className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-600">Tidak ada lomba yang ditemukan</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {lombaList.map((lomba, index) => (
                <LombaCard key={lomba.id} lomba={lomba} index={index} />
              ))}
            </div>
          )}
        </div>
      </section >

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
      {/* Image Placeholder */}
      {/* Image or Placeholder */}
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
          {lomba.biaya_pendaftaran > 0 ? (
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-orange-soft-500" />
              <span className="font-semibold text-orange-soft-600">
                Rp {lomba.biaya_pendaftaran.toLocaleString('id-ID')}
              </span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-leaf-green-500" />
              <span className="font-semibold text-leaf-green-600">
                GRATIS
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

// Dummy data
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
    kontak_person: '087765315859',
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
    kontak_person: '085337676068',
    status: 'aktif',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];
