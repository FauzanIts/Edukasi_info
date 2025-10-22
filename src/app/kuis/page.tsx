"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PageLayout } from "@/components/layout/PageLayout";
import { useProgressStore } from "@/store/progressStore";
import quizData from "@/data/quiz.json";
import { 
  Brain, 
  Trophy, 
  Clock, 
  CheckCircle, 
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Award,
  Target,
  BookOpen,
  Shuffle
} from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useDroppable } from '@dnd-kit/core';

interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

interface Question {
  id: string;
  type: 'multiple-choice' | 'drag-drop';
  question: string;
  options?: string[];
  correctAnswer?: number;
  explanation?: string;
  items?: string[];
  categories?: string[];
  correctPairs?: Record<string, string>;
}

interface QuizState {
  currentQuestion: number;
  answers: Record<string, any>;
  score: number;
  isCompleted: boolean;
  timeSpent: number;
  startTime: number | null;
  dragAnswers: Record<string, string>; // For drag-drop questions
}

interface SortableItemProps {
  id: string;
  text: string;
}

function SortableItem({ id, text }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg cursor-move hover:shadow-md transition-shadow"
      {...attributes}
      {...listeners}
    >
      <div className="flex items-center gap-2">
        <Shuffle className="h-4 w-4 text-gray-400" />
        <span>{text}</span>
      </div>
    </div>
  );
}

function DroppableCategory({ id, category, onDrop }: { id: string; category: string; onDrop: (itemId: string, categoryId: string) => void }) {
  const { isOver, setNodeRef } = useDroppable({
    id: id,
  });

  const style = {
    backgroundColor: isOver ? 'rgba(59, 130, 246, 0.1)' : undefined,
    borderColor: isOver ? 'rgb(59, 130, 246)' : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg min-h-[60px] transition-colors"
    >
      <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
        {category}
      </span>
    </div>
  );
}

