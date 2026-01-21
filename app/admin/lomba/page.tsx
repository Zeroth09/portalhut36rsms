'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Lomba } from '@/lib/types';
import Link from 'next/link';
import { Plus, Edit, Trash2, ArrowLeft, Search, Filter } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LombaManagementPage() {
    const [lombaList, setLombaList] = useState<Lomba[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    const fetchLomba = async () => {
        setIsLoading(true);
        try {
            const { data, error } = await supabase
                .from('lomba')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setLombaList(data || []);
        } catch (error) {
            console.error('Error fetching lomba:', error);
            alert('Gagal mengambil data lomba');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchLomba();
    }, []);

    const handleDelete = async (id: string, nama: string) => {
        if (!confirm(`Apakah Anda yakin ingin menghapus lomba "${nama}"?`)) return;

        try {
            const { error } = await supabase
                .from('lomba')
                .delete()
                .eq('id', id);

            if (error) throw error;

            alert('Lomba berhasil dihapus');
            fetchLomba(); // Refresh list
        } catch (error) {
            console.error('Error deleting lomba:', error);
            alert('Gagal menghapus lomba');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/admin"
                            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-600" />
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Manajemen Lomba</h1>
                            <p className="text-xs text-gray-500">Kelola data lomba dan kegiatan</p>
                        </div>
                    </div>
                    <Link
                        href="/admin/lomba/create"
                        className="btn-primary flex items-center space-x-2"
                    >
                        <Plus className="w-4 h-4" />
                        <span className="hidden md:inline">Tambah Lomba</span>
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 pt-8">
                {/* Stats/Filters can go here */}

                {isLoading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white p-6 rounded-xl shadow-sm animate-pulse h-24"></div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold text-gray-600">Nama Lomba</th>
                                        <th className="px-6 py-4 font-semibold text-gray-600">Kategori</th>
                                        <th className="px-6 py-4 font-semibold text-gray-600 whitespace-nowrap">Tgl Mulai</th>
                                        <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
                                        <th className="px-6 py-4 font-semibold text-gray-600 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {lombaList.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                                Belum ada data lomba. Silakan tambah data baru.
                                            </td>
                                        </tr>
                                    ) : (
                                        lombaList.map((lomba) => (
                                            <tr key={lomba.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="font-medium text-gray-800">{lomba.nama}</div>
                                                    <div className="text-xs text-gray-500 truncate max-w-xs">{lomba.deskripsi?.substring(0, 60)}...</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                                                        {lomba.kategori}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                                                    {new Date(lomba.tanggal_mulai).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${lomba.status === 'aktif' ? 'bg-green-100 text-green-700' :
                                                            lomba.status === 'selesai' ? 'bg-gray-100 text-gray-700' :
                                                                'bg-yellow-100 text-yellow-700'
                                                        }`}>
                                                        {lomba.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end space-x-2">
                                                        <Link
                                                            href={`/admin/lomba/edit/${lomba.id}`}
                                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                            title="Edit"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(lomba.id, lomba.nama)}
                                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                            title="Hapus"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
