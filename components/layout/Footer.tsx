'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Heart } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="glass-pink mt-20">
            <div className="container mx-auto px-4 py-12">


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
                                href="https://portoiqik.vercel.app/"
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
