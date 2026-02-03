"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, RotateCcw, Zap } from "lucide-react"

interface TrafficSign {
  id: number
  name: string
  description: string
  shape: "circle" | "triangle" | "square" | "octagon"
  bgColor: string
  borderColor: string
  symbol: string
  symbolColor: string
}

const trafficSigns: TrafficSign[] = [
  {
    id: 1,
    name: "Пешеходный переход",
    description: "Здесь можно безопасно перейти дорогу",
    shape: "square",
    bgColor: "bg-blue-500",
    borderColor: "border-blue-600",
    symbol: "walking",
    symbolColor: "text-white"
  },
  {
    id: 2,
    name: "Движение пешеходов запрещено",
    description: "Пешеходам здесь ходить нельзя",
    shape: "circle",
    bgColor: "bg-white",
    borderColor: "border-red-500",
    symbol: "no-walking",
    symbolColor: "text-black"
  },
  {
    id: 3,
    name: "Осторожно, дети",
    description: "Рядом школа или детская площадка",
    shape: "triangle",
    bgColor: "bg-white",
    borderColor: "border-red-500",
    symbol: "children",
    symbolColor: "text-black"
  },
  {
    id: 4,
    name: "Подземный переход",
    description: "Переход под землёй — безопаснее всего",
    shape: "square",
    bgColor: "bg-blue-500",
    borderColor: "border-blue-600",
    symbol: "underground",
    symbolColor: "text-white"
  },
  {
    id: 5,
    name: "Велосипедная дорожка",
    description: "Дорожка только для велосипедов",
    shape: "circle",
    bgColor: "bg-blue-500",
    borderColor: "border-blue-600",
    symbol: "bike",
    symbolColor: "text-white"
  },
  {
    id: 6,
    name: "Движение на велосипеде запрещено",
    description: "На велосипеде здесь ездить нельзя",
    shape: "circle",
    bgColor: "bg-white",
    borderColor: "border-red-500",
    symbol: "no-bike",
    symbolColor: "text-black"
  },
  {
    id: 7,
    name: "Стоп",
    description: "Обязательная остановка перед перекрёстком",
    shape: "octagon",
    bgColor: "bg-red-500",
    borderColor: "border-red-600",
    symbol: "stop",
    symbolColor: "text-white"
  },
  {
    id: 8,
    name: "Жилая зона",
    description: "Пешеходы могут ходить по всей дороге",
    shape: "square",
    bgColor: "bg-blue-500",
    borderColor: "border-blue-600",
    symbol: "residential",
    symbolColor: "text-white"
  }
]

