"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"

export function MiniQuiz() {
  const [answered, setAnswered] = useState<"correct" | "wrong" | null>(null)
  const [isShaking, setIsShaking] = useState(false)

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setAnswered("correct")
    } else {
      setIsShaking(true)
      setAnswered("wrong")
      setTimeout(() => setIsShaking(false), 500)
    }
  }

  const resetQuiz = () => {
    setAnswered(null)
    setIsShaking(false)
  }

  return (
    <section className="px-6 py-16">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          className={`bg-card border rounded-3xl p-8 md:p-10 shadow-sm transition-colors duration-300 ${
            answered === "correct"
              ? "border-safe bg-safe/10"
              : answered === "wrong"
                ? "border-danger bg-danger/10"
                : "border-border"
          }`}
        >
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Быстрый вопрос
          </h2>
          <p className="text-muted-foreground mb-8">
            Красный свет горит, но машин нет. Твои действия?
          </p>

          <AnimatePresence mode="wait">
            {answered === null ? (
              <motion.div
                key="buttons"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 gap-4"
              >
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => handleAnswer(false)}
                  className="rounded-2xl py-6 text-base font-medium border-2 hover:bg-danger/10 hover:border-danger hover:text-foreground transition-all duration-300"
                >
                  Идти
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => handleAnswer(true)}
                  className="rounded-2xl py-6 text-base font-medium border-2 hover:bg-safe/10 hover:border-safe hover:text-foreground transition-all duration-300"
                >
                  Стоять
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p
                  className={`text-lg font-medium mb-4 ${answered === "correct" ? "text-primary" : "text-destructive"}`}
                >
                  {answered === "correct"
                    ? "Правильно! Всегда жди зелёный."
                    : "Неверно. Красный — стой!"}
                </p>
                <Button
                  variant="ghost"
                  onClick={resetQuiz}
                  className="rounded-full text-muted-foreground hover:text-foreground"
                >
                  Попробовать снова
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
