"use client"

import { HeroSection } from "@/components/hero-section"
import { TheorySection } from "@/components/theory-section"
import { MiniQuiz } from "@/components/mini-quiz"
import { ScenarioCases } from "@/components/scenario-cases"
import { TrafficSignsGame } from "@/components/traffic-signs-game"
import { SortRulesGame } from "@/components/sort-rules-game"
import { FullQuiz } from "@/components/full-quiz"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <TheorySection />
      <MiniQuiz />
      <ScenarioCases />
      <TrafficSignsGame />
      <SortRulesGame />
      <FullQuiz />
    </main>
  )
}