export default function KuisPage() {
  const { markPageCompleted, updateQuizScore } = useProgressStore();
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    score: 0,
    isCompleted: false,
    timeSpent: 0,
    startTime: null,
  });
  const [dragItems, setDragItems] = useState<string[]>([]);
  const [dragCategories, setDragCategories] = useState<string[]>([]);
  const [availableItems, setAvailableItems] = useState<string[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    markPageCompleted("kuis");
    if (quizData.quizzes.length > 0 && !selectedQuiz) {
      setSelectedQuiz(quizData.quizzes[0]);
    }
  }, [markPageCompleted, selectedQuiz]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (quizState.startTime && !quizState.isCompleted) {
      interval = setInterval(() => {
        setQuizState(prev => ({
          ...prev,
          timeSpent: prev.timeSpent + 1
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [quizState.startTime, quizState.isCompleted]);

  const startQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setQuizState({
      currentQuestion: 0,
      answers: {},
      score: 0,
      isCompleted: false,
      timeSpent: 0,
      startTime: Date.now(),
      dragAnswers: {},
    });
    
    // Initialize drag items for first question if it's drag-drop
    if (quiz.questions[0]?.type === 'drag-drop' && quiz.questions[0]?.items) {
      setAvailableItems(quiz.questions[0].items);
    }
  };

  const handleAnswerSelect = (questionId: string, answer: any) => {
    setQuizState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: answer
      }
    }));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) return;
    
    const activeId = active.id.toString();
    const overId = over.id.toString();
    
    // Check if we're dropping into a category
    const currentQ = selectedQuiz?.questions[quizState.currentQuestion];
    if (currentQ?.type === 'drag-drop' && currentQ.categories) {
      const categoryIndex = currentQ.categories.findIndex(cat => cat === overId);
      
      if (categoryIndex !== -1 && currentQ.items?.includes(activeId)) {
        // Item dropped into category
        setQuizState(prev => ({
          ...prev,
          dragAnswers: {
            ...prev.dragAnswers,
            [activeId]: overId
          }
        }));
        
        // Remove from available items
        setAvailableItems(prev => prev.filter(item => item !== activeId));
        return;
      }
    }
    
    // Handle sorting within items
    if (availableItems.includes(activeId) && availableItems.includes(overId)) {
      setAvailableItems((items) => {
        const oldIndex = items.indexOf(activeId);
        const newIndex = items.indexOf(overId);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const nextQuestion = () => {
    if (selectedQuiz && quizState.currentQuestion < selectedQuiz.questions.length - 1) {
      const nextQuestionIndex = quizState.currentQuestion + 1;
      const nextQuestion = selectedQuiz.questions[nextQuestionIndex];
      
      setQuizState(prev => ({
        ...prev,
        currentQuestion: nextQuestionIndex,
        dragAnswers: {} // Reset drag answers for next question
      }));
      
      // Initialize available items for next question if it's drag-drop
      if (nextQuestion.type === 'drag-drop' && nextQuestion.items) {
        setAvailableItems(nextQuestion.items);
      } else {
        setAvailableItems([]);
      }
    }
  };

  const prevQuestion = () => {
    if (quizState.currentQuestion > 0) {
      const prevQuestionIndex = quizState.currentQuestion - 1;
      const prevQuestion = selectedQuiz?.questions[prevQuestionIndex];
      
      setQuizState(prev => ({
        ...prev,
        currentQuestion: prevQuestionIndex
      }));
      
      // Restore available items for previous question if it's drag-drop
      if (prevQuestion?.type === 'drag-drop' && prevQuestion.items) {
        setAvailableItems(prevQuestion.items.filter(item => 
          !Object.keys(quizState.dragAnswers).includes(item)
        ));
      } else {
        setAvailableItems([]);
      }
    }
  };

  const submitQuiz = () => {
    if (!selectedQuiz) return;

    let correctAnswers = 0;
    selectedQuiz.questions.forEach(question => {
      const userAnswer = quizState.answers[question.id];
      let isCorrect = false;

      if (question.type === 'multiple-choice' && question.correctAnswer !== undefined) {
        isCorrect = userAnswer === question.correctAnswer;
      } else if (question.type === 'drag-drop' && question.correctPairs) {
        // Check drag-drop answers
        const userAnswer = quizState.dragAnswers || {};
        let correctCount = 0;
        
        Object.entries(question.correctPairs).forEach(([item, correctCategory]) => {
          if (userAnswer[item] === correctCategory) {
            correctCount++;
          }
        });
        
        isCorrect = correctCount === Object.keys(question.correctPairs).length;
      }

      if (isCorrect) correctAnswers++;
    });

    const finalScore = Math.round((correctAnswers / selectedQuiz.questions.length) * 100);
    
    setQuizState(prev => ({
      ...prev,
      score: finalScore,
      isCompleted: true
    }));

    updateQuizScore(selectedQuiz.id, finalScore);
  };

  const resetQuiz = () => {
    setQuizState({
      currentQuestion: 0,
      answers: {},
      score: 0,
      isCompleted: false,
      timeSpent: 0,
      startTime: null,
      dragAnswers: {},
    });
    
    // Reset available items for first question
    if (selectedQuiz?.questions[0]?.type === 'drag-drop' && selectedQuiz.questions[0].items) {
      setAvailableItems(selectedQuiz.questions[0].items);
    } else {
      setAvailableItems([]);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreMessage = (score: number) => {
    if (score >= 80) return "Luar Biasa! 🎉";
    if (score >= 60) return "Bagus! 👍";
    return "Terus Belajar! 💪";
  };

  if (!selectedQuiz) {
    return <div>Loading...</div>;
  }

  const currentQuestion = selectedQuiz.questions[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion + 1) / selectedQuiz.questions.length) * 100;

  return (
    <PageLayout 
      title="Kuis Gizi Balita"
      description="Uji pengetahuan Anda tentang gizi balita melalui kuis interaktif dengan berbagai jenis soal menarik."
      backgroundType="simple"
      backgroundVariant="prominent"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="secondary">
            <Brain className="w-4 h-4 mr-2" />
            Interaktif
          </Badge>
        </div>
      </motion.div>

      {!quizState.startTime ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Pilih Kuis
              </CardTitle>
              <CardDescription>
                Pilih kuis yang ingin Anda kerjakan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {quizData.quizzes.map((quiz) => (
                  <div
                    key={quiz.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedQuiz?.id === quiz.id
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedQuiz(quiz)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{quiz.title}</h3>
                      {selectedQuiz?.id === quiz.id && (
                        <CheckCircle className="h-5 w-5 text-blue-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      {quiz.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{quiz.questions.length} soal</span>
                      <span>•</span>
                      <span>Beragam tipe soal</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {selectedQuiz && (
            <Card>
              <CardHeader>
                <CardTitle>{selectedQuiz.title}</CardTitle>
                <CardDescription>{selectedQuiz.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{selectedQuiz.questions.length}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">Total Soal</div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedQuiz.questions.filter(q => q.type === 'multiple-choice').length}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">Pilihan Ganda</div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedQuiz.questions.filter(q => q.type === 'drag-drop').length}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">Drag & Drop</div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">∞</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">Kesempatan</div>
                    </div>
                  </div>
                  
                  <Button onClick={() => startQuiz(selectedQuiz)} className="w-full" size="lg">
                    <Brain className="mr-2 h-4 w-4" />
                    Mulai Kuis
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      ) : quizState.isCompleted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                Hasil Kuis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-6">
                <div className={`text-6xl font-bold ${getScoreColor(quizState.score)}`}>
                  {quizState.score}%
                </div>
                <div className="text-xl font-semibold text-gray-900 dark:text-white">
                  {getScoreMessage(quizState.score)}
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-lg font-bold">{selectedQuiz.questions.length}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Total Soal</div>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-lg font-bold text-green-600">
                      {Math.round(selectedQuiz.questions.length * quizState.score / 100)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Benar</div>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-lg font-bold text-red-600">
                      {selectedQuiz.questions.length - Math.round(selectedQuiz.questions.length * quizState.score / 100)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Salah</div>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-lg font-bold text-blue-600">
                      {formatTime(quizState.timeSpent)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Waktu</div>
                  </div>
                </div>

                {quizState.score >= 80 && (
                  <Alert className="border-green-200 dark:border-green-800">
                    <Award className="h-4 w-4" />
                    <AlertTitle>Selamat! Anda mendapatkan sertifikat!</AlertTitle>
                    <AlertDescription>
                      Skor Anda excellent! Anda telah menyelesaikan kuis dengan nilai di atas 80%.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex gap-4 justify-center">
                  <Button onClick={resetQuiz} variant="outline">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Kerjakan Lagi
                  </Button>
                  <Button onClick={() => setQuizState(prev => ({ ...prev, startTime: null }))}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Kembali ke Daftar Kuis
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Review Answers */}
          <Card>
            <CardHeader>
              <CardTitle>Pembahasan Soal</CardTitle>
              <CardDescription>
                Review jawaban Anda dan pelajari penjelasannya
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {selectedQuiz.questions.map((question, index) => {
                  const userAnswer = quizState.answers[question.id];
                  let isCorrect = false;

                  if (question.type === 'multiple-choice' && question.correctAnswer !== undefined) {
                    isCorrect = userAnswer === question.correctAnswer;
                  }

                  return (
                    <Card key={question.id} className={isCorrect ? "border-green-200 dark:border-green-800" : "border-red-200 dark:border-red-800"}>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          {question.question}
                          {isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {question.type === 'multiple-choice' && question.options && (
                          <div className="space-y-2 mb-4">
                            {question.options.map((option, optIndex) => (
                              <div
                                key={optIndex}
                                className={`p-2 rounded border ${
                                  optIndex === question.correctAnswer
                                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                                    : userAnswer === optIndex
                                    ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                                    : "border-gray-200 dark:border-gray-700"
                                }`}
                              >
                                <span className="text-sm">
                                  {String.fromCharCode(65 + optIndex)}. {option}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {question.explanation && (
                          <Alert>
                            <BookOpen className="h-4 w-4" />
                            <AlertTitle>Pembahasan</AlertTitle>
                            <AlertDescription>{question.explanation}</AlertDescription>
                          </Alert>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Quiz Header */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{selectedQuiz.title}</CardTitle>
                  <CardDescription>
                    Soal {quizState.currentQuestion + 1} dari {selectedQuiz.questions.length}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm font-medium">{formatTime(quizState.timeSpent)}</span>
                </div>
              </div>
              <Progress value={progress} className="h-2" />
            </CardHeader>
          </Card>

          {/* Question */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent>
              {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                      className={`w-full p-4 text-left border rounded-lg transition-all ${
                        quizState.answers[currentQuestion.id] === index
                          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          quizState.answers[currentQuestion.id] === index
                            ? "border-blue-500 bg-blue-500"
                            : "border-gray-300"
                        }`}>
                          {quizState.answers[currentQuestion.id] === index && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                        <span>{String.fromCharCode(65 + index)}. {option}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {currentQuestion.type === 'drag-drop' && currentQuestion.items && currentQuestion.categories && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Seret item ke kategori yang sesuai:
                  </p>
                  
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Item:</h4>
                        <SortableContext
                          items={availableItems}
                          strategy={verticalListSortingStrategy}
                        >
                          <div className="space-y-2">
                            {availableItems.map((item) => (
                              <SortableItem key={item} id={item} text={item} />
                            ))}
                          </div>
                        </SortableContext>
                        
                        {availableItems.length === 0 && (
                          <div className="text-center py-8 text-gray-500">
                            <p className="text-sm">Semua item telah dikategorikan</p>
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-3">Kategori:</h4>
                        <div className="space-y-2">
                          {currentQuestion.categories.map((category) => (
                            <DroppableCategory
                              key={category}
                              id={category}
                              category={category}
                              onDrop={(itemId, categoryId) => {
                                // This is handled in handleDragEnd
                              }}
                            />
                          ))}
                        </div>
                        
                        {/* Show dropped items */}
                        <div className="mt-4 space-y-2">
                          <h5 className="text-sm font-medium text-gray-600 dark:text-gray-300">Item yang telah dikategorikan:</h5>
                          {Object.entries(quizState.dragAnswers || {}).map(([item, category]) => (
                            <div key={item} className="text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded">
                              <span className="font-medium">{item}</span> → <span className="text-blue-600">{category}</span>
                            </div>
                          ))}
                          {Object.keys(quizState.dragAnswers || {}).length === 0 && (
                            <p className="text-xs text-gray-500">Belum ada item yang dikategorikan</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </DndContext>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={prevQuestion}
              disabled={quizState.currentQuestion === 0}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Sebelumnya
            </Button>

            <div className="text-sm text-gray-500">
              {currentQuestion.type === 'drag-drop' 
                ? `${Object.keys(quizState.dragAnswers || {}).length} dari ${currentQuestion.items?.length || 0} item dikategorikan`
                : `${Object.keys(quizState.answers).length} dari ${selectedQuiz.questions.length} soal terjawab`
              }
            </div>

            {quizState.currentQuestion === selectedQuiz.questions.length - 1 ? (
              <Button
                onClick={submitQuiz}
                disabled={currentQuestion.type === 'drag-drop' 
                  ? Object.keys(quizState.dragAnswers || {}).length !== (currentQuestion.items?.length || 0)
                  : !quizState.answers[currentQuestion.id]
                }
              >
                <Target className="mr-2 h-4 w-4" />
                Selesaikan Kuis
              </Button>
            ) : (
              <Button
                onClick={nextQuestion}
                disabled={currentQuestion.type === 'drag-drop' ? Object.keys(quizState.dragAnswers || {}).length !== (currentQuestion.items?.length || 0) : !quizState.answers[currentQuestion.id]}
              >
                Selanjutnya
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </motion.div>
      )}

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
                <span>Kuis Interaktif</span>
                <span className="text-green-600 font-medium">Selesai</span>
              </div>
              <Progress value={100} className="h-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Lanjutkan ke materi berikutnya: FAQ
              </p>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href="/faq">
                    Lanjut ke FAQ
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