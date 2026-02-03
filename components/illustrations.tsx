"use client"

import { motion } from "framer-motion"

// Pedestrian crossing illustration
export function CrosswalkIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" className={className}>
      {/* Road */}
      <rect x="0" y="60" width="200" height="60" fill="#475569" />
      
      {/* Zebra crossing stripes */}
      <rect x="70" y="60" width="12" height="60" fill="white" />
      <rect x="88" y="60" width="12" height="60" fill="white" />
      <rect x="106" y="60" width="12" height="60" fill="white" />
      <rect x="124" y="60" width="12" height="60" fill="white" />
      
      {/* Sidewalk top */}
      <rect x="0" y="45" width="200" height="15" fill="#94a3b8" />
      <rect x="0" y="120" width="200" height="15" fill="#94a3b8" />
      
      {/* Pedestrian */}
      <g transform="translate(95, 25)">
        {/* Head */}
        <circle cx="10" cy="8" r="8" fill="#fcd34d" />
        {/* Body */}
        <rect x="5" y="16" width="10" height="20" rx="3" fill="#3b82f6" />
        {/* Legs */}
        <rect x="6" y="36" width="4" height="12" rx="2" fill="#1e3a5f" />
        <rect x="12" y="36" width="4" height="12" rx="2" fill="#1e3a5f" />
      </g>
      
      {/* Traffic sign */}
      <g transform="translate(155, 10)">
        <rect x="10" y="0" width="4" height="50" fill="#6b7280" />
        <rect x="0" y="0" width="24" height="24" rx="2" fill="#3b82f6" />
        <path d="M6 18 L12 8 L18 18 Z" fill="white" />
        <rect x="10" y="16" width="4" height="4" fill="white" />
      </g>
    </svg>
  )
}

// Traffic light illustration
export function TrafficLightIllustration({ color = "green", className = "" }: { color?: "red" | "yellow" | "green", className?: string }) {
  return (
    <svg viewBox="0 0 80 150" fill="none" className={className}>
      {/* Pole */}
      <rect x="35" y="120" width="10" height="30" fill="#6b7280" />
      
      {/* Box */}
      <rect x="15" y="20" width="50" height="100" rx="8" fill="#374151" />
      <rect x="20" y="25" width="40" height="90" rx="4" fill="#1f2937" />
      
      {/* Red light */}
      <circle cx="40" cy="45" r="12" fill={color === "red" ? "#ef4444" : "#4b5563"} />
      {color === "red" && <circle cx="40" cy="45" r="16" fill="#ef4444" fillOpacity="0.3" />}
      
      {/* Yellow light */}
      <circle cx="40" cy="75" r="12" fill={color === "yellow" ? "#fbbf24" : "#4b5563"} />
      {color === "yellow" && <circle cx="40" cy="75" r="16" fill="#fbbf24" fillOpacity="0.3" />}
      
      {/* Green light */}
      <circle cx="40" cy="105" r="12" fill={color === "green" ? "#22c55e" : "#4b5563"} />
      {color === "green" && <circle cx="40" cy="105" r="16" fill="#22c55e" fillOpacity="0.3" />}
    </svg>
  )
}

