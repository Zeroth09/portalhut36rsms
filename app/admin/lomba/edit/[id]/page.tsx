'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { Lomba } from '@/lib/types';
import LombaForm from '@/components/admin/LombaForm';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function EditLombaPage() {
    const params = useParams();
    const router = useRouter();
    const [lomba, setLomba] = useState<Lomba | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchLomba = async () => {
            try {
                const { data, error } = await supabase
                    .from('lomba')
                    .select('*')
                    .eq('id', params.id)
                    .single();

                if (error) throw error;
                setLomba(data);
            } catch (error) {
                console.error('Error fetching lomba:', error);
                alert('Data lomba tidak ditemukan');
                router.push('/admin/lomba');
            } finally {
                setIsLoading(false);
            }
        };

        if (params.id) {
            fetchLomba();
        }
    }, [params.id, router]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="w-8 h-8 text-baby-pink-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center space-x-4">
                    <Link
                        href="/admin/lomba"
                        className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-600" />
                    </Link>
                    <h1 className="text-xl font-bold text-gray-800">Edit Data Lomba</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 pt-8">
                <div className="max-w-4xl mx-auto">
                    {lomba && <LombaForm initialData={lomba} />}
                </div>
            </div>
        </div>
    );
}
