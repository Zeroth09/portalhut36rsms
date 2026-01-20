'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Heart } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="glass-pink mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About Section */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-xl">
                                36
                            </div>
                            <div>
                                <h3 className="font-bold text-lg gradient-text">HUT RSMS ke-36</h3>
                                <p className="text-sm text-gray-600">Celebrating Excellence</p>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Portal resmi untuk informasi dan registrasi lomba dalam rangka perayaan HUT RSMS ke-36.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="font-bold text-gray-800">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-gray-600 hover:text-baby-pink-500 transition-colors text-sm flex items-center space-x-2">
                                    <span>→</span>
                                    <span>Beranda</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/lomba" className="text-gray-600 hover:text-baby-pink-500 transition-colors text-sm flex items-center space-x-2">
                                    <span>→</span>
                                    <span>Daftar Lomba</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/#tentang" className="text-gray-600 hover:text-baby-pink-500 transition-colors text-sm flex items-center space-x-2">
                                    <span>→</span>
                                    <span>Tentang Kami</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="font-bold text-gray-800">Kontak</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-3 text-sm text-gray-600">
                                <MapPin className="w-5 h-5 text-baby-pink-500 flex-shrink-0 mt-0.5" />
                                <span>Nusa Tenggara Barat, Kec. Mataram, Kab. Mataram, NTB 83112</span>
                            </li>
                            <li className="flex items-center space-x-3 text-sm text-gray-600">
                                <Phone className="w-5 h-5 text-leaf-green-500 flex-shrink-0" />
                                <a href="https://wa.me/6287765315859" className="hover:text-leaf-green-500 transition-colors">
                                    087765315859
                                </a>
                            </li>
                            <li className="flex items-center space-x-3 text-sm text-gray-600">
                                <Mail className="w-5 h-5 text-orange-soft-500 flex-shrink-0" />
                                <span>info@rsms.id</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-8 border-t border-baby-pink-200">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-sm text-gray-600 text-center md:text-left">
                            © {currentYear} HUT RSMS ke-36. All rights reserved.
                        </p>
                        <p className="text-sm text-gray-600 flex items-center space-x-1">
                            <span>Developed with</span>
                            <Heart className="w-4 h-4 text-baby-pink-500 fill-baby-pink-500 animate-pulse" />
                            <span>by</span>
                            <a
                                href="https://webinstant.id"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-baby-pink-500 hover:text-baby-pink-600 transition-colors"
                            >
                                webinstant.id
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
