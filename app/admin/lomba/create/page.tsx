'use client';

import LombaForm from '@/components/admin/LombaForm';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreateLombaPage() {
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
                    <h1 className="text-xl font-bold text-gray-800">Tambah Lomba Baru</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 pt-8">
                <div className="max-w-4xl mx-auto">
                    <LombaForm />
                </div>
            </div>
        </div>
    );
}
