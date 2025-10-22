"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageLayout } from "@/components/layout/PageLayout";
import { useProgressStore } from "@/store/progressStore";
import { 
  Calculator, 
  Ruler, 
  Weight, 
  Calendar, 
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Save,
  Trash2,
  Download,
  BarChart3,
  Clock
} from "lucide-react";

interface GrowthRecord {
  id: string;
  date: string;
  age: number;
  weight: number;
  height: number;
  category: string;
}

interface FormData {
  age: string;
  weight: string;
  height: string;
  gender: string;
}

interface CalculationResult {
  age: number;
  weight: number;
  height: number;
  bmi: number;
  weightForHeight: number;
  heightForAge: number;
  category: string;
  recommendation: string;
  color: string;
}

export default function KalkulatorPage() {
  const { markPageCompleted, addGrowthRecord, growthHistory } = useProgressStore();
  const [formData, setFormData] = useState<FormData>({
    age: "",
    weight: "",
    height: "",
    gender: ""
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  useEffect(() => {
    markPageCompleted("kalkulator");
  }, [markPageCompleted]);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.age || parseFloat(formData.age) <= 0 || parseFloat(formData.age) > 60) {
      newErrors.age = "Usia harus antara 1-60 bulan";
    }

    if (!formData.weight || parseFloat(formData.weight) <= 0 || parseFloat(formData.weight) > 30) {
      newErrors.weight = "Berat badan harus antara 1-30 kg";
    }

    if (!formData.height || parseFloat(formData.height) <= 0 || parseFloat(formData.height) > 120) {
      newErrors.height = "Tinggi badan harus antara 1-120 cm";
    }

    if (!formData.gender) {
      newErrors.gender = "Pilih jenis kelamin";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateGrowth = (): CalculationResult => {
    const age = parseFloat(formData.age);
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);
    const gender = formData.gender;

    // Calculate BMI
    const bmi = weight / Math.pow(height / 100, 2);

    // Simplified WHO standards calculation
    // These are approximate values for demonstration
    const weightForHeight = (weight / height) * 100;
    const heightForAge = height / age;

    let category = "Normal";
    let recommendation = "";
    let color = "text-green-600";

    // Weight for Height classification (Wasting)
    if (weightForHeight < 2.5) {
      category = "Wasting Berat";
      recommendation = "Segera konsultasi ke puskesmas. Anak memerlukan intervensi gizi segera.";
      color = "text-red-600";
    } else if (weightForHeight < 3.0) {
      category = "Wasting";
      recommendation = "Konsultasi ke puskesmas. Tingkatkan asupan gizi dan pantau pertumbuhan.";
      color = "text-orange-600";
    }

    // Height for Age classification (Stunting)
    if (heightForAge < 2.0) {
      category = category === "Normal" ? "Stunting Berat" : `${category} + Stunting Berat`;
      recommendation += " Risiko stunting berat. Perlu perhatian khusus.";
      color = "text-red-600";
    } else if (heightForAge < 2.5) {
      category = category === "Normal" ? "Stunting" : `${category} + Stunting`;
      recommendation += " Risiko stunting. Pantau pertumbuhan secara rutin.";
      color = "text-orange-600";
    }

    if (category === "Normal") {
      recommendation = "Pertumbuhan anak normal. Lanjutkan pola makan sehat dan periksa rutin ke posyandu.";
    }

    return {
      age,
      weight,
      height,
      bmi,
      weightForHeight,
      heightForAge,
      category,
      recommendation,
      color
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const calculationResult = calculateGrowth();
    setResult(calculationResult);
  };

  const handleSave = () => {
    if (result) {
      addGrowthRecord({
        age: result.age,
        weight: result.weight,
        height: result.height,
        category: result.category
      });
    }
  };

  const handleExport = () => {
    if (result) {
      const data = {
        date: new Date().toLocaleDateString('id-ID'),
        ...result
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hasil-pertumbuhan-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const getCategoryIcon = (category: string) => {
    if (category.includes("Berat")) {
      return <AlertTriangle className="h-5 w-5" />;
    } else if (category.includes("Wasting") || category.includes("Stunting")) {
      return <TrendingDown className="h-5 w-5" />;
    }
    return <CheckCircle className="h-5 w-5" />;
  };

  const getCategoryColor = (category: string) => {
    if (category.includes("Berat")) {
      return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
    } else if (category.includes("Wasting") || category.includes("Stunting")) {
      return "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300";
    }
    return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
  };

  return (
    <PageLayout 
      title="Kalkulator Pertumbuhan Balita"
      description="Pantau pertumbuhan balita Anda dengan kalkulator berbasis standar WHO untuk deteksi dini wasting dan stunting."
      backgroundType="simple"
      backgroundIntensity="moderate"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="secondary">
            <Calculator className="w-4 h-4 mr-2" />
            Alat Kesehatan
          </Badge>
        </div>
      </motion.div>

      <Tabs defaultValue="calculator" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="calculator">Kalkulator</TabsTrigger>
          <TabsTrigger value="history">Riwayat</TabsTrigger>
        </TabsList>

        <TabsContent value="calculator" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ruler className="h-5 w-5" />
                  Input Data Pertumbuhan
                </CardTitle>
                <CardDescription>
                  Masukkan data pertumbuhan balita untuk menghitung status gizi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="age">Usia (bulan)</Label>
                      <Input
                        id="age"
                        type="number"
                        placeholder="Contoh: 24"
                        value={formData.age}
                        onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                        className={errors.age ? "border-red-500" : ""}
                      />
                      {errors.age && (
                        <p className="text-sm text-red-500">{errors.age}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">Jenis Kelamin</Label>
                      <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                        <SelectTrigger className={errors.gender ? "border-red-500" : ""}>
                          <SelectValue placeholder="Pilih jenis kelamin" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Laki-laki</SelectItem>
                          <SelectItem value="female">Perempuan</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.gender && (
                        <p className="text-sm text-red-500">{errors.gender}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="weight">Berat Badan (kg)</Label>
                      <Input
                        id="weight"
                        type="number"
                        step="0.1"
                        placeholder="Contoh: 12.5"
                        value={formData.weight}
                        onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                        className={errors.weight ? "border-red-500" : ""}
                      />
                      {errors.weight && (
                        <p className="text-sm text-red-500">{errors.weight}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="height">Tinggi Badan (cm)</Label>
                      <Input
                        id="height"
                        type="number"
                        step="0.1"
                        placeholder="Contoh: 85.0"
                        value={formData.height}
                        onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                        className={errors.height ? "border-red-500" : ""}
                      />
                      {errors.height && (
                        <p className="text-sm text-red-500">{errors.height}</p>
                      )}
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <Calculator className="mr-2 h-4 w-4" />
                    Hitung Status Gizi
                  </Button>
                </form>
              </CardContent>
            </Card>

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {/* Result Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Hasil Perhitungan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm font-medium">Usia</span>
                          <span className="font-semibold">{result.age} bulan</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm font-medium">Berat Badan</span>
                          <span className="font-semibold">{result.weight} kg</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm font-medium">Tinggi Badan</span>
                          <span className="font-semibold">{result.height} cm</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm font-medium">BMI</span>
                          <span className="font-semibold">{result.bmi.toFixed(1)}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className={`p-4 rounded-lg ${getCategoryColor(result.category)}`}>
                          <div className="flex items-center gap-2 mb-2">
                            {getCategoryIcon(result.category)}
                            <span className="font-semibold">Status Gizi</span>
                          </div>
                          <p className="text-lg font-bold">{result.category}</p>
                        </div>
                        
                        <Alert>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertTitle>Rekomendasi</AlertTitle>
                          <AlertDescription>{result.recommendation}</AlertDescription>
                        </Alert>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-6">
                      <Button onClick={handleSave} variant="outline">
                        <Save className="mr-2 h-4 w-4" />
                        Simpan Hasil
                      </Button>
                      <Button onClick={handleExport} variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export Data
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Detailed Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle>Analisis Detail</CardTitle>
                    <CardDescription>
                      Penjelasan detail tentang indikator pertumbuhan
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Indikator BB/TB (Berat Badan menurut Tinggi Badan)</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Nilai:</span>
                            <span className="font-medium">{result.weightForHeight.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Status:</span>
                            <Badge variant={result.weightForHeight < 3.0 ? "destructive" : "secondary"}>
                              {result.weightForHeight < 3.0 ? "Risiko Wasting" : "Normal"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-3">Indikator TB/U (Tinggi Badan menurut Usia)</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Nilai:</span>
                            <span className="font-medium">{result.heightForAge.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Status:</span>
                            <Badge variant={result.heightForAge < 2.5 ? "destructive" : "secondary"}>
                              {result.heightForAge < 2.5 ? "Risiko Stunting" : "Normal"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </motion.div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Riwayat Pengukuran
                </CardTitle>
                <CardDescription>
                  Riwayat pertumbuhan balita yang telah disimpan
                </CardDescription>
              </CardHeader>
              <CardContent>
                {growthHistory.length === 0 ? (
                  <div className="text-center py-8">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Belum ada data riwayat pertumbuhan</p>
                    <p className="text-sm text-gray-400 mt-2">
                      Lakukan pengukuran dan simpan hasilnya untuk melihat riwayat
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {growthHistory.map((record) => (
                      <Card key={record.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 flex-1">
                              <div>
                                <p className="text-sm text-gray-500">Tanggal</p>
                                <p className="font-medium">{new Date(record.date).toLocaleDateString('id-ID')}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Usia</p>
                                <p className="font-medium">{record.age} bulan</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Berat</p>
                                <p className="font-medium">{record.weight} kg</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Tinggi</p>
                                <p className="font-medium">{record.height} cm</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Status</p>
                                <Badge className={getCategoryColor(record.category)}>
                                  {record.category}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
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
                <span>Kalkulator Pertumbuhan</span>
                <span className="text-green-600 font-medium">Selesai</span>
              </div>
              <Progress value={100} className="h-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Lanjutkan ke materi berikutnya: Kuis Interaktif
              </p>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href="/kuis">
                    Lanjut ke Kuis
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