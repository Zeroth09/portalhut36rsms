'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Calendar, Trophy, Users } from 'lucide-react';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '/', label: 'Beranda', icon: Calendar },
        { href: '/lomba', label: 'Daftar Lomba', icon: Trophy },
        { href: '/#tentang', label: 'Tentang', icon: Users },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-lg py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform duration-300">
                            36
                        </div>
                        <div>
                            <h1 className="font-bold text-xl gradient-text">HUT RSMS</h1>
                            <p className="text-xs text-gray-600">ke-36</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="flex items-center space-x-2 text-gray-700 hover:text-baby-pink-500 transition-colors duration-200 group"
                                >
                                    <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                    <span className="font-medium">{link.label}</span>
                                </Link>
                            );
                        })}
                        <Link href="/admin" className="btn-primary">
                            Admin Login
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6 text-gray-700" />
                        ) : (
                            <Menu className="w-6 h-6 text-gray-700" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden mt-4 glass rounded-2xl p-4 animate-slide-down">
                        <div className="flex flex-col space-y-3">
                            {navLinks.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center space-x-3 p-3 rounded-xl hover:bg-baby-pink-50 transition-colors"
                                    >
                                        <Icon className="w-5 h-5 text-baby-pink-500" />
                                        <span className="font-medium text-gray-700">{link.label}</span>
                                    </Link>
                                );
                            })}
                            <Link
                                href="/admin"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="btn-primary text-center"
                            >
                                Admin Login
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
