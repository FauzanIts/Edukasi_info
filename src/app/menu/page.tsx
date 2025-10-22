"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { PageLayout } from "@/components/layout/PageLayout";
import { useProgressStore } from "@/store/progressStore";
import menuData from "@/data/menu.json";
import { 
  Calendar, 
  Utensils, 
  DollarSign, 
  Clock, 
  ChefHat,
  Download,
  Heart,
  Star,
  CheckCircle,
  Plus,
  Minus,
  Sun,
  Moon
} from "lucide-react";

interface MealPlan {
  id: string;
  name: string;
  description: string;
  budgetRange: string;
  meals: Array<{
    day: number;
    breakfast: {
      name: string;
      ingredients: string[];
      nutrition: { calories: number; protein: number; carbs: number; fat: number };
      cost: number;
    };
    lunch: {
      name: string;
      ingredients: string[];
      nutrition: { calories: number; protein: number; carbs: number; fat: number };
      cost: number;
    };
    dinner: {
      name: string;
      ingredients: string[];
      nutrition: { calories: number; protein: number; carbs: number; fat: number };
      cost: number;
    };
  }>;
}

export default function MenuPage() {
  const { markPageCompleted } = useProgressStore();
  const [selectedPlan, setSelectedPlan] = useState<MealPlan | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<string>("");
  const [selectedPreference, setSelectedPreference] = useState<string>("");
  const [servings, setServings] = useState<{[key: string]: number}>({});

  useEffect(() => {
    markPageCompleted("menu");
    if (menuData.menuPlans.length > 0) {
      setSelectedPlan(menuData.menuPlans[0]);
      setSelectedBudget(menuData.menuPlans[0].budgetRange);
    }
  }, [markPageCompleted]);

  const handlePlanChange = (planId: string) => {
    const plan = menuData.menuPlans.find(p => p.id === planId);
    if (plan) {
      setSelectedPlan(plan);
      setSelectedBudget(plan.budgetRange);
    }
  };

  const handleExportPDF = () => {
    // Placeholder for PDF export functionality
    alert("Fitur export PDF akan segera tersedia!");
  };

  const updateServings = (mealKey: string, change: number) => {
    setServings(prev => ({
      ...prev,
      [mealKey]: Math.max(1, (prev[mealKey] || 1) + change)
    }));
  };

  const calculateTotalCost = (dayMeals: any) => {
    const baseCost = dayMeals.breakfast.cost + dayMeals.lunch.cost + dayMeals.dinner.cost;
    const dayKey = `day-${dayMeals.day}`;
    const multiplier = servings[dayKey] || 1;
    return baseCost * multiplier;
  };

  const calculateTotalNutrition = (dayMeals: any) => {
    const multiplier = servings[`day-${dayMeals.day}`] || 1;
    return {
      calories: Math.round((dayMeals.breakfast.nutrition.calories + dayMeals.lunch.nutrition.calories + dayMeals.dinner.nutrition.calories) * multiplier),
      protein: Math.round((dayMeals.breakfast.nutrition.protein + dayMeals.lunch.nutrition.protein + dayMeals.dinner.nutrition.protein) * multiplier),
      carbs: Math.round((dayMeals.breakfast.nutrition.carbs + dayMeals.lunch.nutrition.carbs + dayMeals.dinner.nutrition.carbs) * multiplier),
      fat: Math.round((dayMeals.breakfast.nutrition.fat + dayMeals.lunch.nutrition.fat + dayMeals.dinner.nutrition.fat) * multiplier)
    };
  };

  if (!selectedPlan) {
    return <div>Loading...</div>;
  }

  return (
    <PageLayout 
      title="Menu 7 Hari Seimbang"
      description="Rencanakan menu sehat dan bergizi untuk balita Anda selama seminggu dengan pilihan yang sesuai anggaran."
      backgroundType="simple"
      backgroundVariant="subtle"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="secondary">
            <Calendar className="w-4 h-4 mr-2" />
            Perencanaan Menu
          </Badge>
        </div>
      </motion.div>

      {/* Plan Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-8"
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="h-5 w-5" />
              Pilih Rencana Menu
            </CardTitle>
            <CardDescription>
              Pilih rencana menu yang sesuai dengan kebutuhan dan anggaran Anda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {menuData.menuPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedPlan?.id === plan.id
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                  }`}
                  onClick={() => handlePlanChange(plan.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{plan.name}</h3>
                    {selectedPlan?.id === plan.id && (
                      <CheckCircle className="h-5 w-5 text-blue-500" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    {plan.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium">{plan.budgetRange}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Menu Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {selectedPlan.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              {selectedPlan.description}
            </p>
          </div>
          <Button onClick={handleExportPDF} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        </div>

        <Tabs defaultValue="day-1" className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-6">
            {selectedPlan.meals.slice(0, 7).map((dayMeal) => (
              <TabsTrigger key={dayMeal.day} value={`day-${dayMeal.day}`}>
                Hari {dayMeal.day}
              </TabsTrigger>
            ))}
          </TabsList>

          {selectedPlan.meals.slice(0, 7).map((dayMeal) => {
            const dayKey = `day-${dayMeal.day}`;
            const currentServings = servings[dayKey] || 1;
            const totalCost = calculateTotalCost(dayMeal);
            const totalNutrition = calculateTotalNutrition(dayMeal);

            return (
              <TabsContent key={dayMeal.day} value={dayKey} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Day Header */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-xl">Hari {dayMeal.day}</CardTitle>
                          <CardDescription>
                            Rencana makan seimbang untuk balita
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateServings(dayKey, -1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-medium">
                            {currentServings}x
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateServings(dayKey, 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>

                  {/* Meals Grid */}
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Breakfast */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Clock className="h-5 w-5 text-yellow-500" />
                          Sarapan
                        </CardTitle>
                        <CardDescription>
                          {dayMeal.breakfast.name}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Bahan-bahan:</h4>
                          <div className="flex flex-wrap gap-1">
                            {dayMeal.breakfast.ingredients.map((ingredient, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {ingredient}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-sm mb-2">Nutrisi per porsi:</h4>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between">
                              <span>Kalori:</span>
                              <span>{dayMeal.breakfast.nutrition.calories * currentServings} kcal</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Protein:</span>
                              <span>{dayMeal.breakfast.nutrition.protein * currentServings}g</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Karbo:</span>
                              <span>{dayMeal.breakfast.nutrition.carbs * currentServings}g</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Lemak:</span>
                              <span>{dayMeal.breakfast.nutrition.fat * currentServings}g</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t">
                          <span className="text-sm font-medium">Biaya:</span>
                          <span className="text-green-600 font-semibold">
                            Rp {dayMeal.breakfast.cost * currentServings}
                          </span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Lunch */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Sun className="h-5 w-5 text-orange-500" />
                          Makan Siang
                        </CardTitle>
                        <CardDescription>
                          {dayMeal.lunch.name}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Bahan-bahan:</h4>
                          <div className="flex flex-wrap gap-1">
                            {dayMeal.lunch.ingredients.map((ingredient, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {ingredient}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-sm mb-2">Nutrisi per porsi:</h4>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between">
                              <span>Kalori:</span>
                              <span>{dayMeal.lunch.nutrition.calories * currentServings} kcal</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Protein:</span>
                              <span>{dayMeal.lunch.nutrition.protein * currentServings}g</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Karbo:</span>
                              <span>{dayMeal.lunch.nutrition.carbs * currentServings}g</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Lemak:</span>
                              <span>{dayMeal.lunch.nutrition.fat * currentServings}g</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t">
                          <span className="text-sm font-medium">Biaya:</span>
                          <span className="text-green-600 font-semibold">
                            Rp {dayMeal.lunch.cost * currentServings}
                          </span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Dinner */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Moon className="h-5 w-5 text-blue-500" />
                          Makan Malam
                        </CardTitle>
                        <CardDescription>
                          {dayMeal.dinner.name}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Bahan-bahan:</h4>
                          <div className="flex flex-wrap gap-1">
                            {dayMeal.dinner.ingredients.map((ingredient, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {ingredient}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-sm mb-2">Nutrisi per porsi:</h4>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between">
                              <span>Kalori:</span>
                              <span>{dayMeal.dinner.nutrition.calories * currentServings} kcal</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Protein:</span>
                              <span>{dayMeal.dinner.nutrition.protein * currentServings}g</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Karbo:</span>
                              <span>{dayMeal.dinner.nutrition.carbs * currentServings}g</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Lemak:</span>
                              <span>{dayMeal.dinner.nutrition.fat * currentServings}g</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t">
                          <span className="text-sm font-medium">Biaya:</span>
                          <span className="text-green-600 font-semibold">
                            Rp {dayMeal.dinner.cost * currentServings}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Daily Summary */}
                  <Card className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Star className="h-5 w-5 text-yellow-500" />
                        Ringkasan Harian
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-sm mb-3">Total Nutrisi:</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Kalori Total:</span>
                              <Badge variant="secondary">{totalNutrition.calories} kcal</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Protein Total:</span>
                              <Badge variant="secondary">{totalNutrition.protein}g</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Karbohidrat Total:</span>
                              <Badge variant="secondary">{totalNutrition.carbs}g</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Lemak Total:</span>
                              <Badge variant="secondary">{totalNutrition.fat}g</Badge>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm mb-3">Informasi Biaya:</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Total Biaya:</span>
                              <Badge variant="outline" className="text-green-600 border-green-600">
                                Rp {totalCost}
                              </Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Rata-rata per makan:</span>
                              <span className="text-sm font-medium">Rp {Math.round(totalCost / 3)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Porsi:</span>
                              <Badge variant="outline">{currentServings} orang</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>
            );
          })}
        </Tabs>
      </motion.div>

      {/* Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-8"
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" />
              Tips Penting
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Persiapan Makanan:
                </h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Cuci tangan sebelum menyiapkan makanan</li>
                  <li>• Gunakan bahan makanan segar dan berkualitas</li>
                  <li>• Masak hingga matang sempurna</li>
                  <li>• Hindari penggunaan bahan pengawet</li>
                  <li>• Sesuaikan tekstur makanan dengan kemampuan mengunyah</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Saat Makan:
                </h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Ciptakan suasana makan yang menyenangkan</li>
                  <li>• Berikan contoh dengan makan bersama</li>
                  <li>• Jangan paksa anak jika tidak mau makan</li>
                  <li>• Batasi waktu makan 20-30 menit</li>
                  <li>• Berikan pujian saat anak mau mencoba makanan baru</li>
                </ul>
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
                <span>Menu 7 Hari</span>
                <span className="text-green-600 font-medium">Selesai</span>
              </div>
              <Progress value={100} className="h-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Lanjutkan ke materi berikutnya: Kalkulator Pertumbuhan
              </p>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href="/kalkulator">
                    Lanjut ke Kalkulator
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