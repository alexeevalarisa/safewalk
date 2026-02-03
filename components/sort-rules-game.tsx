"use client"

import { useState } from "react"
import { motion, AnimatePresence, Reorder } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, RotateCcw, ArrowUpDown, GripVertical } from "lucide-react"

interface SortChallenge {
  id: number
  title: string
  description: string
  items: { id: string; text: string }[]
  correctOrder: string[]
  explanation: string
}

const challenges: SortChallenge[] = [
  {
    id: 1,
    title: "Переход через дорогу",
    description: "Расставь действия в правильном порядке: от начала до конца перехода.",
    items: [
      { id: "a", text: "Посмотреть направо" },
      { id: "b", text: "Остановиться у края тротуара" },
      { id: "c", text: "Посмотреть налево ещё раз" },
      { id: "d", text: "Посмотреть налево" },
      { id: "e", text: "Начать переход, глядя по сторонам" }
    ],
    correctOrder: ["b", "d", "a", "c", "e"],
    explanation: "Правильный порядок: сначала остановись, затем посмотри налево (откуда едут машины), потом направо, снова налево и только потом начинай переход."
  },
  {
    id: 2,
    title: "Подготовка к вечерней прогулке",
    description: "В каком порядке нужно подготовиться к прогулке в темноте?",
    items: [
      { id: "a", text: "Выйти из дома" },
      { id: "b", text: "Проверить заряд телефона" },
      { id: "c", text: "Надеть светлую одежду или взять фликер" },
      { id: "d", text: "Сказать родителям, куда идёшь" },
      { id: "e", text: "Спланировать безопасный маршрут" }
    ],
    correctOrder: ["e", "d", "c", "b", "a"],
    explanation: "Сначала продумай маршрут, предупреди родителей, позаботься о видимости, проверь связь — и только потом выходи."
  },
  {
    id: 3,
    title: "Действия при ДТП",
    description: "Ты стал свидетелем аварии. Расставь действия по приоритету.",
    items: [
      { id: "a", text: "Позвонить по 112" },
      { id: "b", text: "Отойти на безопасное расстояние" },
      { id: "c", text: "Описать место и ситуацию диспетчеру" },
      { id: "d", text: "Не приближаться к месту аварии" },
      { id: "e", text: "Дождаться приезда служб" }
    ],
    correctOrder: ["b", "d", "a", "c", "e"],
    explanation: "Безопасность прежде всего! Отойди подальше, не подходи к аварии, позвони в службу спасения, чётко опиши ситуацию и жди помощи."
  },
  {
    id: 4,
    title: "Переход на велосипеде",
    description: "Как правильно пересечь дорогу по пешеходному переходу на велосипеде?",
    items: [
      { id: "a", text: "Перейти дорогу пешком, ведя велосипед" },
      { id: "b", text: "Сесть на велосипед и продолжить путь" },
      { id: "c", text: "Слезть с велосипеда" },
      { id: "d", text: "Убедиться, что машины пропускают" },
      { id: "e", text: "Подъехать к переходу" }
    ],
    correctOrder: ["e", "c", "d", "a", "b"],
    explanation: "Подъезжай к переходу, слезай с велосипеда, убедись в безопасности, переходи пешком с велосипедом рядом, затем можно снова ехать."
  },
  {
    id: 5,
    title: "Выход из автобуса",
    description: "Правильный порядок действий после выхода из автобуса.",
    items: [
      { id: "a", text: "Подождать, пока автобус уедет" },
      { id: "b", text: "Выйти из автобуса" },
      { id: "c", text: "Дойти до пешеходного перехода" },
      { id: "d", text: "Перейти дорогу по правилам" },
      { id: "e", text: "Отойти от края дороги" }
    ],
    correctOrder: ["b", "e", "a", "c", "d"],
    explanation: "Выйди из автобуса, отойди от дороги, подожди пока автобус уедет (он загораживает обзор!), дойди до перехода и перейди по правилам."
  }
]

