"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { HeroIllustration } from "@/components/illustrations"

export function HeroSection() {
  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center text-center max-w-3xl"
      >
        {/* Animated illustration */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md mb-10"
        >
          <HeroIllustration className="w-full h-auto" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl md:text-5xl font-semibold text-foreground mb-4 text-balance"
        >
          Твой гид по безопасности
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-muted-foreground mb-10 text-pretty"
        >
          Простые правила для сложного города.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button
            size="lg"
            onClick={() => document.getElementById("theory")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full px-8 py-6 text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
          >
            Изучить теорию
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full px-8 py-6 text-base font-medium border-2 hover:bg-primary/10 transition-all duration-300"
          >
            Пройти тест
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
