'use client';

import Link from 'next/link';
import { CheckCircle, Home, Trophy, ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function RegistrasiSuksesPage() {
    return (
        <>
            <Navbar />

            <div className="min-h-screen flex items-center justify-center pt-24 pb-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto glass rounded-3xl p-8 md:p-12 text-center animate-scale-in">
                        {/* Success Icon */}
                        <div className="mb-8">
                            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-leaf-green-400 to-leaf-green-600 flex items-center justify-center animate-bounce-slow">
                                <CheckCircle className="w-16 h-16 text-white" />
                            </div>
                        </div>

                        {/* Success Message */}
                        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
                            Registrasi <span className="gradient-text">Berhasil!</span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-8">
                            Terima kasih telah mendaftar! Kami telah menerima pendaftaran Anda.
                        </p>

                        {/* Info Box */}
                        <div className="glass-green rounded-2xl p-6 mb-8 text-left">
                            <h3 className="font-bold text-gray-800 mb-3">Langkah Selanjutnya:</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li className="flex items-start space-x-2">
                                    <span className="text-leaf-green-500 font-bold">1.</span>
                                    <span>Cek email Anda untuk konfirmasi pendaftaran</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <span className="text-leaf-green-500 font-bold">2.</span>
                                    <span>Tim kami akan menghubungi Anda dalam 1x24 jam</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <span className="text-leaf-green-500 font-bold">3.</span>
                                    <span>Ikuti instruksi lebih lanjut yang dikirimkan via email/WhatsApp</span>
                                </li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="glass-orange rounded-2xl p-6 mb-8">
                            <p className="text-gray-700">
                                <span className="font-semibold">Butuh bantuan?</span> Hubungi kami di{' '}
                                <a
                                    href="https://wa.me/6287765315859"
                                    className="text-orange-soft-600 font-bold hover:text-orange-soft-700 transition-colors"
                                >
                                    087765315859
                                </a>
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/" className="btn-secondary flex items-center space-x-2">
                                <Home className="w-5 h-5" />
                                <span>Kembali ke Beranda</span>
                            </Link>
                            <Link href="/lomba" className="btn-primary flex items-center space-x-2">
                                <Trophy className="w-5 h-5" />
                                <span>Lihat Lomba Lainnya</span>
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
