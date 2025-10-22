"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProgressStore } from "@/store/progressStore";
import { 
  Award, 
  Download, 
  Share2, 
  Calendar,
  CheckCircle,
  User,
  Building,
  Signature
} from "lucide-react";

export default function SertifikatPage() {
  const { markPageCompleted } = useProgressStore();
  const [userName, setUserName] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    markPageCompleted("sertifikat");
    // Get user name from localStorage or prompt
    const savedName = localStorage.getItem("userName");
    if (savedName) {
      setUserName(savedName);
    } else {
      const name = prompt("Masukkan nama lengkap Anda untuk sertifikat:");
      if (name) {
        setUserName(name);
        localStorage.setItem("userName", name);
      }
    }
  }, [markPageCompleted]);

  const handleDownload = () => {
    setIsGenerating(true);
    // Simulate PDF generation
    setTimeout(() => {
      setIsGenerating(false);
      alert("Sertifikat berhasil diunduh!");
    }, 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Sertifikat Pelatihan Gizi Balita',
        text: `Saya telah menyelesaikan pelatihan gizi balita dan mendapatkan sertifikat!`,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert("Link sertifikat telah disalin ke clipboard!");
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const completionDate = new Date();

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="secondary">
            <Award className="w-4 h-4 mr-2" />
            Sertifikat
          </Badge>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Sertifikat Pelatihan
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
          Selamat! Anda telah menyelesaikan semua materi pembelajaran dan berhak mendapatkan sertifikat.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-4xl mx-auto"
      >
        {/* Certificate */}
        <Card className="border-2 border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              {/* Header */}
              <div className="space-y-2">
                <div className="flex justify-center mb-4">
                  <Award className="h-16 w-16 text-yellow-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  SERTIFIKAT
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  Pelatihan Gizi Balita
                </p>
              </div>

              {/* Divider */}
              <div className="flex justify-center">
                <div className="h-px w-48 bg-yellow-400"></div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300">
                  Dengan ini menyatakan bahwa:
                </p>
                
                <div className="py-4">
                  <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    {userName || "[Nama Peserta]"}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Telah berhasil menyelesaikan seluruh materi pelatihan
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto text-sm">
                  <div className="bg-white dark:bg-gray-800 p-3 rounded-lg">
                    <Calendar className="h-4 w-4 text-blue-500 mx-auto mb-1" />
                    <p className="font-medium">Tanggal Selesai</p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {formatDate(completionDate)}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-3 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mx-auto mb-1" />
                    <p className="font-medium">Status</p>
                    <p className="text-green-600 dark:text-green-400">
                      Lengkap
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-3 rounded-lg">
                    <Award className="h-4 w-4 text-yellow-500 mx-auto mb-1" />
                    <p className="font-medium">Prestasi</p>
                    <p className="text-gray-600 dark:text-gray-400">
                      100%
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    "Telah menunjukkan dedikasi dan pemahaman yang baik dalam mengikuti pelatihan gizi balita, 
                    mencakup materi dasar gizi, pencegahan malnutrisi, dan perencanaan menu sehat."
                  </p>
                </div>
              </div>

              {/* Signatures */}
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="text-center">
                  <div className="border-b border-gray-400 pb-1 mb-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Peserta</p>
                  </div>
                  <p className="font-medium">{userName || "[Nama Peserta]"}</p>
                </div>
                <div className="text-center">
                  <div className="border-b border-gray-400 pb-1 mb-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Puskesmas Tinggede</p>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Building className="h-4 w-4 text-gray-600" />
                    <p className="font-medium">Kepala Puskesmas</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <Button 
            onClick={handleDownload} 
            disabled={isGenerating || !userName}
            className="flex-1 sm:flex-none"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Membuat PDF...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Unduh Sertifikat
              </>
            )}
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleShare}
            className="flex-1 sm:flex-none"
          >
            <Share2 className="mr-2 h-4 w-4" />
            Bagikan
          </Button>
        </div>

        {/* Info */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Informasi Sertifikat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Sertifikat ini dapat digunakan sebagai bukti partisipasi</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Berlaku selamanya sebagai penghargaan prestasi</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Dapat dibagikan ke media sosial atau portofolio</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}