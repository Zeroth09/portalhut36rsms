'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Lomba, Registrasi } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Users, Building2, Calendar, Trophy } from 'lucide-react';

interface LombaWithPeserta extends Lomba {
    registrasi: Registrasi[];
}

export default function PesertaPage() {
    const [lombaList, setLombaList] = useState<LombaWithPeserta[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchPeserta = async () => {
            try {
                const { data, error } = await supabase
                    .from('lomba')
                    .select('*, registrasi(*)')
                    .order('nama', { ascending: true });

                if (error) throw error;

                // Sort registrasi by created_at desc inside each lomba
                const formattedData = (data as unknown as LombaWithPeserta[]).map((lomba) => ({
                    ...lomba,
                    registrasi: lomba.registrasi.sort((a, b) =>
                        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                    ),
                }));

                setLombaList(formattedData || []);
            } catch (error) {
                console.error('Error fetching peserta:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPeserta();
    }, []);

    return (
        <div className="min-h-screen bg-baby-pink-50/30 pb-20">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-baby-pink-100">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center space-x-2 text-gray-600 hover:text-baby-pink-600 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span className="font-medium">Kembali ke Beranda</span>
                    </Link>
                    <div className="flex items-center space-x-2">
                        <div className="relative w-8 h-8">
                            <Image
                                src="/logotransparent.png"
                                alt="Logo HUT RSMS"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="font-bold text-gray-800">HUT RSMS</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 pt-10">
                <div className="text-center mb-12 animate-fade-in">
                    <h1 className="text-4xl font-bold mb-4 gradient-text">Daftar Peserta Terdaftar</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Berikut adalah daftar peserta yang telah melakukan registrasi pada setiap kategori lomba HUT RSMS ke-36.
                    </p>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 gap-8 animate-pulse">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white rounded-2xl p-6 h-64"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-8">
                        {lombaList.map((lomba, index) => (
                            <div
                                key={lomba.id}
                                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-baby-pink-100 animate-slide-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="p-6 border-b border-baby-pink-50 bg-baby-pink-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white shadow-md">
                                            <Trophy className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-800">{lomba.nama}</h2>
                                            <p className="text-sm text-gray-500 flex items-center mt-1">
                                                <Calendar className="w-3 h-3 mr-1" />
                                                Status: <span className={`ml-1 font-medium ${lomba.status === 'aktif' ? 'text-leaf-green-600' : 'text-red-500'}`}>{lomba.status}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-baby-pink-100 shadow-sm">
                                        <Users className="w-5 h-5 text-baby-pink-500" />
                                        <span className="font-bold text-gray-800">{lomba.registrasi.length}</span>
                                        <span className="text-gray-500 text-sm">Peserta</span>
                                    </div>
                                </div>

                                <div className="p-0 overflow-x-auto">
                                    {lomba.registrasi.length > 0 ? (
                                        <table className="w-full text-left">
                                            <thead className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                                                <tr>
                                                    <th className="px-6 py-4 font-semibold">No</th>
                                                    <th className="px-6 py-4 font-semibold">Nama Peserta</th>
                                                    <th className="px-6 py-4 font-semibold">Instansi / Asal</th>
                                                    <th className="px-6 py-4 font-semibold">Tanggal Daftar</th>

                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100">
                                                {lomba.registrasi.map((peserta, idx) => (
                                                    <tr key={peserta.id} className="hover:bg-baby-pink-50/10 transition-colors">
                                                        <td className="px-6 py-4 text-gray-500 w-16">{idx + 1}</td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center space-x-3">
                                                                <div className="w-8 h-8 rounded-full bg-baby-pink-100 flex items-center justify-center text-baby-pink-600 font-bold text-xs">
                                                                    {peserta.nama_lengkap.charAt(0).toUpperCase()}
                                                                </div>
                                                                <span className="font-medium text-gray-800">{peserta.nama_lengkap}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-gray-600">
                                                            <div className="flex items-center space-x-2">
                                                                <Building2 className="w-4 h-4 text-gray-400" />
                                                                <span>{peserta.instansi || '-'}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-gray-500 text-sm">
                                                            {new Date(peserta.created_at).toLocaleDateString('id-ID', {
                                                                day: 'numeric',
                                                                month: 'short',
                                                                year: 'numeric'
                                                            })}
                                                        </td>

                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    ) : (
                                        <div className="p-8 text-center text-gray-500 bg-gray-50/50">
                                            <Users className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                                            <p>Belum ada peserta yang mendaftar di kategori ini.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