function SignIcon({ sign, size = "large" }: { sign: TrafficSign; size?: "small" | "large" }) {
  const sizeClasses = size === "large" ? "w-24 h-24 md:w-32 md:h-32" : "w-16 h-16"
  const iconSize = size === "large" ? "text-4xl md:text-5xl" : "text-2xl"
  
  const shapeClasses = {
    circle: "rounded-full",
    triangle: "clip-triangle",
    square: "rounded-lg",
    octagon: "clip-octagon rounded-sm"
  }

  const renderSymbol = () => {
    switch (sign.symbol) {
      case "walking":
        return (
          <svg viewBox="0 0 24 24" className={`${iconSize} ${sign.symbolColor} w-12 h-12`} fill="currentColor">
            <circle cx="12" cy="4" r="2"/>
            <path d="M15.89 8.11C15.5 7.72 14.83 7 13.53 7h-2.54C9.75 7 8.18 8.54 8.02 10.5L7 21h2l.5-5h5l.5 5h2l-1.02-10.5c-.08-.96-.5-1.88-1.09-2.39z"/>
          </svg>
        )
      case "no-walking":
        return (
          <div className="relative">
            <svg viewBox="0 0 24 24" className={`${iconSize} ${sign.symbolColor} w-10 h-10`} fill="currentColor">
              <circle cx="12" cy="4" r="2"/>
              <path d="M15.89 8.11C15.5 7.72 14.83 7 13.53 7h-2.54C9.75 7 8.18 8.54 8.02 10.5L7 21h2l.5-5h5l.5 5h2l-1.02-10.5c-.08-.96-.5-1.88-1.09-2.39z"/>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-1 bg-red-500 rotate-45 rounded-full" />
            </div>
          </div>
        )
      case "children":
        return (
          <svg viewBox="0 0 24 24" className={`${iconSize} ${sign.symbolColor} w-10 h-10`} fill="currentColor">
            <circle cx="9" cy="4" r="1.5"/>
            <circle cx="15" cy="6" r="1.5"/>
            <path d="M5.5 21l2-7 3.5 2V21h2v-5l-3-2.5L11 10l3 1v10h2V10l-4-2-1-3H9L7 9l-3.5 1L5.5 21z"/>
          </svg>
        )
      case "underground":
        return (
          <svg viewBox="0 0 24 24" className={`${iconSize} ${sign.symbolColor} w-12 h-12`} fill="currentColor">
            <path d="M6 18h12v2H6v-2zm0-2h12v-2l-6-6-6 6v2zm6-6l4 4H8l4-4z"/>
          </svg>
        )
      case "bike":
        return (
          <svg viewBox="0 0 24 24" className={`${iconSize} ${sign.symbolColor} w-10 h-10`} fill="currentColor">
            <path d="M15.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM5 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5zm5.8-10l2.4-2.4.8.8c1.3 1.3 3 2.1 5.1 2.1V9c-1.5 0-2.7-.6-3.6-1.5l-1.9-1.9c-.5-.4-1-.6-1.6-.6s-1.1.2-1.4.6L7.8 8.4c-.4.4-.6.9-.6 1.4 0 .6.2 1.1.6 1.4L11 14v5h2v-6.2l-2.2-2.3zM19 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z"/>
          </svg>
        )
      case "no-bike":
        return (
          <div className="relative">
            <svg viewBox="0 0 24 24" className={`${iconSize} ${sign.symbolColor} w-10 h-10`} fill="currentColor">
              <path d="M15.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM5 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5zm5.8-10l2.4-2.4.8.8c1.3 1.3 3 2.1 5.1 2.1V9c-1.5 0-2.7-.6-3.6-1.5l-1.9-1.9c-.5-.4-1-.6-1.6-.6s-1.1.2-1.4.6L7.8 8.4c-.4.4-.6.9-.6 1.4 0 .6.2 1.1.6 1.4L11 14v5h2v-6.2l-2.2-2.3zM19 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z"/>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-1 bg-red-500 rotate-45 rounded-full" />
            </div>
          </div>
        )
      case "stop":
        return <span className="font-bold text-xl md:text-2xl">СТОП</span>
      case "residential":
        return (
          <svg viewBox="0 0 24 24" className={`${iconSize} ${sign.symbolColor} w-10 h-10`} fill="currentColor">
            <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.84L18 11v8h-2v-6H8v6H6v-8l6-5.16z"/>
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div 
      className={`${sizeClasses} ${sign.bgColor} ${shapeClasses[sign.shape]} border-4 ${sign.borderColor} flex items-center justify-center shadow-md`}
      style={sign.shape === "triangle" ? { clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)", paddingTop: "20%" } : {}}
    >
      {renderSymbol()}
    </div>
  )
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function TrafficSignsGame() {
  const [isStarted, setIsStarted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)
  const [streak, setStreak] = useState(0)

  const gameOrder = useMemo(() => shuffleArray([...Array(trafficSigns.length).keys()]), [])
  const currentSign = trafficSigns[gameOrder[currentIndex]]
  
  const options = useMemo(() => {
    const correctName = currentSign.name
    const otherNames = trafficSigns
      .filter(s => s.name !== correctName)
      .map(s => s.name)
    const wrongOptions = shuffleArray(otherNames).slice(0, 3)
    return shuffleArray([correctName, ...wrongOptions])
  }, [currentSign])

  const handleStart = () => {
    setIsStarted(true)
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setIsFinished(false)
    setStreak(0)
  }

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index)
    setShowResult(true)
    if (options[index] === currentSign.name) {
      setScore(prev => prev + 1)
      setStreak(prev => prev + 1)
    } else {
      setStreak(0)
    }
  }

  const handleNext = () => {
    if (currentIndex < gameOrder.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setIsFinished(true)
    }
  }

  if (!isStarted) {
    return (
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-primary" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Угадай знак
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Проверь, знаешь ли ты дорожные знаки для пешеходов. 
              Посмотри на знак и выбери правильное название.
            </p>
            
            {/* Preview signs */}
            <div className="flex justify-center gap-4 mb-8 flex-wrap">
              {trafficSigns.slice(0, 4).map((sign) => (
                <div key={sign.id} className="transform scale-75">
                  <SignIcon sign={sign} size="small" />
                </div>
              ))}
            </div>
            
            <Button
              size="lg"
              onClick={handleStart}
              className="rounded-full px-8 py-6 text-base font-semibold"
            >
              Начать игру
            </Button>
          </motion.div>
        </div>
      </section>
    )
  }

  if (isFinished) {
    const percentage = Math.round((score / trafficSigns.length) * 100)
    return (
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm text-center"
          >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
              percentage >= 70 ? "bg-primary/10" : "bg-warning/10"
            }`}>
              {percentage >= 70 ? (
                <CheckCircle2 className="w-10 h-10 text-primary" />
              ) : (
                <Zap className="w-10 h-10 text-warning" />
              )}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Игра завершена!
            </h2>
            <p className={`text-xl font-semibold mb-6 ${
              percentage >= 70 ? "text-primary" : "text-warning"
            }`}>
              {percentage >= 90 ? "Превосходно!" : 
               percentage >= 70 ? "Хороший результат!" : 
               "Нужно подучить знаки"}
            </p>
            <div className="bg-secondary/50 rounded-2xl p-6 mb-8">
              <p className="text-4xl font-bold text-foreground mb-2">
                {score} / {trafficSigns.length}
              </p>
              <p className="text-muted-foreground">
                знаков угадано
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                onClick={handleStart}
                className="rounded-full px-6 bg-transparent"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Играть снова
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className={`bg-card border rounded-3xl p-6 md:p-10 shadow-sm transition-colors duration-300 ${
            showResult
              ? selectedAnswer !== null && options[selectedAnswer] === currentSign.name
                ? "border-safe bg-safe/5"
                : "border-danger bg-danger/5"
              : "border-border"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm text-muted-foreground">
              Знак {currentIndex + 1} из {trafficSigns.length}
            </span>
            {streak > 1 && (
              <span className="text-sm font-medium text-primary flex items-center gap-1">
                <Zap className="w-4 h-4" />
                {streak} подряд
              </span>
            )}
          </div>

          {/* Sign display */}
          <div className="flex justify-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <SignIcon sign={currentSign} />
            </motion.div>
          </div>

          {/* Question */}
          <h3 className="text-xl font-semibold text-foreground text-center mb-6">
            Что означает этот знак?
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = option === currentSign.name
              const showCorrect = showResult && isCorrect
              const showWrong = showResult && isSelected && !isCorrect

              return (
                <button
                  key={index}
                  onClick={() => !showResult && handleAnswer(index)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-xl text-left transition-all duration-300 border-2 flex items-center gap-3 ${
                    showCorrect
                      ? "border-safe bg-safe/10"
                      : showWrong
                        ? "border-danger bg-danger/10"
                        : showResult
                          ? "border-border bg-secondary/30 opacity-50"
                          : "border-border hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  {showCorrect && <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />}
                  {showWrong && <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />}
                  {!showResult && <span className="w-5 h-5 rounded-full border-2 border-border flex-shrink-0" />}
                  {showResult && !showCorrect && !showWrong && <span className="w-5 h-5 flex-shrink-0" />}
                  <span className="font-medium text-foreground">{option}</span>
                </button>
              )
            })}
          </div>

          {/* Description */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-secondary/50 rounded-xl p-4 mb-6">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{currentSign.name}: </span>
                    {currentSign.description}
                  </p>
                </div>
                <Button
                  size="lg"
                  onClick={handleNext}
                  className="w-full rounded-xl"
                >
                  {currentIndex < gameOrder.length - 1 ? "Следующий знак" : "Завершить игру"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