// Night scene with reflectors
export function NightSceneIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" className={className}>
      {/* Night sky */}
      <rect x="0" y="0" width="200" height="80" fill="#1e293b" />
      
      {/* Moon */}
      <circle cx="160" cy="30" r="15" fill="#fef3c7" />
      
      {/* Stars */}
      <circle cx="30" cy="20" r="1.5" fill="white" />
      <circle cx="80" cy="35" r="1" fill="white" />
      <circle cx="120" cy="15" r="1.5" fill="white" />
      <circle cx="50" cy="50" r="1" fill="white" />
      
      {/* Road */}
      <rect x="0" y="80" width="200" height="70" fill="#334155" />
      
      {/* Road markings */}
      <rect x="90" y="110" width="20" height="4" fill="#fbbf24" />
      
      {/* Pedestrian with reflectors */}
      <g transform="translate(60, 65)">
        {/* Head */}
        <circle cx="15" cy="10" r="10" fill="#fcd34d" />
        {/* Body */}
        <rect x="8" y="20" width="14" height="25" rx="4" fill="#1e3a5f" />
        {/* Reflector stripes - glowing */}
        <rect x="6" y="30" width="18" height="3" fill="#fbbf24" />
        <rect x="6" y="30" width="18" height="3" fill="#fbbf24" fillOpacity="0.5" transform="scale(1.2) translate(-1.5, -0.5)" />
        {/* Legs */}
        <rect x="9" y="45" width="5" height="15" rx="2" fill="#1e3a5f" />
        <rect x="16" y="45" width="5" height="15" rx="2" fill="#1e3a5f" />
        {/* Reflector on ankle */}
        <rect x="8" y="55" width="7" height="3" fill="#fbbf24" />
        <rect x="15" y="55" width="7" height="3" fill="#fbbf24" />
      </g>
      
      {/* Car headlights beam */}
      <path d="M200 100 L130 90 L130 130 L200 120 Z" fill="url(#headlight)" fillOpacity="0.3" />
      <defs>
        <linearGradient id="headlight" x1="200" y1="110" x2="130" y2="110">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// Rainy weather illustration
export function RainyIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" className={className}>
      {/* Sky */}
      <rect x="0" y="0" width="200" height="70" fill="#94a3b8" />
      
      {/* Clouds */}
      <g fill="#64748b">
        <circle cx="50" cy="30" r="20" />
        <circle cx="75" cy="25" r="25" />
        <circle cx="100" cy="30" r="20" />
        <circle cx="140" cy="35" r="22" />
        <circle cx="165" cy="30" r="18" />
      </g>
      
      {/* Rain drops */}
      {[20, 45, 70, 95, 120, 145, 170].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="55" x2={x - 5} y2="70" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
          <line x1={x + 10} y1="45" x2={x + 5} y2="60" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      
      {/* Road */}
      <rect x="0" y="90" width="200" height="60" fill="#475569" />
      
      {/* Puddles */}
      <ellipse cx="50" cy="120" rx="25" ry="8" fill="#60a5fa" fillOpacity="0.5" />
      <ellipse cx="140" cy="130" rx="30" ry="10" fill="#60a5fa" fillOpacity="0.5" />
      
      {/* Person with umbrella */}
      <g transform="translate(90, 50)">
        {/* Umbrella */}
        <path d="M0 25 Q20 0 40 25 Z" fill="#ef4444" />
        <rect x="19" y="25" width="2" height="30" fill="#6b7280" />
        {/* Head */}
        <circle cx="20" cy="45" r="7" fill="#fcd34d" />
        {/* Body */}
        <rect x="15" y="52" width="10" height="18" rx="3" fill="#3b82f6" />
        {/* Legs */}
        <rect x="15" y="70" width="4" height="12" rx="2" fill="#1e3a5f" />
        <rect x="21" y="70" width="4" height="12" rx="2" fill="#1e3a5f" />
      </g>
    </svg>
  )
}

