"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/layout/PageLayout";
import { useProgressStore } from "@/store/progressStore";
import { 
  Apple, 
  Wheat, 
  Fish, 
  Milk, 
  Carrot, 
  Egg,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react";

const nutritionTopics = [
  {
    id: "macronutrients",
    title: "Zat Gizi Makro",
    description: "Nutrisi yang dibutuhkan dalam jumlah besar",
    icon: Wheat,
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
    content: [
      {
        subtitle: "Karbohidrat",
        description: "Sumber energi utama untuk tubuh balita",
        details: [
          "Fungsi: Sumber energi utama, mendukung aktivitas fisik dan pertumbuhan otak",
          "Kebutuhan: 130-150 gram per hari untuk balita 1-3 tahun",
          "Sumber: Nasi, roti, oatmeal, umbi-umbian, buah-buahan",
          "Tips: Pilih karbohidrat kompleks untuk energi tahan lama"
        ],
        examples: ["Nasi merah", "Roti gandum", "Oatmeal", "Kentang", "Singkong"]
      },
      {
        subtitle: "Protein",
        description: "Penting untuk pertumbuhan dan perkembangan",
        details: [
          "Fungsi: Membangun jaringan tubuh, membentuk enzim dan hormon",
          "Kebutuhan: 13-19 gram per hari untuk balita 1-3 tahun",
          "Sumber: Daging, ikan, telur, susu, kacang-kacangan",
          "Tips: Variasikan sumber protein hewani dan nabati"
        ],
        examples: ["Ayam", "Ikan", "Telur", "Tahu", "Tempe", "Kacang merah"]
      },
      {
        subtitle: "Lemak",
        description: "Esensial untuk perkembangan otak",
        details: [
          "Fungsi: Energi padat, penyerapan vitamin, perkembangan otak",
          "Kebutuhan: 30-40 gram per hari untuk balita 1-3 tahun",
          "Sumber: Minyak sayur, alpukat, kacang, ikan berlemak",
          "Tips: Pilih lemak sehat (lemak tak jenuh)"
        ],
        examples: ["Alpukat", "Minyak zaitun", "Ikan salmon", "Kacang almond", "Susu full cream"]
      }
    ]
  },
  {
    id: "micronutrients",
    title: "Zat Gizi Mikro",
    description: "Vitamin dan mineral esensial",
    icon: Carrot,
    color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    content: [
      {
        subtitle: "Vitamin A",
        description: "Penting untuk penglihatan dan imunitas",
        details: [
          "Fungsi: Kesehatan mata, sistem imun, pertumbuhan sel",
          "Sumber: Wortel, mangga, bayam, hati, telur",
          "Kekurangan: Risiko kebutaan, rentan infeksi"
        ]
      },
      {
        subtitle: "Zat Besi",
        description: "Mencegah anemia pada balita",
        details: [
          "Fungsi: Pembentukan sel darah merah, transport oksigen",
          "Sumber: Daging merah, bayam, kacang, sereal fortifikasi",
          "Kekurangan: Anemia, lelah, gangguan belajar"
        ]
      },
      {
        subtitle: "Kalsium",
        description: "Untuk tulang dan gigi kuat",
        details: [
          "Fungsi: Pembentukan tulang dan gigi, fungsi otot dan saraf",
          "Sumber: Susu, keju, yogurt, bayam, kacang kedelai",
          "Kekurangan: Risiko tulang rapuh, pertumbuhan terhambat"
        ]
      }
    ]
  },
  {
    id: "balanced-diet",
    title: "Gizi Seimbang",
    description: "Prinsip makanan seimbang untuk balita",
    icon: Apple,
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    content: [
      {
        subtitle: "Pedoman Gizi Seimbang",
        description: "Prinsip dasar pola makan sehat",
        details: [
          "Variasi makanan: Konsumsi berbagai jenis makanan",
          "Porsi tepat: Sesuaikan dengan kebutuhan usia",
          "Kebersihan: Pastikan makanan higienis",
          "Jadwal teratur: Makan 3x utama + 2-3x camilan"
        ]
      },
      {
        subtitle: "Piramida Makanan Balita",
        description: "Panduan porsi makanan",
        details: [
          "Dasar (terbanyak): Karbohidrat kompleks",
          "Tengah: Sayuran dan buah-buahan",
          "Atas: Protein hewani dan nabati",
          "Puncak (terbatas): Lemak, gula, garam"
        ]
      }
    ]
  }
];

export default function DasarGiziPage() {
  const { markPageCompleted } = useProgressStore();

  useEffect(() => {
    markPageCompleted("dasar-gizi");
  }, [markPageCompleted]);

  return (
    <PageLayout 
      title="Dasar-Dasar Gizi Balita"
      description="Pelajari prinsip-prinsip gizi seimbang yang penting untuk pertumbuhan dan perkembangan optimal balita."
      backgroundType="simple"
      backgroundVariant="moderate"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="secondary">
            <Info className="w-4 h-4 mr-2" />
            Materi Edukatif
          </Badge>
        </div>
      </motion.div>

      <Tabs defaultValue="macronutrients" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          {nutritionTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <TabsTrigger key={topic.id} value={topic.id} className="flex items-center gap-2">
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{topic.title}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {nutritionTopics.map((topic) => (
          <TabsContent key={topic.id} value={topic.id} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg ${topic.color}`}>
                      <topic.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{topic.title}</CardTitle>
                      <CardDescription className="text-base">
                        {topic.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <div className="grid gap-6">
                {topic.content.map((section, index) => (
                  <motion.div
                    key={section.subtitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-xl">{section.subtitle}</CardTitle>
                            <CardDescription>{section.description}</CardDescription>
                          </div>
                          <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {section.details && (
                          <div className="space-y-3">
                            {section.details.map((detail, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <p className="text-gray-700 dark:text-gray-300">{detail}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {section.examples && (
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                              Contoh Makanan:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {section.examples.map((example, idx) => (
                                <Badge key={idx} variant="outline" className="text-sm">
                                  {example}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Quick Tips */}
              <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-800 dark:text-blue-300">
                    <AlertCircle className="h-5 w-5" />
                    Tips Penting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-blue-700 dark:text-blue-300">
                    <li>• Berikan makanan dengan tekstur sesuai kemampuan mengunyah balita</li>
                    <li>• Hindari makanan yang bisa menyebabkan tersedak (kacang utuh, permen keras)</li>
                    <li>• Batasi gula, garam, dan makanan olahan</li>
                    <li>• Pastikan hidrasi yang cukup dengan air putih</li>
                    <li>• Konsultasikan dengan puskesmas jika ada masalah makan</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>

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
                <span>Dasar Gizi</span>
                <span className="text-green-600 font-medium">Selesai</span>
              </div>
              <Progress value={100} className="h-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Lanjutkan ke materi berikutnya: Wasting & Malnutrisi
              </p>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href="/wasting">
                    Lanjut ke Wasting & Malnutrisi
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