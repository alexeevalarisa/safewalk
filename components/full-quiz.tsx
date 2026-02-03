"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, RotateCcw, Trophy, BookOpen } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  category: string
}

const allQuestions: Question[] = [
  // Светофор
  {
    id: 1,
    question: "Горит красный сигнал светофора, но машин не видно. Твои действия?",
    options: ["Быстро перебежать", "Подождать зелёный", "Посмотреть по сторонам и идти"],
    correctIndex: 1,
    explanation: "Красный сигнал означает «СТОЙ» всегда, даже если машин не видно. Машина может появиться внезапно на большой скорости.",
    category: "Светофор"
  },
  {
    id: 2,
    question: "Зелёный сигнал светофора начал мигать. Ты ещё не начал переходить. Что делать?",
    options: ["Бежать, пока горит", "Подождать следующего зелёного", "Идти медленно"],
    correctIndex: 1,
    explanation: "Мигающий зелёный предупреждает, что скоро загорится красный. Если не начал переход — подожди следующего зелёного.",
    category: "Светофор"
  },
  {
    id: 3,
    question: "Загорелся зелёный. Можно сразу идти?",
    options: ["Да, сразу идти", "Нет, сначала посмотреть по сторонам", "Да, но быстро"],
    correctIndex: 1,
    explanation: "Даже на зелёный сигнал сначала убедись, что все машины остановились. Не все водители соблюдают правила.",
    category: "Светофор"
  },

  // Пешеходный переход
  {
    id: 4,
    question: "Как правильно переходить дорогу по зебре?",
    options: ["Бегом, чтобы быстрее", "Спокойным шагом, смотря по сторонам", "Не смотреть по сторонам — машины обязаны пропустить"],
    correctIndex: 1,
    explanation: "Переходи спокойно, постоянно контролируя обстановку. Бег опасен — можно споткнуться или не заметить машину.",
    category: "Переход"
  },
  {
    id: 5,
    question: "В какую сторону смотреть сначала перед переходом дороги?",
    options: ["Направо", "Налево", "Прямо"],
    correctIndex: 1,
    explanation: "В России движение правостороннее. Опасность сначала приближается слева, поэтому смотрим: налево → направо → налево.",
    category: "Переход"
  },
  {
    id: 6,
    question: "Можно ли переходить дорогу не по зебре, если переход далеко?",
    options: ["Да, если машин не видно", "Нет, только по переходу", "Да, если быстро"],
    correctIndex: 1,
    explanation: "Переходить можно только по пешеходному переходу. Это закон. Нарушение — штраф и опасность для жизни.",
    category: "Переход"
  },

  // Наушники и телефон
  {
    id: 7,
    question: "Почему опасно переходить дорогу в наушниках?",
    options: ["Это не опасно", "Не слышно звук машин и сигналы", "Наушники могут упасть"],
    correctIndex: 1,
    explanation: "В наушниках не слышно приближающийся транспорт, сигналы машин и предупреждения людей. Сними наушники за 10-15 метров до перехода.",
    category: "Отвлечение"
  },
  {
    id: 8,
    question: "Ты идёшь по тротуару и смотришь в телефон. Чем это опасно?",
    options: ["Ничем не опасно", "Можно врезаться в столб или упасть", "Телефон может разрядиться"],
    correctIndex: 1,
    explanation: "Смотря в телефон, ты не видишь препятствия, ямы, других людей и можешь выйти на дорогу не заметив.",
    category: "Отвлечение"
  },
  {
    id: 9,
    question: "Когда нужно убрать телефон при приближении к переходу?",
    options: ["Прямо на переходе", "Заранее, за несколько метров", "Телефон убирать не нужно"],
    correctIndex: 1,
    explanation: "Убери телефон заранее, чтобы полностью сосредоточиться на дороге. Сообщения подождут.",
    category: "Отвлечение"
  },

  // Темнота и видимость
  {
    id: 10,
    question: "С какого расстояния водитель видит пешехода в тёмной одежде ночью?",
    options: ["100 метров", "25-30 метров", "50 метров"],
    correctIndex: 1,
    explanation: "В тёмной одежде ночью пешеход виден всего с 25-30 метров. При скорости 60 км/ч этого недостаточно для остановки.",
    category: "Видимость"
  },
  {
    id: 11,
    question: "Что такое фликер и зачем он нужен?",
    options: ["Игрушка", "Световозвращатель для видимости в темноте", "Фонарик"],
    correctIndex: 1,
    explanation: "Фликер (световозвращатель) отражает свет фар и делает пешехода видимым с расстояния 150-200 метров.",
    category: "Видимость"
  },
  {
    id: 12,
    question: "Какого цвета одежду лучше носить для прогулок вечером?",
    options: ["Тёмную, чтобы не испачкаться", "Светлую или яркую", "Любую, это не важно"],
    correctIndex: 1,
    explanation: "Светлая и яркая одежда лучше видна водителям. Особенно хороши белый, жёлтый, оранжевый цвета.",
    category: "Видимость"
  },

  // Погода
  {
    id: 13,
    question: "Как меняется тормозной путь машины в дождь?",
    options: ["Уменьшается", "Остаётся таким же", "Увеличивается в 2-3 раза"],
    correctIndex: 2,
    explanation: "На мокрой дороге шины хуже сцепляются с асфальтом, и тормозной путь увеличивается в 2-3 раза.",
    category: "Погода"
  },
  {
    id: 14,
    question: "Почему опасно прятаться под капюшоном в дождь при переходе?",
    options: ["Капюшон может промокнуть", "Капюшон ограничивает обзор", "Это не опасно"],
    correctIndex: 1,
    explanation: "Капюшон сужает поле зрения, и ты можешь не заметить приближающуюся машину сбоку.",
    category: "Погода"
  },
  {
    id: 15,
    question: "Можно ли перебегать дорогу в гололёд?",
    options: ["Да, чтобы быстрее", "Нет, можно упасть на дороге", "Да, если осторожно"],
    correctIndex: 1,
    explanation: "На скользкой дороге можно упасть прямо перед машиной. Переходи медленно и осторожно.",
    category: "Погода"
  },

  // Припаркованные машины
  {
    id: 16,
    question: "Почему нельзя выбегать на дорогу из-за припаркованной машины?",
    options: ["Это невежливо", "Водители на дороге тебя не видят", "Можно испачкаться"],
    correctIndex: 1,
    explanation: "Припаркованные машины закрывают обзор и тебе, и водителям. Выбегая внезапно, ты не даёшь водителю времени затормозить.",
    category: "Машины"
  },
  {
    id: 17,
    question: "У припаркованной машины горят фары. Что это значит?",
    options: ["Машина сломалась", "Машина может начать движение", "Ничего особенного"],
    correctIndex: 1,
    explanation: "Горящие фары или работающий двигатель означают, что машина может поехать. Не проходи близко перед ней.",
    category: "Машины"
  },

  // Группа
  {
    id: 18,
    question: "Как правильно переходить дорогу с друзьями?",
    options: ["Толкаться и играть", "Компактной группой, без игр", "Каждый сам по себе"],
    correctIndex: 1,
    explanation: "Переходите компактно и организованно. Толчки и игры могут привести к тому, что кто-то окажется под колёсами.",
    category: "Группа"
  },
  {
    id: 19,
    question: "Друг зовёт тебя через дорогу. Что делать?",
    options: ["Быстро перебежать к нему", "Дойти до перехода и перейти правильно", "Крикнуть, чтобы он подождал там"],
    correctIndex: 1,
    explanation: "Никогда не перебегай дорогу вне перехода, даже если зовут друзья. Дойди до ближайшего перехода.",
    category: "Группа"
  },

  // Велосипед и самокат
  {
    id: 20,
    question: "Можно ли переезжать пешеходный переход на велосипеде?",
    options: ["Да, если быстро", "Нет, нужно вести велосипед рядом", "Да, это разрешено"],
    correctIndex: 1,
    explanation: "По пешеходному переходу нужно идти пешком, ведя велосипед или самокат рядом. Это правило ПДД.",
    category: "Транспорт"
  },
  {
    id: 21,
    question: "Где можно кататься на велосипеде до 14 лет?",
    options: ["Везде, где хочется", "Только по тротуарам, велодорожкам и во дворах", "Только на стадионе"],
    correctIndex: 1,
    explanation: "До 14 лет выезжать на проезжую часть на велосипеде запрещено. Катайся по тротуарам и велодорожкам.",
    category: "Транспорт"
  },
  {
    id: 22,
    question: "Нужен ли шлем при езде на самокате?",
    options: ["Нет, самокат не опасен", "Да, шлем защищает голову при падении", "Только детям"],
    correctIndex: 1,
    explanation: "Шлем нужен всегда при езде на любом двухколёсном транспорте. Он защитит голову при падении.",
    category: "Транспорт"
  },

  // Экстренные ситуации
  {
    id: 23,
    question: "Ты стал свидетелем ДТП. Что делать в первую очередь?",
    options: ["Подойти поближе и снять видео", "Позвонить по 112 и сообщить о происшествии", "Пройти мимо"],
    correctIndex: 1,
    explanation: "Не подходи близко к месту аварии. Позвони по 112, назови адрес или ориентиры, опиши ситуацию.",
    category: "Экстренное"
  },
  {
    id: 24,
    question: "Какой номер телефона для вызова экстренных служб?",
    options: ["911", "112", "01"],
    correctIndex: 1,
    explanation: "112 — единый номер экстренных служб в России. Он работает даже без SIM-карты и при заблокированном телефоне.",
    category: "Экстренное"
  },
  {
    id: 25,
    question: "Тебя слегка задела машина и уехала. Что важно запомнить?",
    options: ["Цвет машины", "Номер машины", "Марку машины"],
    correctIndex: 1,
    explanation: "Главное — запомнить номер машины. По нему можно найти водителя. Цвет и марка тоже помогут, но номер важнее всего.",
    category: "Экстренное"
  }
]

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function FullQuiz() {
  const [isStarted, setIsStarted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [isFinished, setIsFinished] = useState(false)
  const [isShaking, setIsShaking] = useState(false)

  const questions = useMemo(() => shuffleArray(allQuestions).slice(0, 10), [])
  const currentQuestion = questions[currentIndex]
  const progress = ((currentIndex + 1) / questions.length) * 100

  const handleStart = () => {
    setIsStarted(true)
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setCorrectCount(0)
    setIsFinished(false)
  }

  const handleAnswer = (index: number) => {
    if (isAnswered) return
    setSelectedAnswer(index)
    setIsAnswered(true)
    
    if (index === currentQuestion.correctIndex) {
      setCorrectCount(prev => prev + 1)
    } else {
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 500)
    }
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
    } else {
      setIsFinished(true)
    }
  }

  const getGrade = () => {
    const percentage = (correctCount / questions.length) * 100
    if (percentage >= 90) return { text: "Отлично!", emoji: "A+", color: "text-primary" }
    if (percentage >= 70) return { text: "Хорошо!", emoji: "B", color: "text-primary" }
    if (percentage >= 50) return { text: "Неплохо", emoji: "C", color: "text-warning" }
    return { text: "Нужно подучить", emoji: "D", color: "text-destructive" }
  }

  if (!isStarted) {
    return (
      <section id="quiz" className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-primary" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Проверь свои знания
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              10 случайных вопросов из базы в 25 вопросов. Проверь, насколько хорошо ты знаешь правила безопасности на дороге.
            </p>
            <Button
              size="lg"
              onClick={handleStart}
              className="rounded-full px-8 py-6 text-base font-semibold"
            >
              Начать тест
            </Button>
          </motion.div>
        </div>
      </section>
    )
  }

  if (isFinished) {
    const grade = getGrade()
    return (
      <section id="quiz" className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm text-center"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-10 h-10 text-primary" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Тест завершён!
            </h2>
            <p className={`text-xl font-semibold ${grade.color} mb-6`}>
              {grade.text}
            </p>
            <div className="bg-secondary/50 rounded-2xl p-6 mb-8">
              <p className="text-4xl font-bold text-foreground mb-2">
                {correctCount} / {questions.length}
              </p>
              <p className="text-muted-foreground">
                правильных ответов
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
                Пройти ещё раз
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  setIsStarted(false)
                  setIsFinished(false)
                }}
                className="rounded-full px-6"
              >
                К началу
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="quiz" className="px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <motion.div
          animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className={`bg-card border rounded-3xl p-6 md:p-10 shadow-sm transition-colors duration-300 ${
            isAnswered
              ? selectedAnswer === currentQuestion.correctIndex
                ? "border-safe bg-safe/5"
                : "border-danger bg-danger/5"
              : "border-border"
          }`}
        >
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">
                Вопрос {currentIndex + 1} из {questions.length}
              </span>
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                {currentQuestion.category}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question */}
          <h3 className="text-xl font-semibold text-foreground mb-6">
            {currentQuestion.question}
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = index === currentQuestion.correctIndex
              const showCorrect = isAnswered && isCorrect
              const showWrong = isAnswered && isSelected && !isCorrect

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-xl text-left transition-all duration-300 border-2 flex items-center gap-3 ${
                    showCorrect
                      ? "border-safe bg-safe/10 text-foreground"
                      : showWrong
                        ? "border-danger bg-danger/10 text-foreground"
                        : isAnswered
                          ? "border-border bg-secondary/30 text-muted-foreground"
                          : "border-border hover:border-primary/50 hover:bg-primary/5 text-foreground"
                  }`}
                >
                  {showCorrect && <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />}
                  {showWrong && <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />}
                  {!isAnswered && (
                    <span className="w-5 h-5 rounded-full border-2 border-border flex-shrink-0" />
                  )}
                  {isAnswered && !showCorrect && !showWrong && (
                    <span className="w-5 h-5 flex-shrink-0" />
                  )}
                  <span className="font-medium">{option}</span>
                </button>
              )
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-secondary/50 rounded-xl p-4 mb-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">Пояснение: </span>
                    {currentQuestion.explanation}
                  </p>
                </div>
                <Button
                  size="lg"
                  onClick={handleNext}
                  className="w-full rounded-xl"
                >
                  {currentIndex < questions.length - 1 ? "Следующий вопрос" : "Завершить тест"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