// Phone distraction illustration
export function PhoneDistractionIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" className={className}>
      {/* Road */}
      <rect x="0" y="80" width="200" height="70" fill="#475569" />
      <rect x="90" y="110" width="20" height="4" fill="white" />
      
      {/* Sidewalk */}
      <rect x="0" y="65" width="200" height="15" fill="#94a3b8" />
      
      {/* Distracted pedestrian */}
      <g transform="translate(80, 25)">
        {/* Head looking down */}
        <ellipse cx="15" cy="12" rx="10" ry="11" fill="#fcd34d" />
        {/* Eyes looking at phone */}
        <circle cx="12" cy="14" r="1.5" fill="#1f2937" />
        <circle cx="18" cy="14" r="1.5" fill="#1f2937" />
        {/* Body */}
        <rect x="8" y="23" width="14" height="22" rx="4" fill="#22c55e" />
        {/* Arms holding phone */}
        <rect x="2" y="28" width="8" height="4" rx="2" fill="#fcd34d" />
        <rect x="20" y="28" width="8" height="4" rx="2" fill="#fcd34d" />
        {/* Phone */}
        <rect x="10" y="35" width="10" height="16" rx="2" fill="#1f2937" />
        <rect x="11" y="37" width="8" height="12" rx="1" fill="#60a5fa" />
        {/* Legs */}
        <rect x="10" y="45" width="5" height="14" rx="2" fill="#1e3a5f" />
        <rect x="17" y="45" width="5" height="14" rx="2" fill="#1e3a5f" />
      </g>
      
      {/* Danger zone indicators */}
      <g>
        <circle cx="95" cy="50" r="3" fill="#ef4444" fillOpacity="0.8" />
        <circle cx="95" cy="50" r="8" fill="#ef4444" fillOpacity="0.3" />
        <circle cx="95" cy="50" r="15" fill="#ef4444" fillOpacity="0.1" />
      </g>
      
      {/* Approaching car */}
      <g transform="translate(150, 95)">
        <rect x="0" y="5" width="40" height="20" rx="5" fill="#dc2626" />
        <rect x="5" y="8" width="12" height="8" rx="2" fill="#bfdbfe" />
        <rect x="23" y="8" width="12" height="8" rx="2" fill="#bfdbfe" />
        <circle cx="8" cy="28" r="5" fill="#1f2937" />
        <circle cx="32" cy="28" r="5" fill="#1f2937" />
      </g>
      
      {/* Warning sign */}
      <g transform="translate(15, 15)">
        <polygon points="20,0 40,35 0,35" fill="#fbbf24" />
        <text x="20" y="28" textAnchor="middle" fontSize="20" fill="#1f2937">!</text>
      </g>
    </svg>
  )
}

// Group crossing illustration
export function GroupCrossingIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" className={className}>
      {/* Road */}
      <rect x="0" y="70" width="200" height="50" fill="#475569" />
      
      {/* Zebra crossing */}
      <rect x="60" y="70" width="10" height="50" fill="white" />
      <rect x="78" y="70" width="10" height="50" fill="white" />
      <rect x="96" y="70" width="10" height="50" fill="white" />
      <rect x="114" y="70" width="10" height="50" fill="white" />
      <rect x="132" y="70" width="10" height="50" fill="white" />
      
      {/* Sidewalks */}
      <rect x="0" y="55" width="200" height="15" fill="#94a3b8" />
      <rect x="0" y="120" width="200" height="30" fill="#94a3b8" />
      
      {/* Group of kids */}
      {/* Kid 1 */}
      <g transform="translate(70, 30)">
        <circle cx="8" cy="6" r="6" fill="#fcd34d" />
        <rect x="4" y="12" width="8" height="14" rx="2" fill="#ef4444" />
        <rect x="4" y="26" width="3" height="8" rx="1" fill="#1e3a5f" />
        <rect x="9" y="26" width="3" height="8" rx="1" fill="#1e3a5f" />
      </g>
      
      {/* Kid 2 */}
      <g transform="translate(88, 28)">
        <circle cx="8" cy="6" r="6" fill="#fcd34d" />
        <rect x="4" y="12" width="8" height="14" rx="2" fill="#3b82f6" />
        <rect x="4" y="26" width="3" height="8" rx="1" fill="#1e3a5f" />
        <rect x="9" y="26" width="3" height="8" rx="1" fill="#1e3a5f" />
      </g>
      
      {/* Kid 3 */}
      <g transform="translate(106, 30)">
        <circle cx="8" cy="6" r="6" fill="#fcd34d" />
        <rect x="4" y="12" width="8" height="14" rx="2" fill="#22c55e" />
        <rect x="4" y="26" width="3" height="8" rx="1" fill="#1e3a5f" />
        <rect x="9" y="26" width="3" height="8" rx="1" fill="#1e3a5f" />
      </g>
      
      {/* Adult supervisor */}
      <g transform="translate(125, 15)">
        <circle cx="10" cy="8" r="8" fill="#fcd34d" />
        <rect x="4" y="16" width="12" height="22" rx="3" fill="#7c3aed" />
        <rect x="5" y="38" width="4" height="12" rx="2" fill="#1e3a5f" />
        <rect x="11" y="38" width="4" height="12" rx="2" fill="#1e3a5f" />
        {/* Raised hand - stop gesture */}
        <rect x="18" y="20" width="10" height="8" rx="2" fill="#fcd34d" />
      </g>
      
      {/* Waiting car */}
      <g transform="translate(5, 82)">
        <rect x="0" y="5" width="35" height="18" rx="4" fill="#64748b" />
        <rect x="4" y="7" width="10" height="7" rx="1" fill="#bfdbfe" />
        <rect x="21" y="7" width="10" height="7" rx="1" fill="#bfdbfe" />
        <circle cx="7" cy="25" r="4" fill="#1f2937" />
        <circle cx="28" cy="25" r="4" fill="#1f2937" />
      </g>
    </svg>
  )
}

