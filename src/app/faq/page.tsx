"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { PageLayout } from "@/components/layout/PageLayout";
import { useProgressStore } from "@/store/progressStore";
import faqData from "@/data/faq.json";
import { 
  HelpCircle, 
  Search, 
  Filter, 
  BookOpen, 
  Heart,
  AlertTriangle,
  Phone,
  ChevronDown,
  ExternalLink,
  Mail,
  CheckCircle
} from "lucide-react";

interface FAQ {
  id: string;
  category: string;
  questions: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
}

export default function FAQPage() {
  const { markPageCompleted } = useProgressStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    markPageCompleted("faq");
  }, [markPageCompleted]);

  const filteredFAQs = faqData.faqs.filter(faq => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const matchesSearch = searchTerm === "" || 
      faq.questions.some(q => 
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Umum":
        return <BookOpen className="h-5 w-5" />;
      case "Wasting & Malnutrisi":
        return <AlertTriangle className="h-5 w-5" />;
      case "Nutrisi":
        return <Heart className="h-5 w-5" />;
      case "Layanan Kesehatan":
        return <Phone className="h-5 w-5" />;
      default:
        return <HelpCircle className="h-5 w-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Umum":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
      case "Wasting & Malnutrisi":
        return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
      case "Nutrisi":
        return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
      case "Layanan Kesehatan":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight) return text;
    
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-800 px-1 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  return (
    <PageLayout 
      title="Pertanyaan Umum (FAQ)"
      description="Temukan jawaban untuk pertanyaan-pertanyaan umum seputar gizi balita, wasting, malnutrisi, dan layanan kesehatan di Puskesmas Tinggede."
      backgroundType="none"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="secondary">
            <HelpCircle className="w-4 h-4 mr-2" />
            Bantuan
          </Badge>
        </div>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-8"
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Cari Pertanyaan
            </CardTitle>
            <CardDescription>
              Gunakan kolom pencarian dan filter untuk menemukan jawaban yang Anda butuhkan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Cari pertanyaan atau jawaban..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kategori</SelectItem>
                  {faqData.faqs.map(faq => (
                    <SelectItem key={faq.id} value={faq.category}>
                      {faq.category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Results Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-gray-400" />
            <span className="text-gray-600 dark:text-gray-300">
              Ditemukan {filteredFAQs.reduce((total, faq) => total + faq.questions.length, 0)} pertanyaan
            </span>
          </div>
          {(searchTerm || selectedCategory !== "all") && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
            >
              Reset Filter
            </Button>
          )}
        </div>
      </motion.div>

      {/* FAQ Categories */}
      <div className="space-y-6">
        {filteredFAQs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardContent className="text-center py-12">
                <HelpCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Tidak ada hasil ditemukan
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Coba gunakan kata kunci lain atau pilih kategori yang berbeda
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                  }}
                >
                  Reset Pencarian
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          filteredFAQs.map((faq, categoryIndex) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg ${getCategoryColor(faq.category)}`}>
                      {getCategoryIcon(faq.category)}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{faq.category}</CardTitle>
                      <CardDescription>
                        {faq.questions.length} pertanyaan dalam kategori ini
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {faq.questions.map((question, questionIndex) => (
                      <AccordionItem key={question.id} value={question.id}>
                        <AccordionTrigger className="text-left hover:no-underline">
                          <div className="flex items-center gap-3 flex-1">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-medium">
                              {questionIndex + 1}
                            </span>
                            <span className="text-base font-medium">
                              {highlightText(question.question, searchTerm)}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="pt-2 pl-9">
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                              {highlightText(question.answer, searchTerm)}
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Quick Help Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-12"
      >
        <Card className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Butuh Bantuan Lebih Lanjut?
            </CardTitle>
            <CardDescription>
              Jika Anda tidak menemukan jawaban yang Anda cari, hubungi kami langsung
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Hubungi Puskesmas Tinggede
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">(0451) 123456</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">info@puskesmas-tinggede.go.id</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">www.puskesmas-tinggede.go.id</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Jam Layanan
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Senin - Jumat:</span>
                    <span>08:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sabtu:</span>
                    <span>08:00 - 12:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Minggu & Hari Libur:</span>
                    <span>Tutup (Darurat only)</span>
                  </div>
                </div>
                
                <Button className="w-full" asChild>
                  <Link href="/kontak">
                    <Mail className="mr-2 h-4 w-4" />
                    Kirim Pesan
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Popular Topics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-8"
      >
        <Card>
          <CardHeader>
            <CardTitle>Topik Populer</CardTitle>
            <CardDescription>
              Pertanyaan yang sering dicari oleh pengguna lain
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">
                Cara mencegah stunting
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">
                Menu makanan balita 1 tahun
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">
                Tanda-tanda wasting
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">
                Jadwal imunisasi
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">
                ASI eksklusif
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">
                MPASI bergizi
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-12"
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Progress Pembelajaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span>FAQ</span>
                <span className="text-green-600 font-medium">Selesai</span>
              </div>
              <Progress value={100} className="h-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Lanjutkan ke materi berikutnya: Kontak
              </p>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href="/kontak">
                    Lanjut ke Kontak
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </PageLayout>
  );
}