'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Calendar, Trophy, Users, ArrowRight, Sparkles, PartyPopper, Award } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Countdown to event date (example: 1 Maret 2026)
  useEffect(() => {
    const eventDate = new Date('2026-03-01T00:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Trophy,
      title: 'Berbagai Lomba Menarik',
      description: 'Ikuti berbagai lomba dengan hadiah menarik untuk semua kategori',
      color: 'baby-pink',
    },
    {
      icon: Users,
      title: 'Terbuka untuk Umum',
      description: 'Semua kalangan dapat berpartisipasi dalam kegiatan kami',
      color: 'leaf-green',
    },
    {
      icon: Award,
      title: 'Hadiah Menarik',
      description: 'Raih kesempatan memenangkan hadiah jutaan rupiah',
      color: 'orange-soft',
    },
  ];

  const stats = [
    { number: '10+', label: 'Lomba & Kegiatan', icon: Trophy },
    { number: '500+', label: 'Peserta Terdaftar', icon: Users },
    { number: '50Jt+', label: 'Total Hadiah', icon: Award },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-baby-pink-300/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-leaf-green-300/30 rounded-full blur-3xl animate-float animation-delay-400"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-soft-300/30 rounded-full blur-3xl animate-float animation-delay-200"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 glass-pink px-6 py-3 rounded-full animate-bounce-slow">
              <Sparkles className="w-5 h-5 text-baby-pink-500" />
              <span className="font-semibold text-baby-pink-700">Celebrating 36 Years of Excellence</span>
              <PartyPopper className="w-5 h-5 text-orange-soft-500" />
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="block text-gray-800 animate-slide-up">Selamat Datang di</span>
              <span className="block gradient-text text-6xl md:text-8xl mt-2 animate-slide-up animation-delay-200">
                HUT RSMS ke-36
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto animate-slide-up animation-delay-400">
              Ikuti berbagai lomba dan kegiatan menarik dalam rangka perayaan HUT RSMS ke-36.
              Daftar sekarang dan raih kesempatan memenangkan hadiah jutaan rupiah!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animation-delay-600">
              <Link href="/lomba" className="btn-primary text-lg px-8 py-4 flex items-center space-x-2">
                <Trophy className="w-5 h-5" />
                <span>Lihat Semua Lomba</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/#tentang" className="btn-secondary text-lg px-8 py-4">
                Pelajari Lebih Lanjut
              </Link>
            </div>

            {/* Countdown Timer */}
            <div className="mt-12 animate-scale-in animation-delay-600">
              <p className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wider">
                Countdown to Event
              </p>
              <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[
                  { value: timeLeft.days, label: 'Hari' },
                  { value: timeLeft.hours, label: 'Jam' },
                  { value: timeLeft.minutes, label: 'Menit' },
                  { value: timeLeft.seconds, label: 'Detik' },
                ].map((item, index) => (
                  <div key={index} className="glass-pink rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
                    <div className="text-4xl md:text-5xl font-bold gradient-text">
                      {String(item.value).padStart(2, '0')}
                    </div>
                    <div className="text-sm text-gray-600 mt-2 font-medium">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="card-hover text-center group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="w-12 h-12 mx-auto text-baby-pink-500 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-4xl font-bold gradient-text mt-4">{stat.number}</h3>
                  <p className="text-gray-600 mt-2 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Mengapa Ikut <span className="gradient-text">HUT RSMS ke-36?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Berbagai keuntungan dan pengalaman menarik menanti Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`card-hover glass-${feature.color} group`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${feature.color}-400 to-${feature.color}-600 flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-12">
            <div className="text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
                Tentang <span className="gradient-text">HUT RSMS ke-36</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Rumah Sakit Muhammadiyah Selogiri (RSMS) merayakan hari ulang tahun ke-36 dengan mengadakan
                berbagai lomba dan kegiatan yang melibatkan masyarakat luas. Acara ini bertujuan untuk
                mempererat hubungan dengan masyarakat serta memberikan wadah bagi talenta-talenta muda
                untuk berkompetisi secara sehat.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Dengan tema <span className="font-semibold text-baby-pink-600">&quot;Celebrating Excellence&quot;</span>,
                kami mengajak seluruh lapisan masyarakat untuk berpartisipasi dalam berbagai lomba menarik
                dengan total hadiah mencapai puluhan juta rupiah.
              </p>
              <div className="pt-6">
                <Link href="/lomba" className="btn-primary inline-flex items-center space-x-2">
                  <span>Daftar Sekarang</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              Siap untuk <span className="gradient-text">Berkompetisi?</span>
            </h2>
            <p className="text-xl text-gray-600">
              Jangan lewatkan kesempatan emas ini! Daftar sekarang dan tunjukkan bakatmu.
            </p>
            <Link href="/lomba" className="btn-primary text-lg px-10 py-5 inline-flex items-center space-x-3">
              <Trophy className="w-6 h-6" />
              <span>Lihat Semua Lomba</span>
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