// Bike crossing illustration
export function BikeCrossingIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" className={className}>
      {/* Road */}
      <rect x="0" y="80" width="200" height="50" fill="#475569" />
      
      {/* Zebra */}
      <rect x="80" y="80" width="10" height="50" fill="white" />
      <rect x="98" y="80" width="10" height="50" fill="white" />
      <rect x="116" y="80" width="10" height="50" fill="white" />
      
      {/* Sidewalk */}
      <rect x="0" y="65" width="200" height="15" fill="#94a3b8" />
      <rect x="0" y="130" width="200" height="20" fill="#94a3b8" />
      
      {/* Person walking with bike - correct way */}
      <g transform="translate(85, 25)">
        {/* Head */}
        <circle cx="10" cy="8" r="8" fill="#fcd34d" />
        {/* Helmet */}
        <path d="M2 6 Q10 -2 18 6 Q18 10 10 10 Q2 10 2 6" fill="#ef4444" />
        {/* Body */}
        <rect x="5" y="16" width="10" height="18" rx="3" fill="#3b82f6" />
        {/* Legs walking */}
        <rect x="5" y="34" width="4" height="12" rx="2" fill="#1e3a5f" />
        <rect x="11" y="34" width="4" height="12" rx="2" fill="#1e3a5f" transform="rotate(-15, 13, 34)" />
        
        {/* Bike being walked */}
        <g transform="translate(18, 20)">
          {/* Frame */}
          <line x1="0" y1="15" x2="15" y2="5" stroke="#22c55e" strokeWidth="2" />
          <line x1="15" y1="5" x2="25" y2="15" stroke="#22c55e" strokeWidth="2" />
          <line x1="0" y1="15" x2="25" y2="15" stroke="#22c55e" strokeWidth="2" />
          {/* Wheels */}
          <circle cx="0" cy="20" r="8" stroke="#1f2937" strokeWidth="2" fill="none" />
          <circle cx="25" cy="20" r="8" stroke="#1f2937" strokeWidth="2" fill="none" />
          {/* Handlebar */}
          <line x1="12" y1="0" x2="18" y2="0" stroke="#1f2937" strokeWidth="2" />
          <line x1="15" y1="0" x2="15" y2="5" stroke="#1f2937" strokeWidth="2" />
        </g>
      </g>
      
      {/* Checkmark indicator */}
      <g transform="translate(150, 20)">
        <circle cx="15" cy="15" r="15" fill="#22c55e" fillOpacity="0.2" />
        <circle cx="15" cy="15" r="10" fill="#22c55e" />
        <path d="M10 15 L13 18 L20 11" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

