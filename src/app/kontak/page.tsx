"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { PageLayout } from "@/components/layout/PageLayout";
import { useProgressStore } from "@/store/progressStore";
import dynamic from 'next/dynamic';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle,
  AlertCircle,
  Users,
  Building,
  Car,
  Bus,
  PhoneCall,
  MessageCircle,
  Calendar,
  Stethoscope
} from "lucide-react";
import { useRouter } from "next/navigation";

// Dynamic import for MapContainer to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  category: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function KontakPage() {
  const { markPageCompleted } = useProgressStore();
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: ""
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    markPageCompleted("kontak");
  }, [markPageCompleted]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nama lengkap harus diisi";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email harus diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Nomor telepon harus diisi";
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Format nomor telepon tidak valid";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subjek harus diisi";
    }

    if (!formData.category) {
      newErrors.category = "Kategori harus dipilih";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Pesan harus diisi";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Pesan minimal 10 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        category: "",
        message: ""
      });
    }, 2000);
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telepon",
      value: "(0451) 123456",
      description: "Senin - Jumat, 08:00 - 16:00",
      action: "Hubungi Sekarang"
    },
    {
      icon: Mail,
      title: "Email",
      value: "info@puskesmas-tinggede.go.id",
      description: "Respon dalam 1-2 hari kerja",
      action: "Kirim Email"
    },
    {
      icon: MapPin,
      title: "Alamat",
      value: "Jl. Kesehatan No. 123, Tinggede",
      description: "Kec. Marawola, Kab. Sigi, Sulawesi Tengah",
      action: "Lihat Peta"
    }
  ];

  const services = [
    {
      icon: Stethoscope,
      title: "Konsultasi Gizi",
      description: "Konsultasi dengan ahli gizi untuk balita dan ibu hamil",
      schedule: "Senin - Jumat, 09:00 - 15:00"
    },
    {
      icon: Calendar,
      title: "Imunisasi",
      description: "Layanan imunisasi lengkap untuk bayi dan anak",
      schedule: "Setiap Rabu, 08:00 - 12:00"
    },
    {
      icon: Users,
      title: "Kelas Ibu Hamil",
      description: "Edukasi kesehatan untuk ibu hamil",
      schedule: "Setiap Jumat, 10:00 - 12:00"
    },
    {
      icon: Building,
      title: "Periksa Kehamilan",
      description: "Pemeriksaan rutin kehamilan dan persalinan",
      schedule: "Setiap Hari, 08:00 - 16:00"
    }
  ];

  const transportation = [
    {
      icon: Car,
      title: "Kendaraan Pribadi",
      description: "Parkir tersedia di area puskesmas",
      time: "5 menit dari pusat kota"
    },
    {
      icon: Bus,
      title: "Transportasi Umum",
      description: "Angkot jurusan Tinggede - Palu",
      time: "15 menit dari terminal"
    }
  ];

  return (
    <PageLayout 
      title="Hubungi Puskesmas Tinggede"
      description="Kami siap membantu Anda dengan layanan kesehatan terbaik. Hubungi kami untuk informasi, konsultasi, atau appointment."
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
            <Phone className="w-4 h-4 mr-2" />
            Hubungi Kami
          </Badge>
        </div>
      </motion.div>

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-8"
      >
        <div className="grid md:grid-cols-3 gap-6">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card key={info.title}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{info.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {info.value}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {info.description}
                    </p>
                    <Button variant="outline" size="sm" className="w-full mt-3">
                      {info.action}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Kirim Pesan
              </CardTitle>
              <CardDescription>
                Isi formulir di bawah ini dan kami akan segera merespon pesan Anda
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <Alert className="border-green-200 dark:border-green-800">
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>Pesan Terkirim!</AlertTitle>
                  <AlertDescription>
                    Terima kasih telah menghubungi kami. Pesan Anda telah diterima dan akan kami proses dalam 1-2 hari kerja.
                  </AlertDescription>
                </Alert>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Lengkap *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className={errors.name ? "border-red-500" : ""}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p className="text-sm text-red-500">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className={errors.email ? "border-red-500" : ""}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="text-sm text-red-500">{errors.email}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Nomor Telepon *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className={errors.phone ? "border-red-500" : ""}
                        placeholder="+62 812-3456-7890"
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-500">{errors.phone}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subjek *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange("subject", e.target.value)}
                        className={errors.subject ? "border-red-500" : ""}
                        placeholder="Pertanyaan tentang gizi balita"
                      />
                      {errors.subject && (
                        <p className="text-sm text-red-500">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Kategori *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">Pertanyaan Umum</SelectItem>
                        <SelectItem value="nutrition">Konsultasi Gizi</SelectItem>
                        <SelectItem value="appointment">Janji Temu</SelectItem>
                        <SelectItem value="complaint">Keluhan & Saran</SelectItem>
                        <SelectItem value="emergency">Kedaruratan</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.category && (
                      <p className="text-sm text-red-500">{errors.category}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Pesan *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className={errors.message ? "border-red-500" : ""}
                      placeholder="Jelaskan pertanyaan atau keluhan Anda secara detail..."
                      rows={5}
                    />
                    {errors.message && (
                      <p className="text-sm text-red-500">{errors.message}</p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Kirim Pesan
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Sidebar Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6"
        >
          {/* Operating Hours */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Jam Layanan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium">Senin - Jumat</span>
                  <span>08:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Sabtu</span>
                  <span>08:00 - 12:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Minggu</span>
                  <span>Tutup</span>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    <strong>IGD 24 Jam:</strong> Untuk keadaan darurat, hubungi (0451) 123456
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Services */}
          <Card>
            <CardHeader>
              <CardTitle>Layanan Unggulan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <div key={service.title} className="flex items-start gap-3">
                      <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm">{service.title}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-300">
                          {service.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {service.schedule}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="border-red-200 dark:border-red-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
                <AlertCircle className="h-5 w-5" />
                Kontak Darurat
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <PhoneCall className="h-4 w-4 text-red-500" />
                  <div>
                    <p className="font-semibold text-sm">IGD 24 Jam</p>
                    <p className="text-sm">(0451) 123456</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <PhoneCall className="h-4 w-4 text-red-500" />
                  <div>
                    <p className="font-semibold text-sm">Ambulans</p>
                    <p className="text-sm">118 atau (0451) 123456</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Location and Transportation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-12"
      >
        <Card>
          <CardHeader>
            <CardTitle>Lokasi & Akses</CardTitle>
            <CardDescription>
              Informasi lokasi dan transportasi menuju Puskesmas Tinggede
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Map */}
              <div className="md:col-span-2">
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg h-64 overflow-hidden">
                  {typeof window !== 'undefined' ? (
                    <MapContainer 
                      center={[-0.935680, 119.871493]} 
                      zoom={15} 
                      style={{ height: '100%', width: '100%' }}
                    >
                      <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      />
                      <Marker position={[-0.935680, 119.871493]}>
                        <Popup>
                          <div className="text-center">
                            <h3 className="font-semibold">Puskesmas Tinggede</h3>
                            <p className="text-sm">Jl. Kesehatan No. 123, Tinggede</p>
                            <p className="text-xs text-gray-600">Kec. Marawola, Kab. Sigi, Sulawesi Tengah</p>
                          </div>
                        </Popup>
                      </Marker>
                    </MapContainer>
                  ) : (
                    <div className="text-center h-full flex items-center justify-center">
                      <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Memuat peta...</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Transportation Info */}
              <div className="space-y-4">
                <h4 className="font-semibold">Transportasi</h4>
                {transportation.map((transport, index) => {
                  const Icon = transport.icon;
                  return (
                    <div key={transport.title} className="flex items-start gap-3">
                      <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="font-medium text-sm">{transport.title}</h5>
                        <p className="text-xs text-gray-600 dark:text-gray-300">
                          {transport.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {transport.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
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
                <span>Kontak</span>
                <span className="text-green-600 font-medium">Selesai</span>
              </div>
              <Progress value={100} className="h-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Selamat! Anda telah menyelesaikan semua materi pembelajaran.
              </p>
              <div className="flex gap-2">
                <Button onClick={() => router.push('/sertifikat')} className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Lihat Sertifikat
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </PageLayout>
  );
}