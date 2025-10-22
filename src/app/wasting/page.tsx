"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/layout/PageLayout";
import { useProgressStore } from "@/store/progressStore";
import { 
  AlertTriangle, 
  Heart, 
  Activity, 
  Shield, 
  TrendingDown,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  Phone,
  MapPin
} from "lucide-react";

const wastingData = {
  definition: {
    title: "Apa itu Wasting dan Malnutrisi?",
    description: "Pemahaman dasar tentang masalah gizi pada balita",
    content: [
      {
        type: "wasting",
        title: "Wasting (Kurus)",
        definition: "Kondisi berat badan rendah untuk tinggi badan",
        description: "Wasting adalah indikator malnutrisi akut yang menunjukkan bahwa anak tidak mendapatkan asupan gizi yang cukup dalam waktu singkat.",
        causes: [
          "Asupan makan tidak mencukupi",
          "Infeksi berulang (diare, pneumonia)",
          "Praktik pemberian makan yang tidak tepat",
          "Kondisi sosial ekonomi yang buruk",
          "Akses terbatas ke layanan kesehatan"
        ],
        symptoms: [
          "Berat badan jauh di bawah standar",
          "Tulang tampak menonjol",
          "Wajah tampak tua",
          "Kulit keriput dan kendur",
          "Lemas dan lesu",
          "Rentan terhadap infeksi"
        ],
        whoCriteria: {
          normal: "BB/TB ≥ -2 SD",
          wasting: "BB/TB < -2 SD hingga -3 SD",
          severeWasting: "BB/TB < -3 SD"
        }
      },
      {
        type: "stunting",
        title: "Stunting (Pendek)",
        definition: "Kondisi tinggi badan rendah untuk usia",
        description: "Stunting adalah indikator malnutrisi kronis yang terjadi akibat kekurangan gizi jangka panjang sejak dalam kandungan hingga usia 2 tahun.",
        causes: [
          "Kekurangan gizi selama kehamilan",
          "Asupan gizi tidak adekuat di 1000 HPK",
          "Infeksi berulang",
          "Praktik pemberian ASI tidak optimal",
          "Sanitasi dan kebersihan yang buruk"
        ],
        symptoms: [
          "Tinggi badan di bawah standar",
          "Pertumbuhan otak terhambat",
          "Kemampuan kognitif menurun",
          "Sistem imun lemah",
          "Performa sekolah rendah"
        ],
        whoCriteria: {
          normal: "TB/U ≥ -2 SD",
          stunting: "TB/U < -2 SD hingga -3 SD",
          severeStunting: "TB/U < -3 SD"
        }
      }
    ]
  },
  prevention: {
    title: "Pencegahan Wasting dan Malnutrisi",
    description: "Langkah-langkah preventif untuk mencegah masalah gizi",
    strategies: [
      {
        icon: Heart,
        title: "Gizi Ibu Hamil",
        description: "Pencegahan dimulai sejak dalam kandungan",
        actions: [
          "Periksa kehamilan rutin",
          "Konsumsi makanan bergizi seimbang",
          "Minum tablet tambah darah",
          "Istirahat yang cukup",
          "Hindari stres berlebihan"
        ]
      },
      {
        icon: Activity,
        title: "ASI Eksklusif",
        description: "Nutrisi terbaik untuk bayi 0-6 bulan",
        actions: [
          "Berikan ASI sesuai permintaan",
          "Hindari pemberian makanan/minuman lain",
          "Pastikan ibu makan bergizi",
          "Lanjutkan ASI hingga 2 tahun",
          "Berikan MPASI yang tepat setelah 6 bulan"
        ]
      },
      {
        icon: Shield,
        title: "MPASI Bergizi",
        description: "Makanan pendamping ASI yang seimbang",
        actions: [
          "Mulai MPASI pada usia 6 bulan",
          "Berikan makanan dengan tekstur bertahap",
          "Variasi bahan makanan",
          "Jaga kebersihan makanan",
          "Anjuran makan 4-6 kali sehari"
        ]
      }
    ]
  },
  detection: {
    title: "Deteksi Dini",
    description: "Cara mengenali gejala wasting dan malnutrisi",
    methods: [
      {
        title: "Pengukuran Antropometri",
        description: "Pengukuran berat badan, tinggi badan, dan lingkar lengan atas",
        tools: [
          "Timbangan digital untuk berat badan",
          "Infantometer untuk panjang badan bayi",
          "Microtoice untuk tinggi badan anak",
          "LILA meter untuk lingkar lengan atas"
        ],
        frequency: "Pengukuran rutin setiap bulan di posyandu"
      },
      {
        title: "Pantau Pertumbuhan",
        description: "Pantau kurva pertumbuhan di KMS (Kartu Menuju Sehat)",
        indicators: [
          "Berat badan tidak naik dalam 2 bulan",
          "Berat badan turun drastis",
          "Tinggi badan tidak sesuai usia",
          "Lingkar lengan atas < 11.5 cm"
        ]
      },
      {
        title: "Gejala Klinis",
        description: "Tanda-tanda yang perlu diwaspadai",
        warningSigns: [
          "Nafsu makan menurun drastis",
          "Sering sakit (diare, batuk pilek)",
          "Lemas dan tidak aktif bermain",
          "Wajah pucat dan lesu",
          "Pertumbuhan tidak sesuai teman sebaya"
        ]
      }
    ]
  },
  treatment: {
    title: "Penanganan dan Rujukan",
    description: "Langkah-langkah penanganan wasting dan malnutrisi",
    levels: [
      {
        level: "Ringan",
        description: "Dapat ditangani di tingkat keluarga dan posyandu",
        actions: [
          "Konseling gizi untuk orang tua",
          "Pantau pertumbuhan setiap minggu",
          "Berikan makanan tambahan di rumah",
          "Edukasi praktik pemberian makan",
          "Follow up setiap 2 minggu"
        ],
        timeline: "1-2 bulan"
      },
      {
        level: "Sedang",
        description: "Memerlukan penanganan di puskesmas",
        actions: [
          "Pemeriksaan medis lengkap",
          "Terapi gizi medis",
          "Suplementasi mikronutrien",
          "Konseling intensif",
          "Pemantauan ketat"
        ],
        timeline: "2-4 minggu"
      },
      {
        level: "Berat",
        description: "Memerlukan perawatan di rumah sakit",
        actions: [
          "Rawat inap untuk stabilisasi",
          "Terapi rehidrasi",
          "Pemberian makanan terapeutik",
          "Pengobatan komplikasi",
          "Rehabilitasi gizi"
        ],
        timeline: "1-3 minggu"
      }
    ]
  }
};