// Animated hero illustration
export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 200" fill="none" className={className}>
      {/* Background city */}
      <rect x="0" y="0" width="300" height="120" fill="#e2e8f0" />
      
      {/* Buildings */}
      <rect x="20" y="40" width="40" height="80" fill="#94a3b8" rx="2" />
      <rect x="25" y="50" width="8" height="10" fill="#bfdbfe" />
      <rect x="37" y="50" width="8" height="10" fill="#bfdbfe" />
      <rect x="25" y="65" width="8" height="10" fill="#bfdbfe" />
      <rect x="37" y="65" width="8" height="10" fill="#bfdbfe" />
      
      <rect x="70" y="60" width="35" height="60" fill="#64748b" rx="2" />
      <rect x="75" y="68" width="6" height="8" fill="#fef3c7" />
      <rect x="85" y="68" width="6" height="8" fill="#bfdbfe" />
      <rect x="95" y="68" width="6" height="8" fill="#fef3c7" />
      
      <rect x="115" y="30" width="50" height="90" fill="#475569" rx="2" />
      <rect x="120" y="40" width="10" height="12" fill="#bfdbfe" />
      <rect x="135" y="40" width="10" height="12" fill="#bfdbfe" />
      <rect x="150" y="40" width="10" height="12" fill="#bfdbfe" />
      
      <rect x="175" y="50" width="45" height="70" fill="#94a3b8" rx="2" />
      <rect x="230" y="70" width="50" height="50" fill="#64748b" rx="2" />
      
      {/* Trees */}
      <g transform="translate(250, 90)">
        <rect x="8" y="15" width="4" height="15" fill="#92400e" />
        <circle cx="10" cy="10" r="12" fill="#22c55e" />
      </g>
      
      {/* Road */}
      <rect x="0" y="120" width="300" height="80" fill="#475569" />
      
      {/* Zebra crossing */}
      <rect x="110" y="120" width="15" height="80" fill="white" />
      <rect x="135" y="120" width="15" height="80" fill="white" />
      <rect x="160" y="120" width="15" height="80" fill="white" />
      
      {/* Traffic light */}
      <g transform="translate(85, 85)">
        <rect x="8" y="30" width="4" height="25" fill="#6b7280" />
        <rect x="0" y="0" width="20" height="35" rx="3" fill="#374151" />
        <circle cx="10" cy="10" r="4" fill="#4b5563" />
        <circle cx="10" cy="20" r="4" fill="#4b5563" />
        <motion.circle 
          cx="10" 
          cy="28" 
          r="4" 
          fill="#22c55e"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </g>
      
      {/* Animated pedestrian */}
      <motion.g
        animate={{ x: [0, 80, 80], y: [0, 0, 0] }}
        transition={{ duration: 4, repeat: Infinity, repeatDelay: 1 }}
      >
        <g transform="translate(100, 135)">
          {/* Head */}
          <circle cx="15" cy="10" r="10" fill="#fcd34d" />
          {/* Happy face */}
          <circle cx="12" cy="9" r="1.5" fill="#1f2937" />
          <circle cx="18" cy="9" r="1.5" fill="#1f2937" />
          <path d="M11 14 Q15 17 19 14" stroke="#1f2937" strokeWidth="1.5" fill="none" />
          {/* Body */}
          <rect x="8" y="20" width="14" height="22" rx="4" fill="#3b82f6" />
          {/* Backpack */}
          <rect x="18" y="22" width="8" height="15" rx="2" fill="#f97316" />
          {/* Legs */}
          <motion.rect 
            x="9" y="42" width="5" height="14" rx="2" fill="#1e3a5f"
            animate={{ rotate: [-10, 10, -10] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
          <motion.rect 
            x="16" y="42" width="5" height="14" rx="2" fill="#1e3a5f"
            animate={{ rotate: [10, -10, 10] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        </g>
      </motion.g>
      
      {/* Waiting car */}
      <g transform="translate(10, 145)">
        <rect x="0" y="5" width="60" height="25" rx="6" fill="#60a5fa" />
        <rect x="8" y="8" width="18" height="12" rx="2" fill="#bfdbfe" />
        <rect x="34" y="8" width="18" height="12" rx="2" fill="#bfdbfe" />
        <circle cx="12" cy="35" r="7" fill="#1f2937" />
        <circle cx="48" cy="35" r="7" fill="#1f2937" />
        {/* Brake lights */}
        <rect x="52" y="12" width="4" height="8" rx="1" fill="#ef4444" />
      </g>
    </svg>
  )
}