export function SortRulesGame() {
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0)
  const [items, setItems] = useState(challenges[0].items)
  const [isChecked, setIsChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  const currentChallenge = challenges[currentChallengeIndex]

  const handleCheck = () => {
    const currentOrder = items.map(item => item.id)
    const correct = currentOrder.every((id, index) => id === currentChallenge.correctOrder[index])
    setIsCorrect(correct)
    setIsChecked(true)
    if (correct) {
      setScore(prev => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentChallengeIndex < challenges.length - 1) {
      const nextIndex = currentChallengeIndex + 1
      setCurrentChallengeIndex(nextIndex)
      setItems(challenges[nextIndex].items)
      setIsChecked(false)
      setIsCorrect(false)
    } else {
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentChallengeIndex(0)
    setItems(challenges[0].items)
    setIsChecked(false)
    setIsCorrect(false)
    setScore(0)
    setIsFinished(false)
  }

  const handleShowCorrect = () => {
    const correctItems = currentChallenge.correctOrder.map(
      id => currentChallenge.items.find(item => item.id === id)!
    )
    setItems(correctItems)
  }

  if (isFinished) {
    const percentage = Math.round((score / challenges.length) * 100)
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
              percentage >= 60 ? "bg-primary/10" : "bg-warning/10"
            }`}>
              {percentage >= 60 ? (
                <CheckCircle2 className="w-10 h-10 text-primary" />
              ) : (
                <ArrowUpDown className="w-10 h-10 text-warning" />
              )}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Все задания пройдены!
            </h2>
            <p className={`text-xl font-semibold mb-6 ${
              percentage >= 60 ? "text-primary" : "text-warning"
            }`}>
              {percentage >= 80 ? "Отлично! Ты знаешь порядок действий!" : 
               percentage >= 60 ? "Хорошо! Но есть над чем поработать." : 
               "Нужно повторить правила."}
            </p>
            <div className="bg-secondary/50 rounded-2xl p-6 mb-8">
              <p className="text-4xl font-bold text-foreground mb-2">
                {score} / {challenges.length}
              </p>
              <p className="text-muted-foreground">
                правильных последовательностей
              </p>
            </div>
            <Button
              size="lg"
              onClick={handleRestart}
              className="rounded-full px-8"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Пройти снова
            </Button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Расставь по порядку
          </h2>
          <p className="text-muted-foreground text-lg">
            Перетаскивай элементы, чтобы расположить их в правильной последовательности.
          </p>
        </motion.div>

        <motion.div
          key={currentChallengeIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className={`bg-card border rounded-3xl p-6 md:p-8 shadow-sm transition-colors duration-300 ${
            isChecked
              ? isCorrect
                ? "border-safe bg-safe/5"
                : "border-danger bg-danger/5"
              : "border-border"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-primary">
              {currentChallenge.title}
            </span>
            <span className="text-sm text-muted-foreground">
              {currentChallengeIndex + 1} / {challenges.length}
            </span>
          </div>

          <p className="text-muted-foreground mb-6">
            {currentChallenge.description}
          </p>

          {/* Sortable list */}
          <Reorder.Group 
            axis="y" 
            values={items} 
            onReorder={setItems}
            className="space-y-2 mb-6"
          >
            {items.map((item, index) => (
              <Reorder.Item
                key={item.id}
                value={item}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-colors cursor-grab active:cursor-grabbing ${
                  isChecked
                    ? item.id === currentChallenge.correctOrder[index]
                      ? "border-safe bg-safe/10"
                      : "border-danger bg-danger/10"
                    : "border-border bg-card hover:border-primary/30"
                } ${!isChecked ? "hover:shadow-md" : ""}`}
              >
                <GripVertical className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center flex-shrink-0">
                  {index + 1}
                </span>
                <span className="text-foreground flex-grow">{item.text}</span>
                {isChecked && (
                  item.id === currentChallenge.correctOrder[index]
                    ? <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    : <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                )}
              </Reorder.Item>
            ))}
          </Reorder.Group>

          {/* Actions */}
          <AnimatePresence mode="wait">
            {!isChecked ? (
              <motion.div
                key="check"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Button
                  size="lg"
                  onClick={handleCheck}
                  className="w-full rounded-xl"
                >
                  Проверить порядок
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4"
              >
                <div className={`rounded-xl p-4 ${
                  isCorrect 
                    ? "bg-primary/10 border border-primary/20" 
                    : "bg-secondary/50"
                }`}>
                  <p className="text-sm text-foreground leading-relaxed">
                    {isCorrect ? (
                      <>
                        <span className="font-semibold text-primary">Правильно! </span>
                        {currentChallenge.explanation}
                      </>
                    ) : (
                      <>
                        <span className="font-semibold text-destructive">Не совсем верно. </span>
                        {currentChallenge.explanation}
                      </>
                    )}
                  </p>
                </div>
                <div className="flex gap-3">
                  {!isCorrect && (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleShowCorrect}
                      className="flex-1 rounded-xl bg-transparent"
                    >
                      Показать ответ
                    </Button>
                  )}
                  <Button
                    size="lg"
                    onClick={handleNext}
                    className="flex-1 rounded-xl"
                  >
                    {currentChallengeIndex < challenges.length - 1 ? "Дальше" : "Завершить"}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
