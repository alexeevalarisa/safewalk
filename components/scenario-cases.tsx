"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw,
  MapPin,
  Clock,
  Thermometer
} from "lucide-react"

interface ScenarioStep {
  situation: string
  context: {
    location: string
    time: string
    weather: string
  }
  question: string
  options: {
    text: string
    isCorrect: boolean
    consequence: string
  }[]
}

interface Scenario {
  id: number
  title: string
  description: string
  steps: ScenarioStep[]
}

const scenarios: Scenario[] = [
  {
    id: 1,
    title: "Дорога из школы",
    description: "Ты возвращаешься домой после уроков. Впереди несколько дорожных ситуаций.",
    steps: [
      {
        situation: "Ты вышел из школы. Друзья зовут срезать путь через дорогу, но зебра в 50 метрах.",
        context: { location: "У школы", time: "14:30", weather: "Солнечно" },
        question: "Как поступишь?",
        options: [
          { text: "Пойду с друзьями напрямик — машин мало", isCorrect: false, consequence: "Машина выехала из-за угла. Водитель резко затормозил, едва не сбив тебя. Ты испугался и получил замечание." },
          { text: "Дойду до зебры, друзья подождут", isCorrect: true, consequence: "Ты безопасно перешёл дорогу. Друзья присоединились на той стороне." },
          { text: "Подожду, пока друзья перейдут, и тоже перебегу", isCorrect: false, consequence: "Ты решил повторить за друзьями, но споткнулся посреди дороги. Проезжающая машина чудом успела остановиться." }
        ]
      },
      {
        situation: "Подходишь к регулируемому переходу. Горит зелёный, но он начал мигать.",
        context: { location: "Перекрёсток", time: "14:35", weather: "Солнечно" },
        question: "Твои действия?",
        options: [
          { text: "Быстро перебежать, пока горит", isCorrect: false, consequence: "Ты побежал и не заметил поворачивающую машину. Пришлось резко отпрыгнуть." },
          { text: "Подождать следующего зелёного", isCorrect: true, consequence: "Ты спокойно подождал. Через 30 секунд загорелся зелёный, и ты безопасно перешёл." },
          { text: "Идти медленно, машины подождут", isCorrect: false, consequence: "Загорелся красный, когда ты был посреди дороги. Машины сигналили, было страшно." }
        ]
      },
      {
        situation: "Перед последним переходом стоит припаркованный грузовик. За ним не видно дороги.",
        context: { location: "Во дворах", time: "14:45", weather: "Солнечно" },
        question: "Как перейти безопасно?",
        options: [
          { text: "Выглянуть из-за грузовика и быстро перейти", isCorrect: false, consequence: "Ты высунулся, и мимо на скорости проехала машина. Она была слишком близко — повезло, что не вышел." },
          { text: "Обойти грузовик и найти место с хорошим обзором", isCorrect: true, consequence: "Ты отошёл от грузовика, нашёл место, откуда видно всю дорогу, и спокойно перешёл." },
          { text: "Попросить взрослого помочь перейти", isCorrect: true, consequence: "Рядом шла соседка. Вместе вы безопасно перешли дорогу." }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Вечерняя прогулка",
    description: "Зимний вечер. Ты идёшь к другу, на улице уже темнеет.",
    steps: [
      {
        situation: "На улице стемнело. Ты в тёмной куртке, до друга идти через две дороги.",
        context: { location: "Жилой район", time: "18:00", weather: "Пасмурно, -5°C" },
        question: "Что сделаешь перед выходом?",
        options: [
          { text: "Пойду так, тут недалеко", isCorrect: false, consequence: "На первом же переходе водитель заметил тебя в последний момент и резко затормозил. Тебя не было видно в темноте." },
          { text: "Надену фликер или возьму фонарик", isCorrect: true, consequence: "Фликер на рюкзаке отражает свет фар. Водители видят тебя издалека и притормаживают заранее." },
          { text: "Включу фонарик на телефоне и буду светить под ноги", isCorrect: false, consequence: "Фонарик телефона не помогает водителям увидеть тебя. К тому же ты смотришь вниз, а не на дорогу." }
        ]
      },
      {
        situation: "Идёшь по тротуару, начался снегопад. Видимость плохая.",
        context: { location: "Улица", time: "18:10", weather: "Снегопад, -5°C" },
        question: "Как себя вести?",
        options: [
          { text: "Надеть капюшон и идти быстрее", isCorrect: false, consequence: "Капюшон закрыл боковой обзор. Ты не заметил машину, выезжающую со двора." },
          { text: "Идти осторожно, смотреть по сторонам чаще обычного", isCorrect: true, consequence: "Ты внимательно смотришь по сторонам и успеваешь заметить все опасности." },
          { text: "Идти по краю проезжей части — там меньше снега", isCorrect: false, consequence: "Машина ехала близко к обочине и чуть не задела тебя. Водитель тоже плохо видел в снегопад." }
        ]
      },
      {
        situation: "Подошёл к переходу. Тротуар скользкий, покрыт льдом.",
        context: { location: "Пешеходный переход", time: "18:20", weather: "Гололёд, -5°C" },
        question: "Как перейти дорогу?",
        options: [
          { text: "Быстро перебежать, чтобы не задерживать машины", isCorrect: false, consequence: "Ты поскользнулся посреди дороги и упал. Машина еле успела остановиться." },
          { text: "Идти медленно, короткими шагами", isCorrect: true, consequence: "Ты шёл осторожно и устойчиво. Даже когда нога скользнула, ты удержал равновесие." },
          { text: "Подождать, пока лёд растает", isCorrect: false, consequence: "Лёд не растает при минусовой температуре. Ты зря потерял время и всё равно пришлось идти." }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "На велосипеде",
    description: "Летний день. Ты едешь на велосипеде в парк через город.",
    steps: [
      {
        situation: "Ты на велосипеде подъехал к пешеходному переходу.",
        context: { location: "Центр города", time: "12:00", weather: "Солнечно, +25°C" },
        question: "Как пересечь дорогу?",
        options: [
          { text: "Проехать по зебре на велосипеде", isCorrect: false, consequence: "Тебя остановил полицейский и объяснил, что ехать по зебре запрещено. Получил предупреждение." },
          { text: "Слезть и перейти пешком, ведя велосипед рядом", isCorrect: true, consequence: "Ты правильно перешёл дорогу по правилам ПДД." },
          { text: "Объехать по проезжей части вместе с машинами", isCorrect: false, consequence: "До 14 лет нельзя выезжать на проезжую часть. Это опасно и запрещено." }
        ]
      },
      {
        situation: "На тротуаре много пешеходов. Ехать сложно.",
        context: { location: "Оживлённая улица", time: "12:15", weather: "Солнечно, +25°C" },
        question: "Что делать?",
        options: [
          { text: "Сигналить звонком, чтобы расступились", isCorrect: false, consequence: "Пешеходы недовольны. Одна бабушка испугалась звонка и чуть не упала." },
          { text: "Слезть и вести велосипед пешком", isCorrect: true, consequence: "Ты прошёл сложный участок пешком и никому не помешал." },
          { text: "Ехать медленно между людьми", isCorrect: false, consequence: "Ты случайно задел прохожего. Пришлось извиняться, хорошо что никто не пострадал." }
        ]
      },
      {
        situation: "Впереди велодорожка, но на ней играют маленькие дети.",
        context: { location: "Парк", time: "12:30", weather: "Солнечно, +25°C" },
        question: "Твои действия?",
        options: [
          { text: "Проехать мимо детей на скорости", isCorrect: false, consequence: "Один ребёнок неожиданно шагнул в сторону. Ты еле успел увернуться и сам чуть не упал." },
          { text: "Притормозить и громко предупредить", isCorrect: false, consequence: "Дети испугались резкого окрика и разбежались в разные стороны. Возникла опасная ситуация." },
          { text: "Остановиться и подождать или объехать по траве", isCorrect: true, consequence: "Ты спокойно подождал, пока дети заметят тебя и отойдут. Все остались довольны." }
        ]
      }
    ]
  }
]

export function ScenarioCases() {
  const [currentScenario, setCurrentScenario] = useState<number | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  const scenario = currentScenario !== null ? scenarios[currentScenario] : null
  const step = scenario?.steps[currentStep]

  const handleSelectScenario = (index: number) => {
    setCurrentScenario(index)
    setCurrentStep(0)
    setSelectedOption(null)
    setShowResult(false)
    setCorrectAnswers(0)
    setIsFinished(false)
  }

  const handleSelectOption = (index: number) => {
    setSelectedOption(index)
    setShowResult(true)
    if (step?.options[index].isCorrect) {
      setCorrectAnswers(prev => prev + 1)
    }
  }

  const handleNext = () => {
    if (scenario && currentStep < scenario.steps.length - 1) {
      setCurrentStep(prev => prev + 1)
      setSelectedOption(null)
      setShowResult(false)
    } else {
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentScenario(null)
    setCurrentStep(0)
    setSelectedOption(null)
    setShowResult(false)
    setCorrectAnswers(0)
    setIsFinished(false)
  }

  // Scenario selection screen
  if (currentScenario === null) {
    return (
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Интерактивные сценарии
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Пройди реальные дорожные ситуации и узнай, к чему приводят твои решения.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {scenarios.map((s, index) => (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onClick={() => handleSelectScenario(index)}
                className="bg-card border border-border rounded-3xl p-6 text-left hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <AlertCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {s.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {s.description}
                </p>
                <div className="flex items-center text-primary text-sm font-medium">
                  {s.steps.length} ситуаций
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Finished screen
  if (isFinished && scenario) {
    const percentage = Math.round((correctAnswers / scenario.steps.length) * 100)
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
              percentage >= 70 ? "bg-primary/10" : "bg-destructive/10"
            }`}>
              {percentage >= 70 ? (
                <CheckCircle2 className="w-10 h-10 text-primary" />
              ) : (
                <AlertCircle className="w-10 h-10 text-destructive" />
              )}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Сценарий пройден!
            </h2>
            <p className="text-muted-foreground mb-6">
              {percentage >= 70 
                ? "Отлично! Ты принимаешь правильные решения на дороге."
                : "Стоит повторить правила безопасности. Некоторые решения были рискованными."}
            </p>
            <div className="bg-secondary/50 rounded-2xl p-6 mb-8">
              <p className="text-4xl font-bold text-foreground mb-2">
                {correctAnswers} / {scenario.steps.length}
              </p>
              <p className="text-muted-foreground">
                правильных решений
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleSelectScenario(currentScenario)}
                className="rounded-full px-6 bg-transparent"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Пройти снова
              </Button>
              <Button
                size="lg"
                onClick={handleRestart}
                className="rounded-full px-6"
              >
                Другой сценарий
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  // Active scenario screen
  if (scenario && step) {
    return (
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className={`bg-card border rounded-3xl p-6 md:p-8 shadow-sm transition-colors duration-300 ${
              showResult
                ? selectedOption !== null && step.options[selectedOption].isCorrect
                  ? "border-safe bg-safe/5"
                  : "border-danger bg-danger/5"
                : "border-border"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-medium text-primary">
                {scenario.title}
              </span>
              <span className="text-sm text-muted-foreground">
                Шаг {currentStep + 1} из {scenario.steps.length}
              </span>
            </div>

            {/* Context badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-sm text-muted-foreground">
                <MapPin className="w-3 h-3" />
                {step.context.location}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-sm text-muted-foreground">
                <Clock className="w-3 h-3" />
                {step.context.time}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-sm text-muted-foreground">
                <Thermometer className="w-3 h-3" />
                {step.context.weather}
              </span>
            </div>

            {/* Situation */}
            <div className="bg-secondary/50 rounded-2xl p-4 mb-6">
              <p className="text-foreground leading-relaxed">
                {step.situation}
              </p>
            </div>

            {/* Question */}
            <h3 className="text-xl font-semibold text-foreground mb-4">
              {step.question}
            </h3>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {step.options.map((option, index) => {
                const isSelected = selectedOption === index
                const showCorrect = showResult && option.isCorrect
                const showWrong = showResult && isSelected && !option.isCorrect

                return (
                  <button
                    key={index}
                    onClick={() => !showResult && handleSelectOption(index)}
                    disabled={showResult}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-300 border-2 flex items-start gap-3 ${
                      showCorrect
                        ? "border-safe bg-safe/10"
                        : showWrong
                          ? "border-danger bg-danger/10"
                          : showResult
                            ? "border-border bg-secondary/30 opacity-50"
                            : "border-border hover:border-primary/50 hover:bg-primary/5"
                    }`}
                  >
                    {showCorrect && <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />}
                    {showWrong && <XCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />}
                    {!showResult && <span className="w-5 h-5 rounded-full border-2 border-border mt-0.5 flex-shrink-0" />}
                    {showResult && !showCorrect && !showWrong && <span className="w-5 h-5 mt-0.5 flex-shrink-0" />}
                    <span className="text-foreground">{option.text}</span>
                  </button>
                )
              })}
            </div>

            {/* Consequence */}
            <AnimatePresence>
              {showResult && selectedOption !== null && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className={`rounded-xl p-4 mb-6 ${
                    step.options[selectedOption].isCorrect 
                      ? "bg-primary/10 border border-primary/20" 
                      : "bg-destructive/10 border border-destructive/20"
                  }`}>
                    <p className="text-sm text-foreground leading-relaxed">
                      <span className="font-semibold">Что произошло: </span>
                      {step.options[selectedOption].consequence}
                    </p>
                  </div>
                  <Button
                    size="lg"
                    onClick={handleNext}
                    className="w-full rounded-xl"
                  >
                    {currentStep < scenario.steps.length - 1 ? "Следующая ситуация" : "Завершить сценарий"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    )
  }

  return null
}
