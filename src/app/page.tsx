"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useProgressStore } from "@/store/progressStore";
import { WaveBackground, ParallaxSection } from "@/components/ui/AnimatedBackground";
import { 
  Heart, 
  BookOpen, 
  Calculator, 
  Brain, 
  Calendar, 
  Users, 
  Award,
  ArrowRight,
  CheckCircle,
  TrendingUp
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Edukasi Gizi",
    description: "Panduan lengkap gizi seimbang untuk balita",
    color: "text-blue-600",
  },
  {
    icon: Calculator,
    title: "Kalkulator Pertumbuhan",
    description: "Pantau pertumbuhan balita dengan mudah",
    color: "text-green-600",
  },
  {
    icon: Brain,
    title: "Kuis Interaktif",
    description: "Test pengetahuan gizi dengan permainan menarik",
    color: "text-purple-600",
  },
  {
    icon: Calendar,
    title: "Menu 7 Hari",
    description: "Rencana makan seimbang untuk seminggu",
    color: "text-orange-600",
  },
];

const stats = [
  { label: "Materi Edukatif", value: "10+", icon: BookOpen },
  { label: "Kuis Interaktif", value: "5+", icon: Brain },
  { label: "Menu Sehat", value: "21+", icon: Calendar },
  { label: "Pengguna Aktif", value: "1000+", icon: Users },
];

export default function Home() {
  const { markPageCompleted } = useProgressStore();

  useEffect(() => {
    // Mark home page as completed when user visits
    markPageCompleted("home");
  }, [markPageCompleted]);

  return (
    <WaveBackground className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <ParallaxSection speed={0.3}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="secondary" className="mb-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <Heart className="w-4 h-4 mr-2" />
                Puskesmas Tinggede
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Edukasi Gizi Seimbang untuk
                <span className="text-blue-600 dark:text-blue-400"> Cegah Wasting</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Platform pembelajaran interaktif untuk orang tua dan tenaga kesehatan 
                dalam mencegah wasting dan malnutrisi pada balita.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/dasar-gizi">
                    Mulai Belajar
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <Link href="/kalkulator">
                    <Calculator className="mr-2 h-4 w-4" />
                    Cek Pertumbuhan
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
                <div className="absolute -top-4 -right-4 bg-green-500 text-white rounded-full p-3">
                  <Award className="h-6 w-6" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Materi dari tenaga kesehatan profesional
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Kalkulator pertumbuhan akurat
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Menu sehat terjangkau
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Sertifikat penyelesaian
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
            </div>
          </ParallaxSection>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ParallaxSection speed={0.2}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Fitur Unggulan
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Semua yang Anda butuhkan untuk edukasi gizi balita
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    <CardHeader>
                      <Icon className={`h-8 w-8 ${feature.color}`} />
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
          </ParallaxSection>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ParallaxSection speed={0.4}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <Icon className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 dark:text-gray-300">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
          </ParallaxSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ParallaxSection speed={0.1}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Siap Mencegah Wasting pada Balita?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Bergabunglah dengan ribuan orang tua yang telah meningkatkan pengetahuan gizi mereka
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/dasar-gizi">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Mulai Sekarang
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/kontak">
                  Konsultasi dengan Ahli
                </Link>
              </Button>
            </div>
          </motion.div>
          </ParallaxSection>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-8 border-t border-gray-200/50 dark:border-gray-700/50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-sm text-gray-500 dark:text-gray-500">
              © 2025 Puskesmas Tinggede - Edukasi Gizi Seimbang
            </p>
          </div>
        </div>
      </footer>
    </WaveBackground>
  );
}