export default function WastingPage() {
  const { markPageCompleted } = useProgressStore();

  useEffect(() => {
    markPageCompleted("wasting");
  }, [markPageCompleted]);

  return (
    <PageLayout 
      title="Wasting & Malnutrisi pada Balita"
      description="Pahami, kenali, dan cegah wasting serta malnutrisi untuk memastikan tumbuh kembang optimal balita."
      backgroundType="simple"
      backgroundIntensity="prominent"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="destructive">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Penting
          </Badge>
        </div>
      </motion.div>

      <Tabs defaultValue="definition" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-8">
          <TabsTrigger value="definition">Definisi</TabsTrigger>
          <TabsTrigger value="prevention">Pencegahan</TabsTrigger>
          <TabsTrigger value="detection">Deteksi Dini</TabsTrigger>
          <TabsTrigger value="treatment">Penanganan</TabsTrigger>
        </TabsList>

        <TabsContent value="definition" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{wastingData.definition.title}</CardTitle>
                <CardDescription>{wastingData.definition.description}</CardDescription>
              </CardHeader>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {wastingData.definition.content.map((item) => (
                <motion.div
                  key={item.type}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        {item.type === 'wasting' ? (
                          <TrendingDown className="h-5 w-5 text-red-500" />
                        ) : (
                          <TrendingUp className="h-5 w-5 text-orange-500" />
                        )}
                        {item.title}
                      </CardTitle>
                      <CardDescription>
                        <strong>{item.definition}</strong>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-700 dark:text-gray-300">
                        {item.description}
                      </p>

                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                          Penyebab:
                        </h4>
                        <ul className="space-y-1">
                          {item.causes.map((cause, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{cause}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                          Gejala:
                        </h4>
                        <ul className="space-y-1">
                          {item.symptoms.map((symptom, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{symptom}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Alert>
                        <AlertTitle>Kriteria WHO</AlertTitle>
                        <AlertDescription className="space-y-1 text-sm">
                          <div><strong>Normal:</strong> {item.whoCriteria.normal}</div>
                          <div><strong>{item.type === 'wasting' ? 'Wasting' : 'Stunting'}:</strong> {item.whoCriteria[item.type === 'wasting' ? 'wasting' : 'stunting']}</div>
                          <div><strong>Berat:</strong> {item.whoCriteria[item.type === 'wasting' ? 'severeWasting' : 'severeStunting']}</div>
                        </AlertDescription>
                      </Alert>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="prevention" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{wastingData.prevention.title}</CardTitle>
                <CardDescription>{wastingData.prevention.description}</CardDescription>
              </CardHeader>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              {wastingData.prevention.strategies.map((strategy, index) => {
                const Icon = strategy.icon;
                return (
                  <motion.div
                    key={strategy.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                            <Icon className="h-6 w-6 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{strategy.title}</CardTitle>
                            <CardDescription>{strategy.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {strategy.actions.map((action, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{action}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="detection" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{wastingData.detection.title}</CardTitle>
                <CardDescription>{wastingData.detection.description}</CardDescription>
              </CardHeader>
            </Card>

            <div className="space-y-6">
              {wastingData.detection.methods.map((method, index) => (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-xl">{method.title}</CardTitle>
                      <CardDescription>{method.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {method.tools && (
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Alat yang Dibutuhkan:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {method.tools.map((tool, idx) => (
                              <Badge key={idx} variant="outline">
                                {tool}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {method.frequency && (
                        <Alert>
                          <Clock className="h-4 w-4" />
                          <AlertTitle>Frekuensi</AlertTitle>
                          <AlertDescription>{method.frequency}</AlertDescription>
                        </Alert>
                      )}

                      {method.indicators && (
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Indikator yang Dipantau:
                          </h4>
                          <ul className="space-y-1">
                            {method.indicators.map((indicator, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <TrendingDown className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300">{indicator}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {method.warningSigns && (
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Tanda Bahaya:
                          </h4>
                          <ul className="space-y-1">
                            {method.warningSigns.map((sign, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300">{sign}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="treatment" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{wastingData.treatment.title}</CardTitle>
                <CardDescription>{wastingData.treatment.description}</CardDescription>
              </CardHeader>
            </Card>

            <div className="space-y-6">
              {wastingData.treatment.levels.map((level, index) => (
                <motion.div
                  key={level.level}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card className={index === 2 ? "border-red-200 dark:border-red-800" : ""}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-xl flex items-center gap-2">
                            {level.level === "Ringan" && <Shield className="h-5 w-5 text-green-500" />}
                            {level.level === "Sedang" && <Activity className="h-5 w-5 text-yellow-500" />}
                            {level.level === "Berat" && <AlertTriangle className="h-5 w-5 text-red-500" />}
                            {level.level}
                          </CardTitle>
                          <CardDescription>{level.description}</CardDescription>
                        </div>
                        <Badge variant={index === 0 ? "secondary" : index === 1 ? "default" : "destructive"}>
                          {level.timeline}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {level.actions.map((action, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                              index === 0 ? "text-green-500" : 
                              index === 1 ? "text-yellow-500" : "text-red-500"
                            }`} />
                            <span className="text-gray-700 dark:text-gray-300">{action}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Alert className="border-blue-200 dark:border-blue-800">
              <MapPin className="h-4 w-4" />
              <AlertTitle>Layanan di Puskesmas Tinggede</AlertTitle>
              <AlertDescription className="space-y-2">
                <p>Puskesmas Tinggede menyediakan layanan:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Pemeriksaan pertumbuhan balita rutin</li>
                  <li>• Konsultasi gizi dengan ahli gizi</li>
                  <li>• Penyuluhan kesehatan ibu dan anak</li>
                  <li>• Rujukan ke rumah sakit jika diperlukan</li>
                </ul>
                <div className="flex items-center gap-2 mt-3">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">Hubungi: (0451) 123456 untuk informasi lebih lanjut</span>
                </div>
              </AlertDescription>
            </Alert>
          </motion.div>
        </TabsContent>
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
                <span>Wasting & Malnutrisi</span>
                <span className="text-green-600 font-medium">Selesai</span>
              </div>
              <Progress value={100} className="h-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Lanjutkan ke materi berikutnya: Menu 7 Hari
              </p>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href="/menu">
                    Lanjut ke Menu 7 Hari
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