'use client';

import Link from 'next/link';
import { Lock, ArrowLeft, Shield, Database, Users } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function AdminPage() {
    return (
        <>
            <Navbar />

            <div className="min-h-screen flex items-center justify-center pt-24 pb-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto">
                        {/* Back Button */}
                        <Link
                            href="/"
                            className="inline-flex items-center space-x-2 text-gray-600 hover:text-baby-pink-500 transition-colors mb-8 group"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span>Kembali ke Beranda</span>
                        </Link>

                        {/* Admin Login Card */}
                        <div className="glass rounded-3xl p-8 md:p-12 animate-scale-in">
                            <div className="text-center mb-8">
                                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-baby-pink-400 to-orange-soft-500 flex items-center justify-center mb-6">
                                    <Shield className="w-10 h-10 text-white" />
                                </div>
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                                    Admin <span className="gradient-text">Dashboard</span>
                                </h1>
                                <p className="text-gray-600">
                                    Area khusus untuk administrator sistem
                                </p>
                            </div>

                            {/* Info Box */}
                            <div className="glass-pink rounded-2xl p-6 mb-8">
                                <div className="flex items-start space-x-3">
                                    <Lock className="w-6 h-6 text-baby-pink-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-2">Fitur Admin Dashboard</h3>
                                        <ul className="space-y-2 text-sm text-gray-600">
                                            <li className="flex items-center space-x-2">
                                                <Database className="w-4 h-4 text-leaf-green-500" />
                                                <Link href="/admin/lomba" className="hover:text-leaf-green-600 hover:underline">
                                                    Manajemen Lomba & Kegiatan (CRUD)
                                                </Link>
                                            </li>
                                            <li className="flex items-center space-x-2">
                                                <Users className="w-4 h-4 text-orange-soft-500" />
                                                <span>Manajemen Registrasi Peserta</span>
                                            </li>
                                            <li className="flex items-center space-x-2">
                                                <Shield className="w-4 h-4 text-baby-pink-500" />
                                                <span>Dashboard Statistik & Analytics</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Coming Soon Message */}
                            <div className="text-center space-y-4">
                                <div className="inline-block glass-orange px-6 py-3 rounded-full">
                                    <p className="font-semibold text-orange-soft-700">
                                        🚧 Admin Dashboard Coming Soon
                                    </p>
                                </div>
                                <p className="text-gray-600">
                                    Fitur admin dashboard sedang dalam tahap pengembangan. <br />
                                    Untuk saat ini, Anda dapat menggunakan Supabase Dashboard untuk manajemen data.
                                </p>

                                <div className="pt-6">
                                    <a
                                        href="https://supabase.com/dashboard"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary inline-flex items-center space-x-2"
                                    >
                                        <Database className="w-5 h-5" />
                                        <span>Buka Supabase Dashboard</span>
                                    </a>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                                <p className="text-sm text-gray-600">
                                    Butuh bantuan? Hubungi developer di{' '}
                                    <a
                                        href="https://wa.me/6287765315859"
                                        className="text-baby-pink-600 font-semibold hover:text-baby-pink-700 transition-colors"
                                    >
                                        087765315859
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
